import { useEffect, useState } from 'react';
import { ChoccyAdmin } from '../../!autogen/api';

let api = new ChoccyAdmin.Server.Controllers.WeatherAnyController();

function WeatherAnyPanel() {
  const [forecasts, setForecasts] = useState<ChoccyAdmin.Server.Models.WeatherForecast[] | undefined>();

  const accept = () => {
    fetch(`/api/WeatherAny/Accept`, {
      method: 'GET',
      headers: {
        "Accept": "application/json+type",
      }
    }).then(async response => {
      console.log(await response.text());
    }).catch(reason => {
      return new Promise((_, reject) => reject(reason));
    });
  };

  useEffect(() => {
    api.default().then(data => setForecasts(data));
    api.accept("application/json+type").then(data => console.log(data));
    accept();
  }, []);

  const contents = forecasts === undefined
    ? <p><em>Loading... Please refresh once the ASP.NET backend has started. See <a href="https://aka.ms/jspsintegrationreact">https://aka.ms/jspsintegrationreact</a> for more details.</em></p>
    : <table className="table table-striped" aria-labelledby="tableLabel">
      <thead>
        <tr>
          <th>Date</th>
          <th>Temp. (C)</th>
          <th>Temp. (F)</th>
          <th>Summary</th>
        </tr>
      </thead>
      <tbody>
        {forecasts.map(forecast =>
          <tr key={`${forecast.date}`}>
            <td>{`${forecast.date}`}</td>
            <td>{forecast.temperatureC}</td>
            <td>{forecast.temperatureF}</td>
            <td>{forecast.summary}</td>
          </tr>
        )}
      </tbody>
    </table>;

  return (
    <div>
      <h1 id="tableLabel">Weather forecast</h1>
      <p>This component demonstrates fetching data from the server.</p>
      {contents}
    </div>
  );
}

export default WeatherAnyPanel;