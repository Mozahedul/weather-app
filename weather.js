import queryWeather from "./queryWeather.js";
import getResultsInfo from "./resultInfo.js";
import getSunInfo from "./sunInfo.js";
import getTodaysWeather from "./todayWeather.js";
import getWeeklyForecast from "./weaklyForecast.js";

const API_KEY = "e1d410e44dd8a51d9679c86093344f59";

// Load weather for a user's city on page load
async function queryWeatherByCoordinates(lat, lon) {
  try {
    showLoading();
    const response = await fetch(
      `https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`,
    );

    if (!response.ok) {
      throw new Error("Unable to fetch weather data for your location");
    }
    const data = await response.json();
    displayWeather(data);
  } catch (error) {
    showError(error.message);
  } finally {
    hideLoading();
  }
}

function getLocation() {
  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(
      function (position) {
        const lat = position.coords.latitude;
        const lon = position.coords.longitude;
        queryWeatherByCoordinates(lat, lon);
      },
      function (error) {
        console.error("Error getting location:", error.message);
        // Fallback to a default city if location access is denied
        queryWeather(
          "New York",
          API_KEY,
          showLoading,
          hideLoading,
          displayWeather,
          showError,
        );
      },
    );
  }
}

window.addEventListener("load", getLocation);

const searchBtn = document.querySelector("#searchBtn");

const searchHandler = function () {
  const city = document.querySelector("#cityInput").value;
  if (city) {
    queryWeather(
      city,
      API_KEY,
      showLoading,
      hideLoading,
      displayWeather,
      showError,
    );
  }
};

// Click event listener for the search button
searchBtn.addEventListener("click", searchHandler);

// enter key event listener for the search button
document
  .querySelector("#cityInput")
  .addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
      searchHandler();
    }
  });

function showLoading() {
  document.querySelector("#loading").innerHTML = "Loading...";
}

function hideLoading() {
  document.querySelector("#loading").innerHTML = "";
}

function displayWeather(data) {
  const dateToday = new Date().toISOString().split("T")[0];
  const filteredData = data?.list?.filter(item => {
    return item.dt_txt.startsWith(dateToday);
  });

  const result = document.querySelector("#result");
  const resultContainer = document.querySelector("#result-container");
  const existingCityTitle = document.querySelector("#cityTitle");
  if (existingCityTitle) {
    existingCityTitle.remove();
  }

  const region = new Intl.DisplayNames(["end"], { type: "region" });
  const date = new Date();
  const dayName = date.toLocaleDateString("en-US", { weekday: "long" });
  const todayDate = date.toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });

  // LEFT SECTION OF THE HEADER
  getTodaysWeather(
    data,
    region,
    dayName,
    todayDate,
    filteredData,
    resultContainer,
  );

  // RIGHT SECTION
  getResultsInfo(result, "Today's Forecast", showError, filteredData);

  // sunrise and sunset section
  getSunInfo(data.city.sunrise, data.city.sunset, data.city.population);

  // weekly forecast section
  getWeeklyForecast(data, showError);
}

function showError(message) {
  const result = document.querySelector("#result");
  result.style.display = "grid";
  result.innerHTML = `<p style="color: red;">Error: ${message}</p>`;
}

export default displayWeather;
