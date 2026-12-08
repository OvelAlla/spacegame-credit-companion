param(
    [int]$Width = 470,
    [int]$Height = 780,
    [int]$PosX = 24,
    [int]$PosY = 48
)

$ErrorActionPreference = "Stop"

Add-Type -AssemblyName System.Windows.Forms
Add-Type -AssemblyName System.Drawing

$csharpCode = @"
using System;
using System.Collections.Generic;
using System.Runtime.InteropServices;
using System.Text;
using System.Windows.Forms;

public static class SgOverlayNative {
    public delegate bool EnumWindowsProc(IntPtr hWnd, IntPtr lParam);

    [DllImport("user32.dll")]
    public static extern bool EnumWindows(EnumWindowsProc lpEnumFunc, IntPtr lParam);

    [DllImport("user32.dll", CharSet = CharSet.Unicode)]
    public static extern int GetWindowText(IntPtr hWnd, StringBuilder lpString, int nMaxCount);

    [DllImport("user32.dll", CharSet = CharSet.Unicode)]
    public static extern int GetClassName(IntPtr hWnd, StringBuilder lpClassName, int nMaxCount);

    [DllImport("user32.dll")]
    public static extern bool IsWindowVisible(IntPtr hWnd);

    [DllImport("user32.dll")]
    public static extern bool IsWindow(IntPtr hWnd);

    [DllImport("user32.dll")]
    public static extern bool ShowWindow(IntPtr hWnd, int nCmdShow);

    [DllImport("user32.dll")]
    public static extern bool SetWindowPos(IntPtr hWnd, IntPtr hWndInsertAfter, int X, int Y, int cx, int cy, uint uFlags);

    [DllImport("user32.dll", EntryPoint = "GetWindowLong")]
    private static extern int GetWindowLong32(IntPtr hWnd, int nIndex);

    [DllImport("user32.dll", EntryPoint = "GetWindowLongPtr")]
    private static extern IntPtr GetWindowLongPtr64(IntPtr hWnd, int nIndex);

    [DllImport("user32.dll", EntryPoint = "SetWindowLong")]
    private static extern int SetWindowLong32(IntPtr hWnd, int nIndex, int dwNewLong);

    [DllImport("user32.dll", EntryPoint = "SetWindowLongPtr")]
    private static extern IntPtr SetWindowLongPtr64(IntPtr hWnd, int nIndex, IntPtr dwNewLong);

    [DllImport("user32.dll")]
    public static extern bool SetLayeredWindowAttributes(IntPtr hWnd, uint crKey, byte bAlpha, uint dwFlags);

    [DllImport("user32.dll")]
    public static extern bool PostMessage(IntPtr hWnd, uint Msg, IntPtr wParam, IntPtr lParam);

    [DllImport("user32.dll")]
    public static extern bool RegisterHotKey(IntPtr hWnd, int id, uint fsModifiers, uint vk);

    [DllImport("user32.dll")]
    public static extern bool UnregisterHotKey(IntPtr hWnd, int id);

    public static IntPtr[] SnapshotVisibleWindows() {
        List<IntPtr> list = new List<IntPtr>();
        EnumWindows(delegate(IntPtr hWnd, IntPtr lParam) {
            if (IsWindowVisible(hWnd)) {
                list.Add(hWnd);
            }
            return true;
        }, IntPtr.Zero);
        return list.ToArray();
    }

    public static IntPtr FindNewOverlayWindow(string requiredToken, IntPtr[] excludedHwnds) {
        HashSet<long> excluded = new HashSet<long>();
        if (excludedHwnds != null) {
            for (int i = 0; i < excludedHwnds.Length; i++) {
                excluded.Add(excludedHwnds[i].ToInt64());
            }
        }
        IntPtr found = IntPtr.Zero;
        EnumWindows(delegate(IntPtr hWnd, IntPtr lParam) {
            if (!IsWindowVisible(hWnd)) return true;
            if (excluded.Contains(hWnd.ToInt64())) return true;
            StringBuilder cls = new StringBuilder(256);
            GetClassName(hWnd, cls, cls.Capacity);
            if (!string.Equals(cls.ToString(), "Chrome_WidgetWin_1", StringComparison.Ordinal)) return true;
            StringBuilder sb = new StringBuilder(512);
            GetWindowText(hWnd, sb, sb.Capacity);
            if (sb.ToString().IndexOf(requiredToken, StringComparison.OrdinalIgnoreCase) >= 0) {
                found = hWnd;
                return false;
            }
            return true;
        }, IntPtr.Zero);
        return found;
    }

