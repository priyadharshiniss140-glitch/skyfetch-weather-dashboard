const apiKey = "112875cff1149e7e4e3e17d1dc417697";
const city = "London";
const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

axios.get(url)
  .then(function(response) {
    const data = response.data;

    document.getElementById("city-name").textContent = data.name;
    document.getElementById("temperature").textContent = `${data.main.temp}°C`;
    document.getElementById("description").textContent = data.weather[0].description;

    const iconCode = data.weather[0].icon;
    document.getElementById("weather-icon").src = `https://openweathermap.org/img/wn/${iconCode}@2x.png`;
  })
  .catch(function(error) {
    console.error("Error fetching weather data:", error);
    document.getElementById("city-name").textContent = "Failed to load weather.";
  });