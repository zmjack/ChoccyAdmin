using NStandard.Static;
using System.ComponentModel.DataAnnotations;
using System.Reflection;

namespace ChoccyAdmin.Server.Antd;

public partial class TableSource<T>
{
    public required Column[] Columns { get; set; }
    public required T[] Data { get; set; }
    public TablePaginition? Paginition { get; set; }

    public static implicit operator TableSource<T>(T[] data)
    {
        var props = typeof(T).GetProperties();
        Column[] columns =
        [
            ..
            from p in props
            let displayAttribute = p.GetCustomAttribute<DisplayAttribute>()
            let title = displayAttribute is not null ? displayAttribute.Name : p.Name
            select new Column
            {
                Title = title,
                Index = StringEx.CamelCase(p.Name),
                Key = p.Name,
            }
        ];

        return new TableSource<T>
        {
            Columns = columns,
            Data = data,
        };
    }
}
