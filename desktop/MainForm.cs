using System;
using System.Collections.Generic;
using System.Diagnostics;
using System.Drawing;
using System.Drawing.Drawing2D;
using System.Drawing.Imaging;
using System.IO;
using System.Linq;
using System.Net.Http;
using System.Reflection;
using System.Runtime.InteropServices;
using System.Text.Json;
using System.Threading.Tasks;
using System.Windows.Forms;
using Microsoft.Web.WebView2.Core;
using Microsoft.Web.WebView2.WinForms;
using Windows.Globalization;
using Windows.Graphics.Imaging;
using Windows.Media.Ocr;

namespace SpaceGameCompanion;

internal sealed class MainForm : Form
{
    private const string AppTitle = "SPACE GAME Credit Companion";
    private const string VirtualHost = "app.spacegame.local";
    private const string EmbeddedPrefix = "web/";
    private const string GitHubLatestReleaseApi = "https://api.github.com/repos/OvelAlla/spacegame-credit-companion/releases/latest";
    private const string GitHubReleasesPage = "https://github.com/OvelAlla/spacegame-credit-companion/releases/latest";
    private const int DefaultWidth = 500;
    private const int DefaultHeight = 820;

    private static readonly HttpClient UpdateHttpClient = CreateUpdateHttpClient();

    private static HttpClient CreateUpdateHttpClient()
    {
        var client = new HttpClient { Timeout = TimeSpan.FromSeconds(8) };
        client.DefaultRequestHeaders.TryAddWithoutValidation("User-Agent", "SpaceGameCompanion/0.6.1-alpha.8");
        client.DefaultRequestHeaders.TryAddWithoutValidation("Accept", "application/vnd.github+json");
        return client;
    }

    private const int WM_SYSCOMMAND = 0x0112;
    private const int WM_HOTKEY = 0x0312;
    private const uint MF_STRING = 0x0000;
    private const uint MF_SEPARATOR = 0x0800;
    private const uint MF_CHECKED = 0x0008;
    private const uint MF_UNCHECKED = 0x0000;

    private static readonly IntPtr HWND_TOPMOST = new(-1);
    private static readonly IntPtr HWND_NOTOPMOST = new(-2);
    private const uint SWP_NOSIZE = 0x0001;
    private const uint SWP_NOMOVE = 0x0002;
    private const uint SWP_NOACTIVATE = 0x0010;

    private const uint MOD_ALT_NOREPEAT = 0x0001 | 0x4000;
    private const uint MOD_CTRL_ALT_NOREPEAT = 0x0002 | 0x0001 | 0x4000;
    private const int HK_TOGGLE_VISIBILITY = 1;
    private const int HK_CYCLE_OPACITY = 2;
    private const int HK_TOGGLE_TOPMOST = 3;
    private const int HK_TOGGLE_VISIBILITY_ALT = 11;
    private const int HK_CYCLE_OPACITY_ALT = 12;
    private const int HK_TOGGLE_TOPMOST_ALT = 13;
    private const uint VK_F8 = 0x77;
    private const uint VK_F9 = 0x78;
    private const uint VK_F10 = 0x79;

    // Custom WM_SYSCOMMAND IDs must be multiples of 16 because Windows masks & 0xFFF0.
    private const int CMD_TOPMOST = 0x1010;
    private const int CMD_OPACITY_100 = 0x1020;
    private const int CMD_OPACITY_85 = 0x1030;
    private const int CMD_OPACITY_70 = 0x1040;
    private const int CMD_RESET_SIZE = 0x1050;
    private const int CMD_OPACITY_55 = 0x1060;

    [DllImport("dwmapi.dll")]
    private static extern int DwmSetWindowAttribute(IntPtr hwnd, int attr, ref int attrValue, int attrSize);

    [DllImport("user32.dll", CharSet = CharSet.Unicode)]
    private static extern IntPtr GetSystemMenu(IntPtr hWnd, bool bRevert);

    [DllImport("user32.dll", CharSet = CharSet.Unicode)]
    private static extern bool AppendMenu(IntPtr hMenu, uint uFlags, UIntPtr uIDNewItem, string lpNewItem);

    [DllImport("user32.dll")]
    private static extern uint CheckMenuItem(IntPtr hMenu, uint uIDCheckItem, uint uCheck);

    [DllImport("user32.dll", SetLastError = true)]
    private static extern bool RegisterHotKey(IntPtr hWnd, int id, uint fsModifiers, uint vk);

    [DllImport("user32.dll")]
    private static extern bool UnregisterHotKey(IntPtr hWnd, int id);

    [DllImport("user32.dll", SetLastError = true)]
    private static extern bool SetWindowPos(IntPtr hWnd, IntPtr hWndInsertAfter, int X, int Y, int cx, int cy, uint uFlags);

    [DllImport("user32.dll")]
    private static extern IntPtr GetForegroundWindow();

