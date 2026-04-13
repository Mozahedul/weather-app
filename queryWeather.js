const queryWeather = async (
  city,
  API_KEY,
  showLoading,
  hideLoading,
  displayWeather,
  showError,
) => {
  try {
    showLoading();
    const response = await fetch(
      `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${API_KEY}&units=metric`,
    );

    if (!response.ok) {
      throw new Error("City not found");
    }

    const data = await response.json();
    displayWeather(data);
  } catch (error) {
    showError(error.message);
  } finally {
    hideLoading();
  }
};

export default queryWeather;
