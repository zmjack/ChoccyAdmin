namespace ChoccyAdmin.Server.Antd;

public partial class TableSource<T>
{
    public class TablePaginition
    {
        public int Page { get; set; }
        public int PageSize { get; set; }
        public int PageCount { get; set; }
    }
}
