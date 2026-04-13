import getResultsInfo from "./resultInfo.js";

function getWeeklyForecast(data, showError) {
  const date = new Date().toISOString().split("T")[0];
  const filteredWeeklyData = data?.list?.filter(item => {
    return !item.dt_txt.startsWith(date);
  });

  const weeklyForecast = document.querySelector("#weekly-forecast");
  getResultsInfo(
    weeklyForecast,
    "Weekly Forecast",
    showError,
    filteredWeeklyData,
  );
}

export default getWeeklyForecast;
