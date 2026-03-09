const apiKey = "8b66929378f99fb04432e2daccc906c2";
const city = "London";

const apiUrl = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

axios.get(apiUrl)
.then(function(response){

    const data = response.data;

    const cityName = data.name;
    const temperature = data.main.temp;
    const description = data.weather[0].description;
    const icon = data.weather[0].icon;

    document.getElementById("city").innerText = cityName;
    document.getElementById("temp").innerText = `Temperature: ${temperature} °C`;
    document.getElementById("desc").innerText = description;

    document.getElementById("icon").src =
    `https://openweathermap.org/img/wn/${icon}@2x.png`;

})
.catch(function(error){
    console.log("Error fetching weather:", error);
});