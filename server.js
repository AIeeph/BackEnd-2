import express from "express";
import axios from "axios";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.static("public"));

app.get("/api/weather", async (req, res) => {
  try {
    const city = req.query.city;
    if (!city) {
      return res.status(400).json({ error: "City is required" });
    }

    // Weather API
    const weatherUrl = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${process.env.WEATHER_API_KEY}&units=metric`;

    const weatherResponse = await axios.get(weatherUrl);
    const w = weatherResponse.data;

 let countryData = {};

try {
  const countryResponse = await axios.get(
    `https://restcountries.com/v3.1/alpha/${w.sys.country}`
  );
  countryData = countryResponse.data[0];
} catch (e) {
  countryData = {
    name: { common: "Unknown" },
    capital: ["Unknown"],
    population: "Unknown"
  };
}


const result = {
  temperature: w.main.temp,
  feels_like: w.main.feels_like,
  description: w.weather[0].description,
  coordinates: w.coord,
  wind_speed: w.wind.speed,
  country_code: w.sys.country,
  rain_last_3h: w.rain ? w.rain["3h"] : 0,
  country_name: countryData.name.common,
  capital: countryData.capital[0],
  population: countryData.population
};


    res.json(result);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch data" });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
