import React, { useEffect, useState } from "react";
import axios from "axios";

function App() {
  const [weather, setWeather] = useState(null);
  const [time, setTime] = useState(new Date());

  const fetchData = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/weather");
      setWeather(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  // Fetch weather data
  useEffect(() => {
    fetchData();
    const interval = setInterval(fetchData, 5000);
    return () => clearInterval(interval);
  }, []);

  // Live clock
  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div
      style={{
        minHeight: "90vh",
        backgroundColor: "#f5f7fb",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        fontFamily: "Arial",
        border: "15px solid #034DA1",
        boxSizing: "border-box",
        position: "relative",
      }}
    >
      {/* TOP RIGHT CLOCK */}
      <div
        style={{
          position: "absolute",
          top: "10px",
          right: "20px",
          backgroundColor: "#034DA1",
          color: "#FDB913",
          padding: "6px 12px",
          borderRadius: "8px",
          fontWeight: "bold",
          fontSize: "14px",
          boxShadow: "0 2px 8px rgba(0,0,0,0.2)",
        }}
      >
        🕒 {time.toLocaleTimeString()}
      </div>

      {/* CENTER CARD */}
      <div
        style={{
          width: "420px",
          backgroundColor: "#034DA1",
          padding: "20px",
          borderRadius: "15px",
          boxShadow: "0 4px 15px rgba(0,0,0,0.2)",
          textAlign: "center",
          color: "white",
        }}
      >
        {/* Logo */}
        <img
          src="https://www.dialeducation.com/assets/images/college/logo_1553002677.png"
          alt="SRM Logo"
          style={{ width: "100px", marginBottom: "5px" }}
        />

        {/* Title */}
        <h1 style={{ fontSize: "30px", marginBottom: "10px" }}>
          SRM Institute of Science and Technology
        </h1>

        <h2 style={{ color: "#FDB913", marginBottom: "20px" }}>
          IoT Weather Monitoring Station
        </h2>

        {/* Weather Data */}
        {weather ? (
          <div>
            {/* Temperature */}
            <div
              style={{
                backgroundColor: "rgba(255,255,255,0.15)",
                padding: "10px",
                borderRadius: "10px",
                marginBottom: "20px",
                backdropFilter: "blur(4px)",
              }}
            >
              <h2>🌡 Temperature</h2>
              <h1>{weather.temperature} °C</h1>
            </div>

            {/* Humidity */}
            <div
              style={{
                backgroundColor: "rgba(255,255,255,0.15)",
                padding: "10px",
                borderRadius: "10px",
                backdropFilter: "blur(4px)",
              }}
            >
              <h2>💧 Humidity</h2>
              <h1>{weather.humidity} %</h1>
            </div>
          </div>
        ) : (
          <h3>Loading Weather Data...</h3>
        )}
      </div>

      {/* FOOTER */}
      <div
        style={{
          position: "absolute",
          bottom: "6px",
          left: "50%",
          transform: "translateX(-50%)",
          color: "#FDB913",
          fontWeight: "bold",
          fontSize: "12px",
        }}
      >
        © <b>Department of Computing Technologies</b>
      </div>
    </div>
  );
}

export default App;