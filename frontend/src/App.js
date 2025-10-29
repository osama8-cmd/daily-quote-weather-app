import React, { useState } from "react";
import axios from "axios";
import QuoteCard from "./components/QuoteCard";
import WeatherCard from "./components/WeatherCard";

function App() {
  const [city, setCity] = useState("Karachi");
  const [quote, setQuote] = useState(null);
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);

  const fetchAll = async () => {
    setLoading(true);
    try {
      const [qRes, wRes] = await Promise.all([
        axios.get("/api/quote"),
        axios.get("/api/weather", { params: { city } })
      ]);
      setQuote(qRes.data);
      setWeather(wRes.data);
    } catch (e) {
      alert("Error fetching data: " + (e.response?.data?.error || e.message));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: 800, margin: "40px auto", padding: 20 }}>
      <h1>Daily Quote & Weather</h1>
      <div style={{ marginBottom: 12 }}>
        <input value={city} onChange={(e) => setCity(e.target.value)} />
        <button onClick={fetchAll} disabled={loading} style={{ marginLeft: 8 }}>
          {loading ? "Loading…" : "Get"}
        </button>
      </div>
      {quote && <QuoteCard quote={quote} />}
      {weather && <WeatherCard weather={weather} />}
    </div>
  );
}

export default App;
