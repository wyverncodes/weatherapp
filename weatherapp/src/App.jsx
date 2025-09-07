import React, { useState } from "react";
import WeatherCard from "./WeatherCard";
import "./App.css";
export default function App() {
  const [query, setQuery] = useState("");
  //weatherdata is expected to be an object so imma set it to null or {} .
  const [weatherdata, setWeatherData] = useState(null);

  const weatherApp = async (e) => {
    e.preventDefault();
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${query}&appid=3c872b27ba2e10f239511e42923363d8`;
    try {
      const res = await fetch(url);
      const data = await res.json();
      console.log(data);
      setWeatherData(data);
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div>
      <h1 className="text">Weather App</h1>
      <form className="form-container" onSubmit={weatherApp}>
        <input
          className="input-box"
          type="text"
          name="query"
          placeholder="i.e. Jaipur"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        ></input>
        <button className="btn-submit" type="submit">
          Submit
        </button>
      </form>
     {/* passiing weatherdata stored in weatherdata state as props to weatherCard to display on ui */}
      <WeatherCard weatherdata={weatherdata} />
    </div>
  );
}
