const express = require("express");
const app = express();

app.get("/weather", (req, res) => {
  const city = req.query.city;
  // TODO - Make a request to the openweathermap.org API
  // TODO - Return the weather data
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

app.get("/weather", (req, res) => {
  const city = req.query.city;
  // Make a request to the openweathermap.org API
  // Return the weather data
  res.json({ msg: `Hello World. ${city} weather data will be returned.` });
});