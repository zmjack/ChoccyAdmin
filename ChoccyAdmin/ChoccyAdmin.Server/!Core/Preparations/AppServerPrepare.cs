using Prepare;
using System.Reflection;

namespace ChoccyAdmin.Server.Preparations;

public partial class AppServerPrepare : IDesignTimePrepareFactory
{
    public void Prepare(PrepareProject project, string[] args)
    {
        var sourcePath = PrepareConfig.GetSourcePath(project, PrepareConfig.Type.Server);
        var tag = PrepareConfig.GetTag(project);
        var now = DateTime.Now;
        var build = now.ToString($"yy.M.d.HHmm");
        var version = Assembly.GetExecutingAssembly().GetName().Version!;
        var ver = version.Revision == 0
            ? $"{version.Major}.{version.Minor}.{version.Build}"
            : $"{version.Major}.{version.Minor}.{version.Build},{version.Revision}";
        var code = $"""
        type AppServer = {"{"}
          version: string,
          build: string,
          tag: string
        {"}"}

        export const AppServer: AppServer =
        {"{"}
          version: '{ver}',
          build: '{build}',
          tag: '{tag}'
        {"}"};
        """;

        if (File.Exists(sourcePath))
        {
            var origin = File.ReadAllText(sourcePath);
            if (origin == code)
            {
                Console.WriteLine($"File does not need to be updated.");
                return;
            }
        }

        File.WriteAllText(sourcePath, code);
        Console.WriteLine($"File saved: {sourcePath}");
    }
}
