const express = require("express");
const app = express();

app.get("/weather", (req, res) => {
  const city = req.query.city;
  // TODO - Make a request to the openweathermap.org API
  // TODO - Return the weather data
});