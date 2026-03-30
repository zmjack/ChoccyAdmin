using ChoccyAdmin.Server.Design;
using ChoccyAdmin.Server.Models;
using Microsoft.AspNetCore.Mvc;
using TypeSharp;

namespace ChoccyAdmin.Server.Controllers;

[ApiController]
[TypeScriptGenerator]
[ReactRoute("/weather/any")]
[Route("api/[controller]/[action]")]
public class WeatherAnyController : ControllerBase, IWebPage<string>
{
    private static readonly string[] Summaries =
    [
        "Freezing", "Bracing", "Chilly", "Cool", "Mild", "Warm", "Balmy", "Hot", "Sweltering", "Scorching"
    ];

    private readonly ILogger<WeatherAdminController> _logger;

    public WeatherAnyController(ILogger<WeatherAdminController> logger)
    {
        _logger = logger;
    }

    [HttpGet]
    public WeatherForecast[] Default()
    {
        return
        [
            ..
            from index in Enumerable.Range(1, 5)
            select new WeatherForecast
            {
                Date = DateOnly.FromDateTime(DateTime.Now.AddDays(index)),
                TemperatureC = Random.Shared.Next(-20, 55),
                Summary = Summaries[Random.Shared.Next(Summaries.Length)]
            }
        ];
    }

    public string Index()
    {
        throw new NotImplementedException();
    }

    [HttpGet]
    [Produces("application/json", ["application/json+type"])]
    public WeatherForecast[] Accept()
    {
        return
        [
            ..
            from index in Enumerable.Range(1, 5)
            select new WeatherForecast
            {
                Date = DateOnly.FromDateTime(DateTime.Now.AddDays(index)),
                TemperatureC = Random.Shared.Next(-20, 55),
                Summary = Summaries[Random.Shared.Next(Summaries.Length)]
            }
        ];
    }
}
