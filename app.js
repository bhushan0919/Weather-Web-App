const apikey = "ac51f97436745999eb56c5a47ceddeac";
const apiUrl = "https://api.openweathermap.org/data/2.5/weather?units=metric&q=";

const searchBox = document.querySelector(".search input");
const searchBtn = document.querySelector(".search button");
const weatherIcon = document.querySelector(".weather-icon");

const errorBox = document.querySelector(".error");
const weatherBox = document.querySelector(".weather");

// Weather icons mapping
const weatherIcons = {
  Clouds: "images/clouds.png",
  Clear: "images/clear.png",
  Rain: "images/rain.png",
  Drizzle: "images/drizzle.png",
  Mist: "images/mist.png",
};

async function checkWeather(city) {
  try {
    const response = await fetch(`${apiUrl}${city}&appid=${apikey}`);

    if (!response.ok) {
      showError();
      return;
    }

    const data = await response.json();

    document.querySelector(".city").textContent = data.name;
    document.querySelector(".temp").textContent = `${Math.round(data.main.temp)}°C`;
    document.querySelector(".humidity").textContent = `${data.main.humidity}%`;
    document.querySelector(".wind").textContent = `${data.wind.speed} km/h`;

    // Set weather icon
    weatherIcon.src = weatherIcons[data.weather[0].main] || "images/clear.png";

    // Show weather, hide error
    weatherBox.hidden = false;
    errorBox.hidden = true;
  } catch (error) {
    console.error("Error fetching weather:", error);
    showError();
  }
}

function showError() {
  weatherBox.hidden = true;
  errorBox.hidden = false;
}

// Search button click
searchBtn.addEventListener("click", () => {
  if (searchBox.value.trim()) {
    checkWeather(searchBox.value.trim());
  }
});

// Support pressing Enter key
searchBox.addEventListener("keypress", (e) => {
  if (e.key === "Enter" && searchBox.value.trim()) {
    checkWeather(searchBox.value.trim());
  }
});
