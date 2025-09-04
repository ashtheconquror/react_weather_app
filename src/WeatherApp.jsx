import SearchBox from "./SearchBox";
import InfoBox from "./infoBox";
import { useState } from "react";

export default function WeatherApp() {
  const [weatherInfo, setWeatherInfo] = useState({
    city: "Delhi",
    feelsLike: 24.43,
    temp: 25.45,
    tempMin: 25.33,
    tempMax: 25.55,
    humidity: 46,
    weather: "haze",
  });

  let updateinfo = (newinfo) => {
    setWeatherInfo(newinfo);
  };
  return (
    <div style={{ textAlign: "center" }}>
      <h2>WeatherApp by an Individual</h2>
      <SearchBox updateinfo={updateinfo} />
      <InfoBox info={weatherInfo} />
    </div>
  );
}
