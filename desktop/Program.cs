using System;
using System.Windows.Forms;

namespace SpaceGameCompanion;

internal static class Program
{
    [STAThread]
    private static void Main()
    {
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