    public static void SetTopMost(IntPtr hWnd, bool topMost) {
        IntPtr insertAfter = topMost ? new IntPtr(-1) : new IntPtr(-2);
        const uint flags = 0x0001 | 0x0002 | 0x0010 | 0x0040; // SWP_NOSIZE | SWP_NOMOVE | SWP_NOACTIVATE | SWP_SHOWWINDOW
        SetWindowPos(hWnd, insertAfter, 0, 0, 0, 0, flags);
    }

    public static void SetOpacity(IntPtr hWnd, byte alpha) {
        const int GWL_EXSTYLE = -20;
        const long WS_EX_LAYERED = 0x00080000L;
        const uint LWA_ALPHA = 0x00000002;
        if (IntPtr.Size == 8) {
            long ex = GetWindowLongPtr64(hWnd, GWL_EXSTYLE).ToInt64();
            SetWindowLongPtr64(hWnd, GWL_EXSTYLE, new IntPtr(ex | WS_EX_LAYERED));
        } else {
            int ex = GetWindowLong32(hWnd, GWL_EXSTYLE);
            SetWindowLong32(hWnd, GWL_EXSTYLE, ex | (int)WS_EX_LAYERED);
        }
        SetLayeredWindowAttributes(hWnd, 0, alpha, LWA_ALPHA);
    }

    public static void ClearOpacity(IntPtr hWnd) {
        const int GWL_EXSTYLE = -20;
        const long WS_EX_LAYERED = 0x00080000L;
        const uint LWA_ALPHA = 0x00000002;
        SetLayeredWindowAttributes(hWnd, 0, 255, LWA_ALPHA);
        if (IntPtr.Size == 8) {
            long ex = GetWindowLongPtr64(hWnd, GWL_EXSTYLE).ToInt64();
            SetWindowLongPtr64(hWnd, GWL_EXSTYLE, new IntPtr(ex & ~WS_EX_LAYERED));
        } else {
            int ex = GetWindowLong32(hWnd, GWL_EXSTYLE);
            SetWindowLong32(hWnd, GWL_EXSTYLE, ex & ~(int)WS_EX_LAYERED);
        }
    }

    public static void CloseWindow(IntPtr hWnd) {
        const uint WM_CLOSE = 0x0010;
        PostMessage(hWnd, WM_CLOSE, IntPtr.Zero, IntPtr.Zero);
    }

    public static string GetTitle(IntPtr hWnd) {
        StringBuilder sb = new StringBuilder(512);
        GetWindowText(hWnd, sb, sb.Capacity);
        return sb.ToString();
    }
}

public class SgHotkeyWindow : NativeWindow, IDisposable {
    public event Action<int> HotkeyPressed;
    private const int WM_HOTKEY = 0x0312;

    public SgHotkeyWindow() {
        CreateHandle(new CreateParams());
    }

    protected override void WndProc(ref Message m) {
        if (m.Msg == WM_HOTKEY) {
            int id = m.WParam.ToInt32();
            if (HotkeyPressed != null) {
                HotkeyPressed(id);
            }
        }
        base.WndProc(ref m);
    }

    public void Dispose() {
        DestroyHandle();
    }
}
"@

Add-Type -TypeDefinition $csharpCode -ReferencedAssemblies @("System.Windows.Forms", "System.Drawing")

# Locate Edge or Chrome
$browserCandidates = @(
    "C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe",
    "C:\Program Files\Microsoft\Edge\Application\msedge.exe",
    "C:\Program Files\Google\Chrome\Application\chrome.exe",
    "C:\Program Files (x86)\Google\Chrome\Application\chrome.exe"
)
$browserPath = $browserCandidates | Where-Object { Test-Path $_ } | Select-Object -First 1
if (-not $browserPath) {
    [System.Windows.Forms.MessageBox]::Show(
        "Weder Microsoft Edge noch Google Chrome gefunden. Bitte öffne companion\index.html direkt im Browser.",
        "SPACE GAME Companion",
        [System.Windows.Forms.MessageBoxButtons]::OK,
        [System.Windows.Forms.MessageBoxIcon]::Warning
    ) | Out-Null
    exit 1
}

$ovToken = [System.Guid]::NewGuid().ToString("N").Substring(0, 8)
$ovTitleTag = "[OV:$ovToken"

