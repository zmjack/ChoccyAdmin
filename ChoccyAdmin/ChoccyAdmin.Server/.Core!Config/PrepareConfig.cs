using Prepare;

namespace ChoccyAdmin.Server.Core;

internal static class PrepareConfig
{
    internal const string ClientProjectName = "choccyadmin.client";

    internal enum Type
    {
        None,
        Server,
        Router,
        TypeSharp,
    }

    internal static string GetSourcePath(PrepareProject project, Type type)
    {
        var basePath = Path.Combine(project.ProjectRoot, "..", ClientProjectName, "src", "!autogen");
        return type switch
        {
            Type.Server => Path.Combine(basePath, "AppServer.ts"),
            Type.Router => Path.Combine(basePath, "Router.tsx"),
            Type.TypeSharp => Path.Combine(basePath, "api.ts"),
            _ => throw new NotImplementedException(),
        };
    }
}
