const METEO_COORD_URL = "https://geocoding-api.open-meteo.com/v1/search?name=_METEO_CITY_&count=10&language=en&format=json";
const METEO_WEATHER_URL = "https://api.open-meteo.com/v1/forecast?latitude=_METEO_LAT_&longitude=_METEO_LON_&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code"

document.addEventListener("DOMContentLoaded", () => {
  // TODO: Combine 2 APIs
  //       Get result from one API and use it as input to another
  //       For example, get coordinates from METEO and use it to get monthly temperatures
  //       Or, get keywords from NYT stories and find images in SI collection

  // Listen for button clicks to start process
  document.querySelector("#run-api").addEventListener("click", async () => {
    const input = document.querySelector("#api-input").value;

    // TODO: fetch from first API
    //       replace _METEO_CITY_ with content of text input
    //       then fetch and decode json
    const coordRes = await fetch(METEO_COORD_URL.replace("_METEO_CITY_", input));
    const coordData = await coordRes.json();

    // TODO: get info about first result
    const cityData = coordData.results[0];
    console.log(cityData);
    
    // create query by lat/lon
    // replace _METEO_LAT_/_METEO_LON_ with values from the cityData results above
    const weatherUrl = METEO_WEATHER_URL.replace("_METEO_LAT_", cityData.latitude).replace("_METEO_LON_", cityData.longitude);

    // TODO: fetch from second API
    const weatherRes = await fetch(weatherUrl);
    const weatherData = await weatherRes.json();
    console.log(weatherData);

    // TODO: update output element
    const resText = `
    ${cityData.name}, ${cityData.country}<br>
    ${weatherData.current.time} - ${WM0[weatherData.current.weather_code]}<br>
    Temperature: ${weatherData.current.temperature_2m}°C (feels like ${weatherData.current.apparent_temperature}°C)<br>
    Humidity: ${weatherData.current.relative_humidity_2m}%`;

    document.querySelector("#api-result").innerHTML = resText;
  });
});