    private readonly string _appDataDir;
    private readonly string _settingsPath;
    private readonly WebView2 _webView;
    private readonly NotifyIcon _trayIcon;
    private readonly ContextMenuStrip _trayMenu;
    private readonly ToolStripMenuItem _trayToggleItem;
    private readonly ToolStripMenuItem _trayTopMostItem;
    private readonly ToolStripMenuItem _trayCycleOpacityItem;
    private readonly ToolStripMenuItem _trayOpacity100Item;
    private readonly ToolStripMenuItem _trayOpacity85Item;
    private readonly ToolStripMenuItem _trayOpacity70Item;
    private readonly ToolStripMenuItem _trayOpacity55Item;
    private readonly System.Windows.Forms.Timer _topMostWatchdog;
    private bool _hkF8Registered;
    private bool _hkF9Registered;
    private bool _hkF10Registered;
    private bool _hkF8FallbackRegistered;
    private bool _hkF9FallbackRegistered;
    private bool _hkF10FallbackRegistered;
    private long _lastInWindowHotkeyTick;
    private WindowSettings _settings;

    public MainForm()
    {
        _appDataDir = Path.Combine(
            Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData),
            "SpaceGameCompanion"
        );
        _settingsPath = Path.Combine(_appDataDir, "window.json");
        _settings = LoadWindowSettings();

        BackColor = Color.FromArgb(255, 9, 9, 11);
        MinimumSize = new Size(380, 520);
        ApplyWindowSettings(_settings);
        Text = _settings.TopMost ? $"{AppTitle} [Immer im Vordergrund]" : AppTitle;

        try
        {
            var exePath = Environment.ProcessPath ?? Application.ExecutablePath;
            if (!string.IsNullOrEmpty(exePath) && File.Exists(exePath))
            {
                Icon = Icon.ExtractAssociatedIcon(exePath);
            }
        }
        catch
        {
            // Keep default icon if extraction fails.
        }

        _trayMenu = new ContextMenuStrip();
        _trayToggleItem = new ToolStripMenuItem("Ein- / Ausblenden (Alt+F8)");
        _trayToggleItem.Click += (_, _) => ToggleVisibility();

        _trayTopMostItem = new ToolStripMenuItem("Immer im Vordergrund (Alt+F10)");
        _trayTopMostItem.Click += (_, _) => ToggleTopMost();

        _trayCycleOpacityItem = new ToolStripMenuItem("Transparenz wechseln (Alt+F9)");
        _trayCycleOpacityItem.Click += (_, _) => CycleOpacity();

        _trayOpacity100Item = new ToolStripMenuItem("100 %");
        _trayOpacity100Item.Click += (_, _) => SetOpacityPercent(100, notifyWebView: true);
        _trayOpacity85Item = new ToolStripMenuItem("85 %");
        _trayOpacity85Item.Click += (_, _) => SetOpacityPercent(85, notifyWebView: true);
        _trayOpacity70Item = new ToolStripMenuItem("70 %");
        _trayOpacity70Item.Click += (_, _) => SetOpacityPercent(70, notifyWebView: true);
        _trayOpacity55Item = new ToolStripMenuItem("55 %");
        _trayOpacity55Item.Click += (_, _) => SetOpacityPercent(55, notifyWebView: true);

        var miOpacitySub = new ToolStripMenuItem("Deckkraft");
        miOpacitySub.DropDownItems.AddRange(new ToolStripItem[]
        {
            _trayOpacity100Item,
            _trayOpacity85Item,
            _trayOpacity70Item,
            _trayOpacity55Item
        });

        var miResetBounds = new ToolStripMenuItem("Standardgröße & Position zurücksetzen");
        miResetBounds.Click += (_, _) => ResetWindowBounds();

        var miCheckUpdate = new ToolStripMenuItem("Nach Updates suchen");
        miCheckUpdate.Click += (_, _) =>
        {
            ShowAndFocusOverlay();
            _ = CheckForUpdatesAsync(openModal: true);
        };

        var miWebApp = new ToolStripMenuItem("Online-WebApp im Browser öffnen");
        miWebApp.Click += (_, _) => OpenExternalUrl("https://ovelalla.github.io/spacegame-credit-companion/");

        var miExit = new ToolStripMenuItem("Beenden");
        miExit.Click += (_, _) => Close();

        _trayMenu.Items.AddRange(new ToolStripItem[]
        {
            _trayToggleItem,
            _trayTopMostItem,
            _trayCycleOpacityItem,
            miOpacitySub,
            new ToolStripSeparator(),
            miResetBounds,
            miCheckUpdate,
            miWebApp,
            new ToolStripSeparator(),
            miExit
        });

        _trayIcon = new NotifyIcon
        {
            Icon = Icon ?? SystemIcons.Application,
            Text = "SPACE GAME Credit Companion (Alt+F8 / Alt+F9 / Alt+F10)",
            ContextMenuStrip = _trayMenu,
            Visible = true
        };
        _trayIcon.DoubleClick += (_, _) => ToggleVisibility();

        _webView = new WebView2
        {
            Dock = DockStyle.Fill,
            DefaultBackgroundColor = Color.FromArgb(255, 9, 9, 11)
        };
        _webView.KeyDown += (_, e) =>
        {
            if (!e.Alt || e.Control || e.Shift) return;
            if (e.KeyCode == Keys.F8 && !_hkF8Registered)
            {
                e.Handled = true;
                e.SuppressKeyPress = true;
                TriggerInWindowHotkey(ToggleVisibility);
            }
            else if (e.KeyCode == Keys.F9 && !_hkF9Registered)
            {
                e.Handled = true;
                e.SuppressKeyPress = true;
                TriggerInWindowHotkey(CycleOpacity);
            }
            else if (e.KeyCode == Keys.F10 && !_hkF10Registered)
            {
                e.Handled = true;
                e.SuppressKeyPress = true;
                TriggerInWindowHotkey(ToggleTopMost);
            }
        };
        Controls.Add(_webView);

