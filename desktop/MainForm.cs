using System;
using System.Diagnostics;
using System.Drawing;
using System.IO;
using System.Linq;
using System.Reflection;
using System.Runtime.InteropServices;
using System.Text.Json;
using System.Threading.Tasks;
using System.Windows.Forms;
using Microsoft.Web.WebView2.Core;
using Microsoft.Web.WebView2.WinForms;

namespace SpaceGameCompanion;

internal sealed class MainForm : Form
{
    private const string AppTitle = "SPACE GAME Credit Companion";
    private const string VirtualHost = "app.spacegame.local";
    private const string EmbeddedPrefix = "web/";
    private const int DefaultWidth = 500;
    private const int DefaultHeight = 820;

    private const int WM_SYSCOMMAND = 0x0112;
    private const int WM_HOTKEY = 0x0312;
    private const uint MF_STRING = 0x0000;
    private const uint MF_SEPARATOR = 0x0800;
    private const uint MF_CHECKED = 0x0008;
    private const uint MF_UNCHECKED = 0x0000;

    private const uint MOD_ALT_NOREPEAT = 0x0001 | 0x4000;
    private const int HK_TOGGLE_VISIBILITY = 1;
    private const int HK_CYCLE_OPACITY = 2;
    private const int HK_TOGGLE_TOPMOST = 3;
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

    [DllImport("user32.dll")]
    private static extern bool RegisterHotKey(IntPtr hWnd, int id, uint fsModifiers, uint vk);

    [DllImport("user32.dll")]
    private static extern bool UnregisterHotKey(IntPtr hWnd, int id);

    private readonly string _appDataDir;
    private readonly string _settingsPath;
    private readonly WebView2 _webView;
    private readonly NotifyIcon _trayIcon;
    private readonly ContextMenuStrip _trayMenu;
    private readonly ToolStripMenuItem _trayTopMostItem;
    private readonly ToolStripMenuItem _trayOpacity100Item;
    private readonly ToolStripMenuItem _trayOpacity85Item;
    private readonly ToolStripMenuItem _trayOpacity70Item;
    private readonly ToolStripMenuItem _trayOpacity55Item;
    private WindowSettings _settings;

    public MainForm()
    {
        _appDataDir = Path.Combine(
            Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData),
            "SpaceGameCompanion"
        );
        _settingsPath = Path.Combine(_appDataDir, "window.json");
        _settings = LoadWindowSettings();

        Text = AppTitle;
        BackColor = Color.FromArgb(255, 9, 9, 11);
        MinimumSize = new Size(380, 520);
        ApplyWindowSettings(_settings);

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
        var miToggle = new ToolStripMenuItem("Ein- / Ausblenden (Alt+F8)");
        miToggle.Click += (_, _) => ToggleVisibility();

        _trayTopMostItem = new ToolStripMenuItem("Immer im Vordergrund (Alt+F10)");
        _trayTopMostItem.Click += (_, _) => ToggleTopMost();

        var miCycleOpacity = new ToolStripMenuItem("Transparenz wechseln (Alt+F9)");
        miCycleOpacity.Click += (_, _) => CycleOpacity();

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

        var miWebApp = new ToolStripMenuItem("Online-WebApp im Browser öffnen");
        miWebApp.Click += (_, _) => OpenExternalUrl("https://ovelalla.github.io/spacegame-credit-companion/");

        var miExit = new ToolStripMenuItem("Beenden");
        miExit.Click += (_, _) => Close();

