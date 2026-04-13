function getTodaysWeather(
  data,
  region,
  dayName,
  todayDate,
  filteredData,
  resultContainer,
) {
  // check if city header already exists,
  const existingCityHeader = document.querySelector("#cityHeader");
  if (existingCityHeader) {
    existingCityHeader.remove();
  }

  const cityHeader = document.createElement("div");
  cityHeader.setAttribute("id", "cityHeader");
  cityHeader.innerHTML = `
      <div id="left-header">
        <button id="cityTitle">🌐 ${data.city.name}, ${region.of(data.city.country)}</button>
        <h2 id="dayName">${dayName}</h2>
        <p id="todayDate">${todayDate}</p>
        <img src="https://openweathermap.org/img/wn/${filteredData[0].weather[0].icon}@2x.png" alt="${filteredData[0].weather[0].description}">
      </div>
      <div id="right-header">
        <h3>${filteredData[0].main.temp}°C</h3>
        <p id="weatherDescription">${filteredData[0].weather[0].description}</p>
        <h3 id="humidity">Humidity</h3>
        <p id="humidityValue">${filteredData[0].main.humidity}%</p>
        <h3 id="atmosphericPressure">Wind Speed</h3>
        <p id="pressureValue">${filteredData[0].wind.speed} km/h</p>
        <h3 id="tempRange">Max/Min Temp</h3>
        <p id="tempRangeValue">${filteredData[0].main.temp_max}°C / ${filteredData[0].main.temp_min}°C</p>
      </div>
    `;
  resultContainer.prepend(cityHeader);
}

export default getTodaysWeather;
