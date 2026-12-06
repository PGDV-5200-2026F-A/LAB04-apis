const METEO_COORD_URL = "https://geocoding-api.open-meteo.com/v1/search?name=_METEO_CITY_&count=10&language=en&format=json";
const METEO_WEATHER_URL = "https://archive-api.open-meteo.com/v1/archive?latitude=_METEO_LAT_&longitude=_METEO_LON_&start_date=2026-08-01&end_date=2026-08-28&hourly=temperature_2m";

const NYT_URL = `https://api.nytimes.com/svc/search/v2/articlesearch.json?q=_NYT_QUERY_&api-key=${NYT_KEY}`;
const SI_URL = `https://api.si.edu/openaccess/api/v1.0/search?q=_SI_QUERY_ AND online_media&api_key=${SI_KEY}`;
const GEMINI_URL = "https://generativelanguage.googleapis.com/v1beta/interactions";

document.addEventListener("DOMContentLoaded", () => {

  // Coordinates
  // Add a click listener to the find-coords button element
  document.querySelector("#find-coords").addEventListener("click", async () => {
    // get input value from the text input element
    const cityName = document.querySelector("#city-name").value;

    // replace _METEO_CITY_ with city name in the url
    const urlWithCity = METEO_COORD_URL.replace("_METEO_CITY_", cityName);

    // fetch, json
    const res = await fetch(urlWithCity);
    const resJson = await res.json();
    console.log(resJson);

    // populate html elements with lat/lon values
    const city0 = resJson.results[0];
    document.querySelector("#lat-result").innerHTML = city0.latitude;
    document.querySelector("#lon-result").innerHTML = city0.longitude;
  });

  // NYT
  document.querySelector("#find-news").addEventListener("click", async () => {
    const input = document.querySelector("#nyt-query").value;
    const res = await fetch(NYT_URL.replace("_NYT_QUERY_", input));
    const resJson = await res.json();
    console.log(resJson);
  });

  // SI
  document.querySelector("#find-objects").addEventListener("click", async () => {
    const input = document.querySelector("#si-query").value;
    const res = await fetch(SI_URL.replace("_SI_QUERY_", input));
    const resJson = await res.json();
    console.log(resJson);
  });

  // LLM
  // buildPrompt("why is the sky blue?").then(p => fetch(GEMINI_URL, p)).then(res => res.json()).then(d => console.log(d));
  // buildPrompt("what is this?", "./imgs/gude.webp").then(p => fetch(GEMINI_URL, p)).then(res => res.json()).then(d => { console.log(d); console.log(d.steps.filter(o => o.type == "model_output")[0].content[0].text) });
  // data.steps.filter(o => o.type == "model_output")[0].content[0].text
});