        _topMostWatchdog = new System.Windows.Forms.Timer { Interval = 1000 };
        _topMostWatchdog.Tick += (_, _) => EnforceTopMostNoActivate();
        _topMostWatchdog.Start();

        Shown += (_, _) => ApplyTopMost(_settings.TopMost, notifyWebView: true);
        Deactivate += (_, _) =>
        {
            if (_settings.TopMost && Visible && IsHandleCreated)
            {
                BeginInvoke(new Action(EnforceTopMostNoActivate));
            }
        };
        Load += async (_, _) => await InitializeAsync();
        FormClosing += (_, _) =>
        {
            _topMostWatchdog.Stop();
            _topMostWatchdog.Dispose();
            SaveWindowSettings();
            _trayIcon.Visible = false;
            _trayIcon.Dispose();
            _trayMenu.Dispose();
        };
    }

    protected override void OnHandleCreated(EventArgs e)
    {
        base.OnHandleCreated(e);
        EnableDarkTitleBar();
        InitializeSystemMenu();
        RegisterGlobalHotkeys();
        if (_settings.TopMost)
        {
            SetWindowPos(Handle, HWND_TOPMOST, 0, 0, 0, 0, SWP_NOMOVE | SWP_NOSIZE | SWP_NOACTIVATE);
        }
        UpdateMenuChecks();
    }

    protected override void OnHandleDestroyed(EventArgs e)
    {
        UnregisterGlobalHotkeys();
        base.OnHandleDestroyed(e);
    }

    protected override bool ProcessCmdKey(ref Message msg, Keys keyData)
    {
        bool isRepeat = (msg.LParam.ToInt64() & (1L << 30)) != 0;
        if (keyData == (Keys.Alt | Keys.F8) && !_hkF8Registered)
        {
            if (!isRepeat) TriggerInWindowHotkey(ToggleVisibility);
            return true;
        }
        if (keyData == (Keys.Alt | Keys.F9) && !_hkF9Registered)
        {
            if (!isRepeat) TriggerInWindowHotkey(CycleOpacity);
            return true;
        }
        if (keyData == (Keys.Alt | Keys.F10) && !_hkF10Registered)
        {
            if (!isRepeat) TriggerInWindowHotkey(ToggleTopMost);
            return true;
        }
        return base.ProcessCmdKey(ref msg, keyData);
    }

    protected override void WndProc(ref Message m)
    {
        if (m.Msg == WM_HOTKEY)
        {
            switch (m.WParam.ToInt32())
            {
                case HK_TOGGLE_VISIBILITY:
                case HK_TOGGLE_VISIBILITY_ALT:
                    ToggleVisibility();
                    return;
                case HK_CYCLE_OPACITY:
                case HK_CYCLE_OPACITY_ALT:
                    CycleOpacity();
                    return;
                case HK_TOGGLE_TOPMOST:
                case HK_TOGGLE_TOPMOST_ALT:
                    ToggleTopMost();
                    return;
            }
        }

        if (Program.WmActivateExisting != 0 && m.Msg == unchecked((int)Program.WmActivateExisting))
        {
            ShowAndFocusOverlay();
            return;
        }

        if (m.Msg == WM_SYSCOMMAND)
        {
            long cmd = m.WParam.ToInt64() & 0xFFF0;
            switch (cmd)
            {
                case CMD_TOPMOST:
                    ToggleTopMost();
                    return;
                case CMD_OPACITY_100:
                    SetOpacityPercent(100, notifyWebView: true);
                    return;
                case CMD_OPACITY_85:
                    SetOpacityPercent(85, notifyWebView: true);
                    return;
                case CMD_OPACITY_70:
                    SetOpacityPercent(70, notifyWebView: true);
                    return;
                case CMD_OPACITY_55:
                    SetOpacityPercent(55, notifyWebView: true);
                    return;
                case CMD_RESET_SIZE:
                    ResetWindowBounds();
                    return;
            }
        }

        base.WndProc(ref m);
    }

    private void TriggerInWindowHotkey(Action action)
    {
        long now = Environment.TickCount64;
        if (now - _lastInWindowHotkeyTick < 150) return;
        _lastInWindowHotkeyTick = now;
        if (IsHandleCreated)
        {
            BeginInvoke(action);
        }
    }

    private void RegisterGlobalHotkeys()
    {
        if (!IsHandleCreated) return;
        try
        {
            _hkF8Registered = RegisterHotKey(Handle, HK_TOGGLE_VISIBILITY, MOD_ALT_NOREPEAT, VK_F8);
            _hkF8FallbackRegistered = !_hkF8Registered && RegisterHotKey(Handle, HK_TOGGLE_VISIBILITY_ALT, MOD_CTRL_ALT_NOREPEAT, VK_F8);

            _hkF9Registered = RegisterHotKey(Handle, HK_CYCLE_OPACITY, MOD_ALT_NOREPEAT, VK_F9);
            _hkF9FallbackRegistered = !_hkF9Registered && RegisterHotKey(Handle, HK_CYCLE_OPACITY_ALT, MOD_CTRL_ALT_NOREPEAT, VK_F9);

            _hkF10Registered = RegisterHotKey(Handle, HK_TOGGLE_TOPMOST, MOD_ALT_NOREPEAT, VK_F10);
            _hkF10FallbackRegistered = !_hkF10Registered && RegisterHotKey(Handle, HK_TOGGLE_TOPMOST_ALT, MOD_CTRL_ALT_NOREPEAT, VK_F10);

            UpdateHotkeyLabels();
            SendHostStateToWebView();
        }
        catch
        {
            // Ignore registration failures if hotkeys are occupied by another app.
        }
    }

    private void UnregisterGlobalHotkeys()
    {
        if (!IsHandleCreated) return;
        try
        {
            UnregisterHotKey(Handle, HK_TOGGLE_VISIBILITY);
            UnregisterHotKey(Handle, HK_CYCLE_OPACITY);
            UnregisterHotKey(Handle, HK_TOGGLE_TOPMOST);
            UnregisterHotKey(Handle, HK_TOGGLE_VISIBILITY_ALT);
            UnregisterHotKey(Handle, HK_CYCLE_OPACITY_ALT);
            UnregisterHotKey(Handle, HK_TOGGLE_TOPMOST_ALT);
        }
        catch
        {
            // Ignore cleanup errors during window teardown.
        }
    }

    private void UpdateHotkeyLabels()
    {
        string f8Label = _hkF8Registered ? "Alt+F8" : (_hkF8FallbackRegistered ? "Strg+Alt+F8" : "Tray");
        string f9Label = _hkF9Registered ? "Alt+F9" : (_hkF9FallbackRegistered ? "Strg+Alt+F9" : "Menü");
        string f10Label = _hkF10Registered ? "Alt+F10" : (_hkF10FallbackRegistered ? "Strg+Alt+F10" : "Klick");

        _trayToggleItem.Text = $"Ein- / Ausblenden ({f8Label})";
        _trayCycleOpacityItem.Text = $"Transparenz wechseln ({f9Label})";
        _trayTopMostItem.Text = $"Immer im Vordergrund ({f10Label})";

        string summary = $"SPACE GAME Companion ({f8Label} / {f10Label})";
        _trayIcon.Text = summary.Length > 63 ? summary[..63] : summary;
    }

    private void ShowAndFocusOverlay()
    {
        if (!Visible)
        {
            Show();
        }
        if (WindowState == FormWindowState.Minimized)
        {
            WindowState = FormWindowState.Normal;
        }
        ApplyTopMost(_settings.TopMost, notifyWebView: false);
        BringToFront();
        Activate();
        UpdateMenuChecks();
    }

    private void ToggleVisibility()
    {
        if (Visible && WindowState != FormWindowState.Minimized)
        {
            Hide();
        }
        else
        {
            ShowAndFocusOverlay();
        }
    }

    private void ToggleTopMost()
    {
        ApplyTopMost(!_settings.TopMost, notifyWebView: true);
    }

    private void ApplyTopMost(bool topMost, bool notifyWebView)
    {
        _settings.TopMost = topMost;
        TopMost = topMost;
        Text = topMost ? $"{AppTitle} [Immer im Vordergrund]" : AppTitle;

        if (IsHandleCreated)
        {
            SetWindowPos(
                Handle,
                topMost ? HWND_TOPMOST : HWND_NOTOPMOST,
                0,
                0,
                0,
                0,
                SWP_NOMOVE | SWP_NOSIZE | SWP_NOACTIVATE
            );
        }

        UpdateMenuChecks();
        SaveWindowSettings();

        if (notifyWebView)
        {
            SendHostStateToWebView();
        }
    }

    private void EnforceTopMostNoActivate()
    {
        if (!_settings.TopMost || !Visible || WindowState == FormWindowState.Minimized || !IsHandleCreated)
        {
            return;
        }
        if (_trayMenu.Visible)
        {
            return;
        }
        if (GetForegroundWindow() == Handle)
        {
            return;
        }

        SetWindowPos(Handle, HWND_TOPMOST, 0, 0, 0, 0, SWP_NOMOVE | SWP_NOSIZE | SWP_NOACTIVATE);
    }

    private void CycleOpacity()
    {
        int next = _settings.OpacityPct switch
        {
            > 85 => 85,
            > 70 => 70,
            > 55 => 55,
            _ => 100
        };
        SetOpacityPercent(next, notifyWebView: true);
    }

    private void ResetWindowBounds()
    {
        WindowState = FormWindowState.Normal;
        Size = new Size(DefaultWidth, DefaultHeight);
        var area = (Screen.PrimaryScreen ?? Screen.FromControl(this)).WorkingArea;
        Location = new Point(
            area.Left + Math.Max(0, (area.Width - DefaultWidth) / 2),
            area.Top + Math.Max(0, (area.Height - DefaultHeight) / 2)
        );
        ShowAndFocusOverlay();
    }

    private void EnableDarkTitleBar()
    {
        int useDark = 1;
        // 20 = Windows 11 / Win10 20H1+, 19 = older Win10 builds
        if (DwmSetWindowAttribute(Handle, 20, ref useDark, sizeof(int)) != 0)
        {
            DwmSetWindowAttribute(Handle, 19, ref useDark, sizeof(int));
        }
    }

    private void InitializeSystemMenu()
    {
        IntPtr menu = GetSystemMenu(Handle, false);
        if (menu == IntPtr.Zero) return;

        AppendMenu(menu, MF_SEPARATOR, UIntPtr.Zero, string.Empty);
        AppendMenu(menu, MF_STRING, new UIntPtr(CMD_TOPMOST), "Immer im Vordergrund");
        AppendMenu(menu, MF_STRING, new UIntPtr(CMD_OPACITY_100), "Deckkraft: 100 %");
        AppendMenu(menu, MF_STRING, new UIntPtr(CMD_OPACITY_85), "Deckkraft: 85 %");
        AppendMenu(menu, MF_STRING, new UIntPtr(CMD_OPACITY_70), "Deckkraft: 70 %");
        AppendMenu(menu, MF_STRING, new UIntPtr(CMD_OPACITY_55), "Deckkraft: 55 %");
        AppendMenu(menu, MF_STRING, new UIntPtr(CMD_RESET_SIZE), $"Standardgröße ({DefaultWidth} × {DefaultHeight})");
    }

    private void UpdateMenuChecks()
    {
        _trayTopMostItem.Checked = _settings.TopMost;
        _trayOpacity100Item.Checked = _settings.OpacityPct == 100;
        _trayOpacity85Item.Checked = _settings.OpacityPct == 85;
        _trayOpacity70Item.Checked = _settings.OpacityPct == 70;
        _trayOpacity55Item.Checked = _settings.OpacityPct == 55;

        if (!IsHandleCreated) return;
        IntPtr menu = GetSystemMenu(Handle, false);
        if (menu == IntPtr.Zero) return;

        CheckMenuItem(menu, CMD_TOPMOST, _settings.TopMost ? MF_CHECKED : MF_UNCHECKED);
        CheckMenuItem(menu, CMD_OPACITY_100, _settings.OpacityPct == 100 ? MF_CHECKED : MF_UNCHECKED);
        CheckMenuItem(menu, CMD_OPACITY_85, _settings.OpacityPct == 85 ? MF_CHECKED : MF_UNCHECKED);
        CheckMenuItem(menu, CMD_OPACITY_70, _settings.OpacityPct == 70 ? MF_CHECKED : MF_UNCHECKED);
        CheckMenuItem(menu, CMD_OPACITY_55, _settings.OpacityPct == 55 ? MF_CHECKED : MF_UNCHECKED);
    }

    private void SendHostStateToWebView()
    {
        if (_webView.CoreWebView2 == null) return;
        try
        {
            string payload = JsonSerializer.Serialize(new
            {
                type = "hostState",
                topMost = _settings.TopMost,
                opacityPct = _settings.OpacityPct,
                hkF8Ok = _hkF8Registered,
                hkF9Ok = _hkF9Registered,
                hkF10Ok = _hkF10Registered,
                hkF8FallbackOk = _hkF8FallbackRegistered,
                hkF9FallbackOk = _hkF9FallbackRegistered,
                hkF10FallbackOk = _hkF10FallbackRegistered
            });
            _webView.CoreWebView2.PostWebMessageAsJson(payload);
        }
        catch
        {
            // Ignore WebView messaging errors during initialization/teardown.
        }
    }

    private void SetOpacityPercent(int pct, bool notifyWebView = false)
    {
        int clamped = Math.Clamp(pct, 40, 100);
        _settings.OpacityPct = clamped;
        Opacity = clamped / 100.0;
        UpdateMenuChecks();

        if (notifyWebView && _webView.CoreWebView2 != null)
        {
            try
            {
                string payload = JsonSerializer.Serialize(new { type = "opacityChanged", pct = clamped });
                _webView.CoreWebView2.PostWebMessageAsJson(payload);
            }
            catch
            {
                // Ignore WebView messaging errors during initialization/teardown.
            }
        }
    }

    private async Task InitializeAsync()
    {
        try
        {
            string webDir = ExtractEmbeddedWebAssets();
            string userDataDir = Path.Combine(_appDataDir, "webview2");
            Directory.CreateDirectory(userDataDir);

            var env = await CoreWebView2Environment.CreateAsync(null, userDataDir);
            await _webView.EnsureCoreWebView2Async(env);

            var core = _webView.CoreWebView2;
            core.Settings.IsStatusBarEnabled = false;
            core.Settings.IsZoomControlEnabled = false;
            core.Settings.AreDevToolsEnabled = false;
            core.Settings.AreBrowserAcceleratorKeysEnabled = true;

            core.SetVirtualHostNameToFolderMapping(
                VirtualHost,
                webDir,
                CoreWebView2HostResourceAccessKind.Allow
            );

            core.NewWindowRequested += (_, args) =>
            {
                args.Handled = true;
                OpenExternalUrl(args.Uri);
            };

            core.NavigationStarting += (_, args) =>
            {
                if (Uri.TryCreate(args.Uri, UriKind.Absolute, out var uri) &&
                    (uri.Scheme == Uri.UriSchemeHttp || uri.Scheme == Uri.UriSchemeHttps) &&
                    !string.Equals(uri.Host, VirtualHost, StringComparison.OrdinalIgnoreCase))
                {
                    args.Cancel = true;
                    OpenExternalUrl(args.Uri);
                }
            };

            core.WebMessageReceived += (_, args) =>
            {
                try
                {
                    using var doc = JsonDocument.Parse(args.WebMessageAsJson);
                    var root = doc.RootElement;
                    if (!root.TryGetProperty("type", out var typeProp)) return;
                    string? msgType = typeProp.GetString();

                    if (msgType == "setOpacity" &&
                        root.TryGetProperty("pct", out var pctProp) &&
                        pctProp.TryGetInt32(out int pct))
                    {
                        int clamped = Math.Clamp(pct, 40, 100);
                        if (IsHandleCreated)
                        {
                            BeginInvoke(new Action(() => SetOpacityPercent(clamped, notifyWebView: false)));
                        }
                    }
                    else if (msgType == "getHostState")
                    {
                        if (IsHandleCreated)
                        {
                            BeginInvoke(new Action(SendHostStateToWebView));
                        }
                    }
                    else if (msgType == "toggleTopMost")
                    {
                        if (IsHandleCreated)
                        {
                            BeginInvoke(new Action(ToggleTopMost));
                        }
                    }
                    else if (msgType == "setTopMost" &&
                             root.TryGetProperty("value", out var valProp) &&
                             (valProp.ValueKind == JsonValueKind.True || valProp.ValueKind == JsonValueKind.False))
                    {
                        bool target = valProp.GetBoolean();
                        if (IsHandleCreated)
                        {
                            BeginInvoke(new Action(() => ApplyTopMost(target, notifyWebView: true)));
                        }
                    }
                    else if (msgType == "checkUpdates")
                    {
                        bool openModal = root.TryGetProperty("openModal", out var omProp) && omProp.ValueKind == JsonValueKind.True;
                        _ = CheckForUpdatesAsync(openModal);
                    }
                    else if (msgType == "hangarOcr")
                    {
                        string source = root.TryGetProperty("source", out var srcProp) && srcProp.ValueKind == JsonValueKind.String
                            ? (srcProp.GetString() ?? "clipboard")
                            : "clipboard";
                        if (IsHandleCreated)
                        {
                            BeginInvoke(new Action(() => HandleHangarOcrRequest(source)));
                        }
                    }
                }
                catch
                {
                    // Ignore malformed messages
                }
            };

            core.NavigationCompleted += (_, _) =>
            {
                if (IsHandleCreated)
                {
                    BeginInvoke(new Action(() =>
                    {
                        ApplyTopMost(_settings.TopMost, notifyWebView: true);
                    }));
                }
            };

            core.Navigate($"https://{VirtualHost}/index.html?overlay=1");
            ApplyTopMost(_settings.TopMost, notifyWebView: false);
        }
        catch (WebView2RuntimeNotFoundException)
        {
            var result = MessageBox.Show(
                "Für SPACE GAME Credit Companion wird die Microsoft Edge WebView2 Runtime benötigt.\n\n" +
                "Möchtest du die offizielle Download-Seite jetzt im Browser öffnen?",
                AppTitle,
                MessageBoxButtons.YesNo,
                MessageBoxIcon.Warning
            );
            if (result == DialogResult.Yes)
            {
                OpenExternalUrl("https://developer.microsoft.com/en-us/microsoft-edge/webview2/");
            }
            Close();
        }
        catch (Exception ex)
        {
            MessageBox.Show(
                $"Fehler beim Initialisieren der Oberfläche:\n\n{ex.Message}",
                AppTitle,
                MessageBoxButtons.OK,
                MessageBoxIcon.Error
            );
        }
    }

    private async Task CheckForUpdatesAsync(bool openModal)
    {
        try
        {
            using var resp = await UpdateHttpClient.GetAsync(GitHubLatestReleaseApi).ConfigureAwait(false);
            if (!resp.IsSuccessStatusCode)
            {
                PostUpdateCheckResult(new
                {
                    type = "updateCheckResult",
                    ok = false,
                    openModal,
                    error = $"GitHub API Status {(int)resp.StatusCode}"
                });
                return;
            }

            string json = await resp.Content.ReadAsStringAsync().ConfigureAwait(false);
            using var doc = JsonDocument.Parse(json);
            var root = doc.RootElement;

            string tagName = root.TryGetProperty("tag_name", out var tagProp) ? (tagProp.GetString() ?? string.Empty) : string.Empty;
            string title = root.TryGetProperty("name", out var nameProp) ? (nameProp.GetString() ?? tagName) : tagName;
            string htmlUrl = root.TryGetProperty("html_url", out var htmlProp) ? (htmlProp.GetString() ?? GitHubReleasesPage) : GitHubReleasesPage;
            if (!htmlUrl.StartsWith("https://github.com/", StringComparison.OrdinalIgnoreCase))
            {
                htmlUrl = GitHubReleasesPage;
            }

            string publishedAt = root.TryGetProperty("published_at", out var pubProp) ? (pubProp.GetString() ?? string.Empty) : string.Empty;
            string body = root.TryGetProperty("body", out var bodyProp) ? (bodyProp.GetString() ?? string.Empty) : string.Empty;
            if (body.Length > 1200)
            {
                body = body[..1200] + "\n...";
            }

            string downloadUrl = string.Empty;
            if (root.TryGetProperty("assets", out var assetsProp) && assetsProp.ValueKind == JsonValueKind.Array)
            {
                foreach (var asset in assetsProp.EnumerateArray())
                {
                    string assetName = asset.TryGetProperty("name", out var an) ? (an.GetString() ?? string.Empty) : string.Empty;
                    string dlUrl = asset.TryGetProperty("browser_download_url", out var du) ? (du.GetString() ?? string.Empty) : string.Empty;
                    if (assetName.EndsWith(".exe", StringComparison.OrdinalIgnoreCase) &&
                        dlUrl.StartsWith("https://github.com/", StringComparison.OrdinalIgnoreCase))
                    {
                        downloadUrl = dlUrl;
                        break;
                    }
                }
            }

            PostUpdateCheckResult(new
            {
                type = "updateCheckResult",
                ok = true,
                openModal,
                tagName,
                title,
                htmlUrl,
                downloadUrl,
                publishedAt,
                notes = body
            });
        }
        catch (Exception ex)
        {
            PostUpdateCheckResult(new
            {
                type = "updateCheckResult",
                ok = false,
                openModal,
                error = ex.Message
            });
        }
    }

    private void HandleHangarOcrRequest(string source)
    {
        try
        {
            Bitmap? sourceBmp = null;
            if (string.Equals(source, "file", StringComparison.OrdinalIgnoreCase))
            {
                using var dlg = new OpenFileDialog
                {
                    Title = "Hangar-Screenshot auswählen (Experimentell)",
                    Filter = "Bilddateien (*.png;*.jpg;*.jpeg;*.bmp;*.webp)|*.png;*.jpg;*.jpeg;*.bmp;*.webp|Alle Dateien (*.*)|*.*",
                    Multiselect = false
                };
                if (dlg.ShowDialog(this) != DialogResult.OK || string.IsNullOrWhiteSpace(dlg.FileName))
                {
                    PostUpdateCheckResult(new { type = "hangarOcrResult", ok = false, cancelled = true, source });
                    return;
                }
                using var loaded = Image.FromFile(dlg.FileName);
                sourceBmp = new Bitmap(loaded);
            }
            else
            {
                if (!Clipboard.ContainsImage())
                {
                    PostUpdateCheckResult(new
                    {
                        type = "hangarOcrResult",
                        ok = false,
                        cancelled = false,
                        source,
                        error = "Kein Bild in der Zwischenablage gefunden. Tipp: Im Spiel mit Win+Shift+S einen Bereich vom Hangar kopieren und dann erneut klicken."
                    });
                    return;
                }
                using var clipImg = Clipboard.GetImage();
                if (clipImg == null)
                {
                    PostUpdateCheckResult(new
                    {
                        type = "hangarOcrResult",
                        ok = false,
                        cancelled = false,
                        source,
                        error = "Zwischenablage-Bild konnte nicht gelesen werden."
                    });
                    return;
                }
                sourceBmp = new Bitmap(clipImg);
            }

            _ = Task.Run(() => RunHangarOcrAsync(sourceBmp, source));
        }
        catch (Exception ex)
        {
            PostUpdateCheckResult(new
            {
                type = "hangarOcrResult",
                ok = false,
                cancelled = false,
                source,
                error = $"Screenshot konnte nicht geladen werden: {ex.Message}"
            });
        }
    }

    private async Task RunHangarOcrAsync(Bitmap rawBmp, string source)
    {
        try
        {
            using (rawBmp)
            {
                int scale = rawBmp.Width < 1600 ? 2 : 1;
                using var workBmp = new Bitmap(rawBmp.Width * scale, rawBmp.Height * scale, PixelFormat.Format32bppArgb);
                using (var g = Graphics.FromImage(workBmp))
                {
                    g.InterpolationMode = InterpolationMode.HighQualityBicubic;
                    g.SmoothingMode = SmoothingMode.HighQuality;
                    g.PixelOffsetMode = PixelOffsetMode.HighQuality;
                    g.DrawImage(rawBmp, 0, 0, workBmp.Width, workBmp.Height);
                }

                using var ms = new MemoryStream();
                workBmp.Save(ms, ImageFormat.Png);
                ms.Position = 0;

                using var ras = ms.AsRandomAccessStream();
                var decoder = await BitmapDecoder.CreateAsync(ras);
                using var softwareBmp = await decoder.GetSoftwareBitmapAsync(BitmapPixelFormat.Bgra8, BitmapAlphaMode.Premultiplied);

                OcrEngine? engine =
                    OcrEngine.TryCreateFromLanguage(new Language("de-DE")) ??
                    OcrEngine.TryCreateFromUserProfileLanguages() ??
                    OcrEngine.TryCreateFromLanguage(new Language("en-US"));

                if (engine == null)
                {
                    PostUpdateCheckResult(new
                    {
                        type = "hangarOcrResult",
                        ok = false,
                        cancelled = false,
                        source,
                        error = "Windows-OCR-Engine (de-DE / en-US) ist auf diesem System nicht verfügbar."
                    });
                    return;
                }

                OcrResult ocrResult = await engine.RecognizeAsync(softwareBmp);
                var lines = new List<object>();
                foreach (var line in ocrResult.Lines)
                {
                    var words = line.Words.Select(w => new
                    {
                        text = w.Text,
                        x = Math.Round(w.BoundingRect.X, 1),
                        y = Math.Round(w.BoundingRect.Y, 1),
                        w = Math.Round(w.BoundingRect.Width, 1),
                        h = Math.Round(w.BoundingRect.Height, 1)
                    }).ToList();
                    lines.Add(new { text = line.Text, words });
                }

                PostUpdateCheckResult(new
                {
                    type = "hangarOcrResult",
                    ok = true,
                    source,
                    rawText = ocrResult.Text,
                    lines
                });
            }
        }
        catch (Exception ex)
        {
            PostUpdateCheckResult(new
            {
                type = "hangarOcrResult",
                ok = false,
                cancelled = false,
                source,
                error = $"Windows-OCR fehlgeschlagen: {ex.Message}"
            });
        }
    }

    private void PostUpdateCheckResult(object payload)
    {
        if (!IsHandleCreated || IsDisposed || _webView.CoreWebView2 == null) return;
        try
        {
            string json = JsonSerializer.Serialize(payload);
            BeginInvoke(new Action(() =>
            {
                if (!IsDisposed && _webView.CoreWebView2 != null)
                {
                    try
                    {
                        _webView.CoreWebView2.PostWebMessageAsJson(json);
                    }
                    catch
                    {
                        // Ignore WebView teardown race.
                    }
                }
            }));
        }
        catch
        {
            // Ignore closed/disposed handle races.
        }
    }

    private string ExtractEmbeddedWebAssets()
    {
        string webDir = Path.Combine(_appDataDir, "web");
        Directory.CreateDirectory(webDir);

        var asm = Assembly.GetExecutingAssembly();
        foreach (string resName in asm.GetManifestResourceNames())
        {
            if (!resName.StartsWith(EmbeddedPrefix, StringComparison.OrdinalIgnoreCase)) continue;
            string relPath = resName[EmbeddedPrefix.Length..].TrimStart('/', '\\').Replace('/', Path.DirectorySeparatorChar);
            if (string.IsNullOrEmpty(relPath) || relPath.Contains("..")) continue;

            using Stream? src = asm.GetManifestResourceStream(resName);
            if (src == null) continue;

            string destPath = Path.Combine(webDir, relPath);
            string? destDir = Path.GetDirectoryName(destPath);
            if (!string.IsNullOrEmpty(destDir)) Directory.CreateDirectory(destDir);
            using FileStream dst = File.Create(destPath);
            src.CopyTo(dst);
        }

        return webDir;
    }

    private static void OpenExternalUrl(string? url)
    {
        if (string.IsNullOrWhiteSpace(url)) return;
        if (!Uri.TryCreate(url, UriKind.Absolute, out var uri)) return;
        if (uri.Scheme != Uri.UriSchemeHttp && uri.Scheme != Uri.UriSchemeHttps) return;

        try
        {
            Process.Start(new ProcessStartInfo(uri.AbsoluteUri) { UseShellExecute = true });
        }
        catch
        {
            // Ignore shell launch errors cleanly.
        }
    }

    private WindowSettings LoadWindowSettings()
    {
        try
        {
            if (File.Exists(_settingsPath))
            {
                var loaded = JsonSerializer.Deserialize<WindowSettings>(File.ReadAllText(_settingsPath));
                if (loaded != null)
                {
                    if (loaded.SettingsVersion < 2)
                    {
                        loaded.TopMost = true;
                        loaded.SettingsVersion = 2;
                    }
                    return loaded;
                }
            }
        }
        catch
        {
            // Fall back to defaults on corrupt settings file.
        }

        return new WindowSettings { SettingsVersion = 2 };
    }

    private void ApplyWindowSettings(WindowSettings s)
    {
        int w = Math.Max(MinimumSize.Width, s.Width > 0 ? s.Width : DefaultWidth);
        int h = Math.Max(MinimumSize.Height, s.Height > 0 ? s.Height : DefaultHeight);
        Size = new Size(w, h);

        if (s.X.HasValue && s.Y.HasValue)
        {
            var pt = new Point(s.X.Value, s.Y.Value);
            bool visibleOnAnyScreen = Screen.AllScreens.Any(scr =>
                scr.WorkingArea.IntersectsWith(new Rectangle(pt, new Size(Math.Min(w, 160), Math.Min(h, 120))))
            );
            if (visibleOnAnyScreen)
            {
                StartPosition = FormStartPosition.Manual;
                Location = pt;
            }
            else
            {
                StartPosition = FormStartPosition.CenterScreen;
            }
        }
        else
        {
            StartPosition = FormStartPosition.CenterScreen;
        }

        TopMost = s.TopMost;
        int pct = Math.Clamp(s.OpacityPct is >= 40 and <= 100 ? s.OpacityPct : 100, 40, 100);
        s.OpacityPct = pct;
        Opacity = pct / 100.0;
    }

    private void SaveWindowSettings()
    {
        try
        {
            if (IsHandleCreated)
            {
                Rectangle bounds = WindowState == FormWindowState.Normal ? Bounds : RestoreBounds;
                if (bounds.Width > 0 && bounds.Height > 0)
                {
                    _settings.Width = Math.Max(MinimumSize.Width, bounds.Width);
                    _settings.Height = Math.Max(MinimumSize.Height, bounds.Height);
                    _settings.X = bounds.X;
                    _settings.Y = bounds.Y;
                }
            }
            _settings.SettingsVersion = 2;

            Directory.CreateDirectory(_appDataDir);
            File.WriteAllText(_settingsPath, JsonSerializer.Serialize(_settings));
        }
        catch
        {
            // Do not block closing if settings directory is read-only.
        }
    }

    private sealed class WindowSettings
    {
        public int SettingsVersion { get; set; } = 0;
        public int Width { get; set; } = DefaultWidth;
        public int Height { get; set; } = DefaultHeight;
        public int? X { get; set; }
        public int? Y { get; set; }
        public bool TopMost { get; set; } = true;
        public int OpacityPct { get; set; } = 100;
    }
}
