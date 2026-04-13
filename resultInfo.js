import dateFormatter from "./dateFormatter.js";

function getResultsInfo(result, today, showError, filteredData = []) {
  // check if active class already exists, remove if exists
  console.log("result => ", result);

  if (result || showError()) {
    result.innerHTML = "";
  }
  const highlight = document.createElement("h3");
  highlight.textContent = `${today}`;
  highlight.classList.add("highlight");
  result.appendChild(highlight);

  // weather result list
  filteredData.forEach(item => {
    const forecast = document.createElement("div");
    forecast.classList.add("forecast");
    forecast.innerHTML = `
    <h4>${item.main.temp}°C</h4>
    <p>${dateFormatter(item.dt)}</p>
      <p><strong>Condition:</strong> ${item.weather[0].description}</p>
    `;
    result.appendChild(forecast);
  });

  result.classList.add("active");
}

export default getResultsInfo;
