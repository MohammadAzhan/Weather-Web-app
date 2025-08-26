const API_KEY = "c3107d8e92b113d345b0472d96897b45";
const url =
  "https://api.openweathermap.org/data/3.0/onecall?lat={lat}&lon={lon}&exclude={part}&appid={API key}";

const searchBtn = document.getElementById("search-btn");
const cityInput = document.getElementById("city-input");
const weatherInfo = document.querySelector(".weather-info");
const errorMsg = document.getElementById("error-msg");

// Elements for weather data
const cityName = document.getElementById("city-name");
const temperature = document.getElementById("temperature");
const condition = document.getElementById("condition");
const humidity = document.getElementById("humidity");
const wind = document.getElementById("wind");
const weatherIcon = document.getElementById("weather-icon.webp");

async function getWeather(city) {
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`;

  try {
    const response = await fetch(url);

    if (!response.ok) {
      weatherInfo.classList.add("hidden");
      errorMsg.classList.remove("hidden");
      return;
    }

    const data = await response.json();
    console.log(data);

    // Update UI
    cityName.textContent = `${data.name}, ${data.sys.country}`;
    temperature.textContent = `🌡 ${data.main.temp}°C`;
    condition.textContent = `☁️ ${data.weather[0].description}`;
    humidity.textContent = `💧 Humidity: ${data.main.humidity}%`;
    wind.textContent = `💨 Wind: ${data.wind.speed} km/h`;
    weatherIcon.src = `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;

    // Show weather info
    weatherInfo.classList.remove("hidden");
    errorMsg.classList.add("hidden");
  } catch (error) {
    console.error(error);
    weatherInfo.classList.add("hidden");
    errorMsg.classList.remove("hidden");
  }
}

searchBtn.addEventListener("click", () => {
  const city = cityInput.value.trim();
  if (city) {
    getWeather(city);
  }
});

cityInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") {
    searchBtn.click();
  }
});
