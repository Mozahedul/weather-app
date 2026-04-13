import hourMinuteFormatter from "./hourMinFormatter.js";

function getSunInfo(sunrise, sunset, population) {
  // check if sunrise/sunset section already exists, remove if exists
  const existingSunriseSunset = document.querySelector("#sunriseSunset");
  if (existingSunriseSunset) {
    existingSunriseSunset.remove();
  }
  const sunriseSunset = document.createElement("div");
  sunriseSunset.setAttribute("id", "sunriseSunset");
  sunriseSunset.innerHTML = `
  <section id="sunLayout">
    <div id="sun">     
      <img src="https://cdn-icons-png.flaticon.com/512/869/869869.png" alt="sunrise" width="40">     
      <div class="sun-info">
        <p>Sunrise</p>
        <h4>${hourMinuteFormatter(sunrise)}</h4>
      </div>
    </div>
    <div id="sun">     
      <img src="https://img.icons8.com/color/512/sunset.png" alt="sunset" width="40">     
      <div class="sun-info">
        <p>Sunset</p>
        <h4>${hourMinuteFormatter(sunset)}</h4>
      </div>
    </div>
    <div id="sun">     
      <img src="https://img.icons8.com/color/512/conference-call.png" alt="sunset" width="40">     
      <div class="sun-info">
        <p>Population</p>
        <h4>${population}</h4>
      </div>
    </div>
  </section>
  `;
  result.after(sunriseSunset);
}

export default getSunInfo;
