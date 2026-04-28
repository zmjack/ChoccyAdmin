namespace ChoccyAdmin.Server.Antd;

public partial class TableSource<T>
{
    public class Filter
    {
        public required string Text { get; set; }
        public required string Value { get; set; }
    }
}
