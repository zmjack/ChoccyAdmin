namespace ChoccyAdmin.Server.Antd;

public partial class TableSource<T>
{
    public class Column
    {
        public required string Title { get; set; }
        public required string Index { get; set; }
        public required string Key { get; set; }
        public Filter? Filter { get; set; }
    }
}
