async function getWeather() {
  const city = document.getElementById("cityInput").value;
  const output = document.getElementById("output");

  output.textContent = "Loading...";

  const response = await fetch(`/api/weather?city=${city}`);
  const data = await response.json();

  output.textContent = JSON.stringify(data, null, 2);
}
