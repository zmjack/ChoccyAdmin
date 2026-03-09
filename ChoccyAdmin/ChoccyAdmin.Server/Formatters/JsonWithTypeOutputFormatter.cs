using Microsoft.AspNetCore.Mvc.Formatters;
using Microsoft.Net.Http.Headers;
using System.Text;
using System.Text.Json;

namespace ChoccyAdmin.Server.Formatters;

public class JsonWithTypeOutputFormatter : TextOutputFormatter
{
    private readonly JsonSerializerOptions? _options;

    public JsonWithTypeOutputFormatter()
    {
        SupportedMediaTypes.Add(MediaTypeHeaderValue.Parse("application/json+type"));
        SupportedEncodings.Add(Encoding.UTF8);
        SupportedEncodings.Add(Encoding.Unicode);
    }
    public JsonWithTypeOutputFormatter(JsonSerializerOptions options) : this()
    {
        _options = options;
    }

    protected override bool CanWriteType(Type? type)
    {
        return true;
    }

    public override async Task WriteResponseBodyAsync(
        OutputFormatterWriteContext context, Encoding selectedEncoding)
    {
        var httpContext = context.HttpContext;
        var buffer = new StringBuilder();
        var model = context.Object!;
        var json = JsonSerializer.Serialize(model, model.GetType(), _options);
        buffer.AppendLine(json);
        await httpContext.Response.WriteAsync(buffer.ToString(), selectedEncoding);
    }
}
