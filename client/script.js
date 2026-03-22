async function getWeather() {

  const city = document.getElementById("city").value;
  const resultDiv = document.getElementById("result");

  resultDiv.innerHTML = "Loading...";

  const API_KEY = "7f525556cf453f723b47f1abac85d05f"; // 👈 put your key here

  try {

    const response = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
    );

    const data = await response.json();

    if (data.cod !== 200) {
      resultDiv.innerHTML = "City not found";
      return;
    }

    resultDiv.innerHTML = `
      <h3>${data.name}</h3>
      <p>Temperature: ${data.main.temp}°C</p>
      <p>Humidity: ${data.main.humidity}%</p>
      <p>Condition: ${data.weather[0].main}</p>
    `;

  } catch (error) {
    resultDiv.innerHTML = "Error fetching weather";
  }
}