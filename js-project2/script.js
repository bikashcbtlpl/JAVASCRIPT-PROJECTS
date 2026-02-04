// Store API_KEY in .env file
const API_KEY = "YOUR_API_KEY_HERE";

let button = document.getElementById("getWeather");
let result = document.getElementById("weatherResult");

button.addEventListener("click", () => {
  let city = document.getElementById("cityInput").value;

  if (city === "") {
    result.textContent = "Please enter a city name";
    return;
  }

  getWeather(city);

  cityInput.value = "";
});

// Async function
async function getWeather(city) {
  try {
    result.textContent = "Loading... ⏳";

    let response = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
    );

    if (!response.ok) {
      throw new Error("City not found");
    }

    let data = await response.json();

    result.innerHTML = `
      <h3>${data.name}</h3>
      <p>🌡️ Temperature: ${data.main.temp} °C</p>
      <p>☁️ Weather: ${data.weather[0].description}</p>
    `;
  } catch (error) {
    result.textContent = error.message;
  }
}