$indexPath = Join-Path $PSScriptRoot "index.html"
$overlayUrl = ([System.Uri]::new($indexPath)).AbsoluteUri + "?overlay=1&ovtoken=$ovToken"
$normalUrl = ([System.Uri]::new($indexPath)).AbsoluteUri
$obsWidgetPath = Join-Path $PSScriptRoot "obs-widget.html"
$obsWidgetUrl = ([System.Uri]::new($obsWidgetPath)).AbsoluteUri
$userDataDir = Join-Path $env:LOCALAPPDATA "SpaceGameCompanionOverlay"

$edgeArgs = @(
    "--app=$overlayUrl",
    "--new-window",
    "--no-default-browser-check",
    "--window-size=$Width,$Height",
    "--window-position=$PosX,$PosY",
    "--user-data-dir=`"$userDataDir`"",
    "--no-first-run",
    "--disable-features=msEdgeSidebarV2"
)

[IntPtr[]]$preWindows = [SgOverlayNative]::SnapshotVisibleWindows()
$proc = Start-Process -FilePath $browserPath -ArgumentList $edgeArgs -PassThru

# Poll only for the newly spawned isolated overlay window handle (never an existing browser)
$script:hwnd = [IntPtr]::Zero
for ($i = 0; $i -lt 60; $i++) {
    Start-Sleep -Milliseconds 250
    $script:hwnd = [SgOverlayNative]::FindNewOverlayWindow($ovTitleTag, [IntPtr[]]$preWindows)
    if ($script:hwnd -ne [IntPtr]::Zero) { break }
}

if ($script:hwnd -eq [IntPtr]::Zero) {
    [System.Windows.Forms.MessageBox]::Show(
        "Overlay-Fenster konnte nicht gefunden werden. Starte alternativ Start-WebApp.bat für den Browser.",
        "SPACE GAME Companion",
        [System.Windows.Forms.MessageBoxButtons]::OK,
        [System.Windows.Forms.MessageBoxIcon]::Error
    ) | Out-Null
    exit 1
}

$script:isVisible = $true
$script:isTopMost = $true
$script:alphaLevels = @(255, 215, 170) # 100%, ~84%, ~67%
$script:alphaIndex = 0
$script:userRequestedClose = $false
$script:lastTitleOpacity = -1

[SgOverlayNative]::SetTopMost($script:hwnd, $true)

# Tray Icon
$tray = New-Object System.Windows.Forms.NotifyIcon
$customIco = Join-Path $PSScriptRoot "favicon.ico"
if (Test-Path $customIco) {
    try {
        $tray.Icon = New-Object System.Drawing.Icon($customIco)
    } catch {
        $tray.Icon = [System.Drawing.SystemIcons]::Application
    }
} else {
    $tray.Icon = [System.Drawing.SystemIcons]::Application
}
$tray.Text = "SPACE GAME Credit Companion (Alt+F8 / Alt+F9 / Alt+F10)"
$tray.Visible = $true

$script:toggleVisibility = {
    if (-not [SgOverlayNative]::IsWindow($script:hwnd)) { return }
    if ($script:isVisible) {
        [SgOverlayNative]::ShowWindow($script:hwnd, 0) | Out-Null # SW_HIDE
        $script:isVisible = $false
    } else {
        [SgOverlayNative]::ShowWindow($script:hwnd, 5) | Out-Null # SW_SHOW
        [SgOverlayNative]::SetTopMost($script:hwnd, $script:isTopMost)
        $script:isVisible = $true
    }
}

$script:cycleOpacity = {
    if (-not [SgOverlayNative]::IsWindow($script:hwnd)) { return }
    $script:alphaIndex = ($script:alphaIndex + 1) % $script:alphaLevels.Length
    $alpha = [byte]$script:alphaLevels[$script:alphaIndex]
    if ($alpha -ge 255) {
        [SgOverlayNative]::ClearOpacity($script:hwnd)
    } else {
        [SgOverlayNative]::SetOpacity($script:hwnd, $alpha)
    }
}

$script:toggleTopMost = {
    if (-not [SgOverlayNative]::IsWindow($script:hwnd)) { return }
    $script:isTopMost = -not $script:isTopMost
    [SgOverlayNative]::SetTopMost($script:hwnd, $script:isTopMost)
}

# Context menu
$menu = New-Object System.Windows.Forms.ContextMenuStrip
$miShow = $menu.Items.Add("Ein-/Ausblenden (Alt+F8)")
$miOpacity = $menu.Items.Add("Transparenz wechseln (Alt+F9)")
$miTopMost = $menu.Items.Add("Immer im Vordergrund an/aus (Alt+F10)")
$menu.Items.Add("-") | Out-Null
$miWeb = $menu.Items.Add("Im normalen Browser öffnen")
$miObs = $menu.Items.Add("OBS-Widget öffnen")
$script:syncScript = Join-Path $PSScriptRoot "sync-game-data.ps1"
if (Test-Path $script:syncScript) {
    $miSync = $menu.Items.Add("Spieldaten aktualisieren (nach Patch)")
    $miSync.Add_Click({
        Start-Process powershell.exe -ArgumentList @("-NoProfile", "-ExecutionPolicy", "Bypass", "-File", "`"$($script:syncScript)`"") -Wait
        [System.Windows.Forms.MessageBox]::Show("Spieldaten aktualisiert! Bitte Overlay mit F5 neu laden.", "SPACE GAME Companion") | Out-Null
    })
}
$menu.Items.Add("-") | Out-Null
$miExit = $menu.Items.Add("Overlay beenden")

