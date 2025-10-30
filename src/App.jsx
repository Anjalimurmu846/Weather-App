import React, { useEffect, useState } from "react";
import axios from "axios";
import Weather from "./component/Weather";

const App = () => {
  const [city, setCity] = useState("delhi");
  const [data, setData] = useState({});
  
  const api_key = "a9763bb3afc1e8abe931641881252830";

  useEffect(() => {
    console.log("useEffect running...");
    const fetchWeather = async (city) => {
      try {
        const res = await axios.get(
          `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${api_key}`
        );
      
        setData(res.data);
      } catch (error) {
        console.error("Error fetching weather:", error);
      }
    };
    fetchWeather(city);
  }, [city]);


  const handleKeyPress = (event) => {
    if (event.key === "Enter") {
      fetchWeather(city);
    }
  };

  return (
    <div className="app">
      <Weather city={city} setCity={setCity}  data={data} onKeyPress={handleKeyPress} />
    </div>
  );
};

export default App;
