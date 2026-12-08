using System;
using System.Runtime.InteropServices;
using System.Threading;
using System.Windows.Forms;

namespace SpaceGameCompanion;

internal static class Program
{
    private const string SingleInstanceMutexName = @"Local\SpaceGameCreditCompanion_SingleInstance_v1";
    private static readonly IntPtr HWND_BROADCAST = new(0xFFFF);

    internal static readonly uint WmActivateExisting = RegisterWindowMessage("SG_COMPANION_ACTIVATE_V1");

    [DllImport("user32.dll", CharSet = CharSet.Unicode)]
    private static extern uint RegisterWindowMessage(string lpString);

    [DllImport("user32.dll")]
    private static extern bool PostMessage(IntPtr hWnd, uint msg, IntPtr wParam, IntPtr lParam);

    [STAThread]
    private static void Main()
    {
        using var mutex = new Mutex(true, SingleInstanceMutexName, out bool createdNew);
        if (!createdNew)
        {
            if (WmActivateExisting != 0)
            {
                PostMessage(HWND_BROADCAST, WmActivateExisting, IntPtr.Zero, IntPtr.Zero);
            }
            return;
        }

        ApplicationConfiguration.Initialize();

        try
        {
            Application.Run(new MainForm());
        }
        catch (Exception ex)
        {
            MessageBox.Show(
                $"SPACE GAME Credit Companion konnte nicht gestartet werden:\n\n{ex.Message}",
                "SPACE GAME Credit Companion",
                MessageBoxButtons.OK,
                MessageBoxIcon.Error
            );
        }
    }
}
