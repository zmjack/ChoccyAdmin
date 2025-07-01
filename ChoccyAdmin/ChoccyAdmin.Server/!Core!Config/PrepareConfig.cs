using Prepare;

namespace ChoccyAdmin.Server;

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

    internal static string GetTag(PrepareProject project)
    {
#if DEBUG
        return "DEV";
#else
        return "";
#endif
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
