namespace ChoccyAdmin.Server;

public static class BuiltinRole
{
    public const string Admin = "Administrator";

    public static readonly Dictionary<string, string> Map = new()
    {
        [nameof(Admin)] = Admin,
    };
}