$miShow.Add_Click({ & $script:toggleVisibility })
$miOpacity.Add_Click({ & $script:cycleOpacity })
$miTopMost.Add_Click({ & $script:toggleTopMost })
$miWeb.Add_Click({ Start-Process $normalUrl })
$miObs.Add_Click({ Start-Process $obsWidgetUrl })
$miExit.Add_Click({
    $script:userRequestedClose = $true
    [System.Windows.Forms.Application]::Exit()
})

$tray.ContextMenuStrip = $menu
$tray.Add_DoubleClick({ & $script:toggleVisibility })

# Global Hotkeys via NativeWindow
$hkWin = New-Object SgHotkeyWindow
$MOD_ALT_NOREPEAT = [uint32](0x0001 -bor 0x4000)
[SgOverlayNative]::RegisterHotKey($hkWin.Handle, 1, $MOD_ALT_NOREPEAT, [uint32]0x77) | Out-Null # Alt+F8
[SgOverlayNative]::RegisterHotKey($hkWin.Handle, 2, $MOD_ALT_NOREPEAT, [uint32]0x78) | Out-Null # Alt+F9
[SgOverlayNative]::RegisterHotKey($hkWin.Handle, 3, $MOD_ALT_NOREPEAT, [uint32]0x79) | Out-Null # Alt+F10

$hkWin.add_HotkeyPressed({
    param($id)
    switch ($id) {
        1 { & $script:toggleVisibility }
        2 { & $script:cycleOpacity }
        3 { & $script:toggleTopMost }
    }
})

# Monitor overlay window closure & live title opacity sync
$watchTimer = New-Object System.Windows.Forms.Timer
$watchTimer.Interval = 150
$watchTimer.Add_Tick({
    if (-not [SgOverlayNative]::IsWindow($script:hwnd)) {
        [System.Windows.Forms.Application]::Exit()
        return
    }
    $curTitle = [SgOverlayNative]::GetTitle($script:hwnd)
    if ($curTitle -match ':OP:(\d+)\]') {
        $pct = [Math]::Max(40, [Math]::Min(100, [int]$matches[1]))
        if ($pct -ne $script:lastTitleOpacity) {
            $script:lastTitleOpacity = $pct
            if ($pct -ge 100) {
                [SgOverlayNative]::ClearOpacity($script:hwnd)
            } else {
                [SgOverlayNative]::SetOpacity($script:hwnd, [byte][Math]::Round($pct * 2.55))
            }
        }
    }
})
$watchTimer.Start()

$tray.ShowBalloonTip(3500, "SPACE GAME Credit Companion", "Overlay aktiv: Alt+F8 Ein/Aus · Alt+F9 Transparenz · Alt+F10 TopMost", [System.Windows.Forms.ToolTipIcon]::Info)

try {
    [System.Windows.Forms.Application]::Run()
} finally {
    $watchTimer.Stop()
    $watchTimer.Dispose()
    [SgOverlayNative]::UnregisterHotKey($hkWin.Handle, 1) | Out-Null
    [SgOverlayNative]::UnregisterHotKey($hkWin.Handle, 2) | Out-Null
    [SgOverlayNative]::UnregisterHotKey($hkWin.Handle, 3) | Out-Null
    $hkWin.Dispose()
    $tray.Visible = $false
    $tray.Dispose()
    if ([SgOverlayNative]::IsWindow($script:hwnd)) {
        [SgOverlayNative]::SetTopMost($script:hwnd, $false)
        [SgOverlayNative]::ClearOpacity($script:hwnd)
        if ($script:userRequestedClose) {
            [SgOverlayNative]::CloseWindow($script:hwnd)
        }
    }
}
