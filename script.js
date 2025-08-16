function getWeather() {
  const city = document.getElementById("cityInput").value;
  const apiKey = "b3943fd9269e87b687cdbacf127f23ee"; // Replace with API key
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

  fetch(url)
    .then(response => {
      if (!response.ok) {
        throw new Error("City not found");
      }
      return response.json();
    })
    .then(data => {
      let iconURL = `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;
      
      document.getElementById("weatherResult").innerHTML =
        `<img src="${iconURL}" alt="weather icon">
         <strong>${data.name}, ${data.sys.country}</strong><br>
         <span>${data.weather.main} - ${data.weather.description}</span><br>
         <span>🌡️ ${data.main.temp} °C</span><br>
         <span>💧 Humidity: ${data.main.humidity}%</span><br>
         <span>🌬️ Wind: ${data.wind.speed} m/s</span>`;
    })
    .catch(error => {
      document.getElementById("weatherResult").innerHTML = `<span style="color:red;">${error.message}</span>`;
    });
}
