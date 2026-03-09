using TypeSharp;

namespace ChoccyAdmin.Server.Interaction;

public abstract class AntTableFetchFilter
{
    public int PageSize
    {
        get => field;
        set => field = value <= 0 ? 20 : value;
    } = 20;
    public int Page
    {
        get => field;
        set => field = value <= 0 ? 1 : value;
    } = 1;
    public string? SortField { get; set; }
    public string? SortOrder { get; set; }

    [TypeScriptIgnore]
    public bool Descending => SortOrder == "descend";
    public Dictionary<string, string[]>? FilteredValues { get; set; }
}