        _trayMenu.Items.AddRange(new ToolStripItem[]
        {
            miToggle,
            _trayTopMostItem,
            miCycleOpacity,
            miOpacitySub,
            new ToolStripSeparator(),
            miResetBounds,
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
        Controls.Add(_webView);

        Load += async (_, _) => await InitializeAsync();
        FormClosing += (_, _) =>
        {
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
        UpdateMenuChecks();
    }

    protected override void OnHandleDestroyed(EventArgs e)
    {
        UnregisterGlobalHotkeys();
        base.OnHandleDestroyed(e);
    }

    protected override void WndProc(ref Message m)
    {
        if (m.Msg == WM_HOTKEY)
        {
            switch (m.WParam.ToInt32())
            {
                case HK_TOGGLE_VISIBILITY:
                    ToggleVisibility();
                    return;
                case HK_CYCLE_OPACITY:
                    CycleOpacity();
                    return;
                case HK_TOGGLE_TOPMOST:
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

    private void RegisterGlobalHotkeys()
    {
        if (!IsHandleCreated) return;
        try
        {
            RegisterHotKey(Handle, HK_TOGGLE_VISIBILITY, MOD_ALT_NOREPEAT, VK_F8);
            RegisterHotKey(Handle, HK_CYCLE_OPACITY, MOD_ALT_NOREPEAT, VK_F9);
            RegisterHotKey(Handle, HK_TOGGLE_TOPMOST, MOD_ALT_NOREPEAT, VK_F10);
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
        }
        catch
        {
            // Ignore cleanup errors during window teardown.
        }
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
        TopMost = _settings.TopMost;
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
        TopMost = !TopMost;
        _settings.TopMost = TopMost;
        UpdateMenuChecks();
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
        _trayTopMostItem.Checked = TopMost;
        _trayOpacity100Item.Checked = _settings.OpacityPct == 100;
        _trayOpacity85Item.Checked = _settings.OpacityPct == 85;
        _trayOpacity70Item.Checked = _settings.OpacityPct == 70;
        _trayOpacity55Item.Checked = _settings.OpacityPct == 55;

        if (!IsHandleCreated) return;
        IntPtr menu = GetSystemMenu(Handle, false);
        if (menu == IntPtr.Zero) return;

        CheckMenuItem(menu, CMD_TOPMOST, TopMost ? MF_CHECKED : MF_UNCHECKED);
        CheckMenuItem(menu, CMD_OPACITY_100, _settings.OpacityPct == 100 ? MF_CHECKED : MF_UNCHECKED);
        CheckMenuItem(menu, CMD_OPACITY_85, _settings.OpacityPct == 85 ? MF_CHECKED : MF_UNCHECKED);
        CheckMenuItem(menu, CMD_OPACITY_70, _settings.OpacityPct == 70 ? MF_CHECKED : MF_UNCHECKED);
        CheckMenuItem(menu, CMD_OPACITY_55, _settings.OpacityPct == 55 ? MF_CHECKED : MF_UNCHECKED);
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
                    if (root.TryGetProperty("type", out var typeProp) &&
                        typeProp.GetString() == "setOpacity" &&
                        root.TryGetProperty("pct", out var pctProp) &&
                        pctProp.TryGetInt32(out int pct))
                    {
                        int clamped = Math.Clamp(pct, 40, 100);
                        if (IsHandleCreated)
                        {
                            BeginInvoke(new Action(() => SetOpacityPercent(clamped, notifyWebView: false)));
                        }
                    }
                }
                catch
                {
                    // Ignore malformed messages
                }
            };

            core.Navigate($"https://{VirtualHost}/index.html?overlay=1");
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
                if (loaded != null) return loaded;
            }
        }
        catch
        {
            // Fall back to defaults on corrupt settings file.
        }

        return new WindowSettings();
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
            Rectangle bounds = WindowState == FormWindowState.Normal ? Bounds : RestoreBounds;
            _settings.Width = Math.Max(MinimumSize.Width, bounds.Width);
            _settings.Height = Math.Max(MinimumSize.Height, bounds.Height);
            _settings.X = bounds.X;
            _settings.Y = bounds.Y;
            _settings.TopMost = TopMost;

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
        public int Width { get; set; } = DefaultWidth;
        public int Height { get; set; } = DefaultHeight;
        public int? X { get; set; }
        public int? Y { get; set; }
        public bool TopMost { get; set; } = true;
        public int OpacityPct { get; set; } = 100;
    }
}
