
/* =====================================
   SK YCAST - WEATHER DASHBOARD
   Complete Updated JavaScript
===================================== */

// Your NEW OpenWeatherMap API Key
const API_KEY = "cb53b0b5561d09846c6e5af710e4dedb";


// HTML Elements
const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");

const cityName = document.getElementById("cityName");
const temperature = document.getElementById("temperature");
const weatherCondition = document.getElementById("weatherCondition");
const weatherIcon = document.getElementById("weatherIcon");

const humidity = document.getElementById("humidity");
const wind = document.getElementById("wind");
const feelsLike = document.getElementById("feelsLike");

const message = document.getElementById("message");
const forecast = document.getElementById("forecast");
const dateElement = document.getElementById("date");


// =====================================
// SEARCH BUTTON
// =====================================

searchBtn.addEventListener("click", function () {

    const city = cityInput.value.trim();

    if (city === "") {
        message.textContent = "Please enter a city name!";
        return;
    }

    getWeather(city);

});


// Search using Enter Key
cityInput.addEventListener("keypress", function (event) {

    if (event.key === "Enter") {
        searchBtn.click();
    }

});


// =====================================
// GET CURRENT WEATHER
// =====================================

async function getWeather(city) {

    message.textContent = "Loading weather...";
    searchBtn.disabled = true;

    try {

        const weatherURL =
            `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric`;

        const response = await fetch(weatherURL);

        if (!response.ok) {
            throw new Error("City not found or API request failed!");
        }

        const data = await response.json();

        displayWeather(data);

        // Get 5-Day Forecast
        await getForecast(data.coord.lat, data.coord.lon);

        message.textContent = "";

    } catch (error) {

        console.error("Weather Error:", error);
        message.textContent = error.message;

    } finally {

        searchBtn.disabled = false;

    }

}


// =====================================
// DISPLAY CURRENT WEATHER
// =====================================

function displayWeather(data) {

    cityName.textContent =
        `${data.name}, ${data.sys.country}`;

    temperature.textContent =
        `${Math.round(data.main.temp)}°C`;

    weatherCondition.textContent =
        data.weather[0].description;

    humidity.textContent =
        `${data.main.humidity}%`;

    // Convert wind speed from m/s to km/h
    const windSpeed = data.wind.speed * 3.6;

    wind.textContent =
        `${windSpeed.toFixed(1)} km/h`;

    feelsLike.textContent =
        `${Math.round(data.main.feels_like)}°C`;


    // Weather Icon
    const iconCode = data.weather[0].icon;

    weatherIcon.src =
        `https://openweathermap.org/img/wn/${iconCode}@2x.png`;

    weatherIcon.alt = data.weather[0].description;
    weatherIcon.style.display = "block";


    // Current Date
    dateElement.textContent =
        new Date(data.dt * 1000).toDateString();


    // START WEATHER ANIMATION
    setWeatherEffects(
        data.weather[0].main,
        windSpeed
    );


    // CHANGE BACKGROUND ACCORDING TO WEATHER
    setWeatherTheme(data);

}


// =====================================
// DYNAMIC WEATHER ANIMATION
// =====================================

