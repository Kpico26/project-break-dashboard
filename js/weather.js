const WEATHER_API_KEY = "aa249c11cf09464ebfc195344261012";
const DEFAULT_CITY = "Madrid";

function renderCurrentWeather(container, data) {
  const { location, current } = data;
  const iconUrl = `https:${current.condition.icon}`;
  container.innerHTML = `
        <h2>${location.name} / ${location.country}</h2>
        <p>${current.condition.text} °C</p>
        <div class="current-data">
          <div class="current-grade">
            <img class="weather-icon" src="${iconUrl}" alt="${current.condition.text}">
            <div>${current.temp_c} °C</div>
          </div>
          <ul>
            <li>Precipitaciones: ${current.precip_mm} mm</li>
            <li>Humedad: ${current.humidity}%</li>
            <li>Viento: ${current.wind_kph} km/h</li>  
          </ul>
        </div>
    `;
}

function renderHourlyForecast(container, data) {
  const hours = data.forecast.forecastday[0].hour;
  container.innerHTML = "";
  hours.forEach((hour) => {
    const timeOnly = hour.time.split(" ")[1];
    const iconUrl = `https:${hour.condition.icon}`;
    const item = document.createElement("li");
    item.className = "forecast-grades";
    item.innerHTML = `
            <span>${timeOnly}</span>
            <img class="weather-icon" src="${iconUrl}" alt="${hour.condition.text}">
            <p>${hour.temp_c} °C</p>
        `;
    container.appendChild(item);
  });
}

async function initWeather(city = DEFAULT_CITY) {
  const currentWeatherContainer = document.getElementById("current-weather");
  const forecastContainer = document.getElementById("forecast-weather");
  if (!currentWeatherContainer || !forecastContainer) {
    console.warn("[weather] Initialization skipped: weather containers not found.");
    return;
  }
  const url = `https://api.weatherapi.com/v1/forecast.json?key=${WEATHER_API_KEY}&q=${encodeURIComponent(city)}&days=1&aqi=no&lang=es`;

  try {
    console.log(`[weather] Requesting forecast for ${city}.`);
    const response = await fetch(url);
    console.log("[weather] API response:", {
      status: response.status,
      contentType: response.headers.get("content-type"),
    });
    if (!response.ok) {
      throw new Error(`Error fetching weather data: ${response.statusText}`);
    }
    const weatherData = await response.json();
    renderCurrentWeather(currentWeatherContainer, weatherData);
    renderHourlyForecast(forecastContainer, weatherData);
    console.log(
      `[weather] Weather rendered for ${weatherData.location.name}; ${weatherData.forecast.forecastday[0].hour.length} hourly entries.`,
    );
  } catch (error) {
    console.error("Error fetching weather data:", error);
    currentWeatherContainer.innerHTML =
      "<p>Error al obtener los datos del clima.</p>";
    forecastContainer.innerHTML =
      "<p>Error al obtener los datos del clima.</p>";
  }
}

initWeather();
