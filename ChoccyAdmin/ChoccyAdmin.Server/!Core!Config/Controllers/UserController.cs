using ChoccyAdmin.Server.Extensions;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using System.Reflection;
using TypeSharp;

namespace ChoccyAdmin.Server.Controllers;

[Authorize]
[ApiController]
[TypeScriptGenerator]
[Route("[controller]/[action]")]
public class UserController : Controller
{
    public UserController()
    {
    }

    public class UserProfile
    {
        public required string UserName { get; set; }
        public required string[] Roles { get; set; }
        public required string[] RoleDescriptions { get; set; }
    }

    [HttpGet]
    public UserProfile Profile()
    {
        var roles = User.GetRoles();
        return new()
        {
            UserName = User.Identity?.Name ?? "Unknown",
            Roles = [.. roles],
            RoleDescriptions = [.. from r in roles select BuiltinRole.Map[r]],
        };
    }

    [HttpGet]
    public string Version()
    {
        var version = Assembly.GetExecutingAssembly().GetName().Version!;
        var ver = version.Revision == 0
            ? $"{version.Major}.{version.Minor}.{version.Build}"
            : $"{version.Major}.{version.Minor}.{version.Build},{version.Revision}";
        return ver;
    }
}