function setWeatherEffects(condition, windSpeed) {

    const effects = document.getElementById("weatherEffects");

    if (!effects) return;

    // Remove previous effects
    effects.innerHTML = "";
    effects.className = "weather-effects";

    const weather = condition.toLowerCase();


    // RAIN ANIMATION
    if (
        weather.includes("rain") ||
        weather.includes("drizzle")
    ) {

        for (let i = 0; i < 50; i++) {

            const drop = document.createElement("span");

            drop.className = "raindrop";

            drop.style.left =
                Math.random() * 100 + "vw";

            drop.style.animationDuration =
                (0.5 + Math.random()) + "s";

            drop.style.animationDelay =
                Math.random() * 2 + "s";

            effects.appendChild(drop);

        }

    }


    // SNOW ANIMATION
    if (weather.includes("snow")) {

        for (let i = 0; i < 35; i++) {

            const snow = document.createElement("span");

            snow.className = "snowflake";
            snow.textContent = "❄";

            snow.style.left =
                Math.random() * 100 + "vw";

            snow.style.animationDuration =
                (4 + Math.random() * 6) + "s";

            snow.style.animationDelay =
                Math.random() * 5 + "s";

            effects.appendChild(snow);

        }

    }


    // SUNNY ANIMATION
    if (weather.includes("clear")) {

        effects.classList.add("sunny");

    }


    // CLOUD ANIMATION
    if (weather.includes("cloud")) {

        for (let i = 0; i < 5; i++) {

            const cloud = document.createElement("span");

            cloud.className = "cloud";

            cloud.style.top =
                (10 + Math.random() * 60) + "vh";

            cloud.style.animationDelay =
                (i * 3) + "s";

            effects.appendChild(cloud);

        }

    }


    // THUNDERSTORM ANIMATION
    if (weather.includes("thunderstorm")) {

        effects.classList.add("lightning");

    }


    // WIND ANIMATION
    if (windSpeed >= 18) {

        for (let i = 0; i < 15; i++) {

            const wind = document.createElement("span");

            wind.className = "wind-line";

            wind.style.top =
                Math.random() * 100 + "vh";

            wind.style.animationDuration =
                (2 + Math.random() * 3) + "s";

            wind.style.animationDelay =
                Math.random() * 3 + "s";

            effects.appendChild(wind);

        }

    }

}


// =====================================
// DYNAMIC WEATHER BACKGROUND
// =====================================

function setWeatherTheme(data) {

    const condition =
        data.weather[0].main.toLowerCase();

    // Get city sunrise and sunset time
    const currentTime = data.dt;
    const sunrise = data.sys.sunrise;
    const sunset = data.sys.sunset;

    // Check day or night
    const isNight =
        currentTime < sunrise ||
        currentTime >= sunset;


    // Remove old backgrounds
    document.body.classList.remove(
        "sunny-day",
        "cloudy-day",
        "rainy-day",
        "storm-day",
        "snowy-day",
        "night-mode"
    );


    // NIGHT MODE
    if (isNight) {

        document.body.classList.add("night-mode");

        return;

    }


    // DAYTIME WEATHER BACKGROUNDS

    if (condition === "clear") {

        document.body.classList.add("sunny-day");

    }

    else if (condition === "clouds") {

        document.body.classList.add("cloudy-day");

    }

    else if (
        condition === "rain" ||
        condition === "drizzle"
    ) {

        document.body.classList.add("rainy-day");

    }

    else if (condition === "thunderstorm") {

        document.body.classList.add("storm-day");

    }

    else if (condition === "snow") {

        document.body.classList.add("snowy-day");

    }

    else {

        document.body.classList.add("cloudy-day");

    }

}


// =====================================
// GET 5-DAY WEATHER FORECAST
// =====================================

async function getForecast(lat, lon) {

    const forecastURL =
        `https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`;

    const response = await fetch(forecastURL);

    if (!response.ok) {
        throw new Error("Unable to load weather forecast!");
    }

    const data = await response.json();

    displayForecast(data);

}


// =====================================
// DISPLAY 5-DAY FORECAST
// =====================================

function displayForecast(data) {

    forecast.innerHTML = "";

    const dailyForecast = {};


    data.list.forEach(item => {

        const date = item.dt_txt.split(" ")[0];

        if (!dailyForecast[date]) {

            dailyForecast[date] = item;

        }

    });


    const days =
        Object.values(dailyForecast).slice(0, 5);


    days.forEach(day => {

        const date = new Date(day.dt * 1000);

        const dayName = date.toLocaleDateString(
            "en-US",
            { weekday: "short" }
        );

        const icon = day.weather[0].icon;

        const card = document.createElement("div");

        card.className = "forecast-card";

        card.innerHTML = `
            <h3>${dayName}</h3>

            <img
                src="https://openweathermap.org/img/wn/${icon}@2x.png"
                alt="${day.weather[0].description}"
            >

            <p>${Math.round(day.main.temp)}°C</p>

            <p>${day.weather[0].main}</p>
        `;

        forecast.appendChild(card);

    });

}
