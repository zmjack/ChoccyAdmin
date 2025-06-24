using Prepare;

namespace ChoccyAdmin.Server.Core;

internal static class PrepareConfig
{
    internal static string GetRouterPrepareSoucePath(PrepareProject project)
    {
        return Path.Combine(project.ProjectRoot, "..", "choccyadmin.client", "src", "!autogen", "Router.tsx");
    }
    internal static string GetTypeSharpPrepareSoucePath(PrepareProject project)
    {
        return Path.Combine(project.ProjectRoot, "..", "choccyadmin.client", "src", "!autogen", "api.ts");
    }
}
