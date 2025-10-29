import React from "react";
export default function WeatherCard({ weather }) {
  return (
    <div style={{ padding:16, border:"1px solid #ddd", borderRadius:8 }}>
      <h3>{weather.city}</h3>
      <p>Temp: {weather.temp_c} °C</p>
      <p>Condition: {weather.description}</p>
      <p>Wind: {weather.wind_m_s} m/s</p>
    </div>
  );
}
