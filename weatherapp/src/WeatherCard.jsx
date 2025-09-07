export default function WeatherCard({ weatherdata }) {
  return (
    <>
      <div className="weather-card">
        {weatherdata && weatherdata.main && (
          <div className="weather-data">
            <h2 id="h2-temp">
              Temp: {Math.round(weatherdata.main.temp - 273.15)} °C
            </h2>

            <p id="p-main">Weather: {weatherdata.weather[0].main}</p>
            <p id="p-humidit">Humidity:{weatherdata.main.humidity}</p>

            <p id="p-wind">Wind Speed: {weatherdata.wind.speed} m/s</p>
          </div>
        )}
      </div>
    </>
  );
}
