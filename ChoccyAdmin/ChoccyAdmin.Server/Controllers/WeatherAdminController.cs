using ChoccyAdmin.Server.Design;
using ChoccyAdmin.Server.Models;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using TypeSharp;

namespace ChoccyAdmin.Server.Controllers;

[ApiController]
[TypeScriptGenerator]
[Authorize(Roles = "Admin")]
[ReactRoute("/weather/admin")]
[Route("api/[controller]/[action]")]
public class WeatherAdminController : ControllerBase, IWebPage<string>
{
    private static readonly string[] Summaries =
    [
        "Freezing", "Bracing", "Chilly", "Cool", "Mild", "Warm", "Balmy", "Hot", "Sweltering", "Scorching"
    ];

    private readonly ILogger<WeatherAdminController> _logger;

    public WeatherAdminController(ILogger<WeatherAdminController> logger)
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
}
