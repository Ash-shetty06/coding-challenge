const weblock= document.querySelectorAll(".week");
async function getWeatherByPlace(place) {
  try {
    const geoUrl = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(place)}`;
    const geoRes = await fetch(geoUrl);
    const geoData = await geoRes.json();

    const { latitude, longitude, name, country } = geoData.results[0];

    const weatherUrl = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,apparent_temperature,wind_speed_10m,relative_humidity_2m,precipitation&daily=temperature_2m_max,temperature_2m_min&timezone=auto`;

    const weatherRes = await fetch(weatherUrl);
    const weatherData = await weatherRes.json();
    console.log(weatherData);

    


    document.getElementById('loc').textContent = `${name}, ${country}`;
    document.getElementById('temp').textContent = `${weatherData.current.temperature_2m} °C`;
    document.getElementById('time').textContent = `${weatherData.current.time}`;
    document.getElementById('tempapp').textContent = `${weatherData.current.apparent_temperature} ℃`
    document.getElementById('humi').textContent=`${weatherData.current.relative_humidity_2m}%`
    document.getElementById('ws').textContent=`${weatherData.current.wind_speed_10m}km/h`
    document.getElementById('prec').textContent=`${weatherData.current.precipitation}mm`



  console.log(weatherData.daily.time);
  weblock.forEach((block, index) => {
      const date = new Date(weatherData.daily.time[index]);
      const options = { weekday: 'short' };
      
      block.querySelector(".day").textContent = date.toLocaleDateString('en-US', options);

     
    });




  } catch (err) {
    console.error("Error fetching data:", err);
  }
}

document.getElementById('btn').addEventListener('click', function() {
    let input = document.getElementById('sea').value;
    getWeatherByPlace(input);
})
    

