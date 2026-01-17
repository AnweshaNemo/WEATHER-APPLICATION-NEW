
const apiKey = "eecfed3f59559a77f5382b3a5d4e40d5";


function getWeather() {
    const city = document.getElementById("city").value;
    const weatherBox = document.querySelector(".weather");

    if (city === "") {
        alert("Please enter a city name");
        return;
    }

    fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`)
        .then(res => res.json())
        .then(data => {

            document.getElementById("cityName").innerText = data.name;
            document.getElementById("temp").innerText = `🌡 ${data.main.temp} °C`;
            document.getElementById("desc").innerText = data.weather[0].description;
            document.getElementById("humidity").innerText = `💧 ${data.main.humidity}%`;
            document.getElementById("wind").innerText = `🌬 ${data.wind.speed} km/h`;

            const iconCode = data.weather[0].icon;
            document.getElementById("icon").src =
                `https://openweathermap.org/img/wn/${iconCode}@2x.png`;

            document.body.classList.remove(
                "sunny", "cloudy", "rainy", "snowy", "stormy"
            );

            const condition = data.weather[0].main;
            if (condition === "Clear") document.body.classList.add("sunny");
            else if (condition === "Clouds") document.body.classList.add("cloudy");
            else if (condition === "Rain" || condition === "Drizzle") document.body.classList.add("rainy");
            else if (condition === "Snow") document.body.classList.add("snowy");
            else if (condition === "Thunderstorm") document.body.classList.add("stormy");

            weatherBox.classList.remove("show");
            setTimeout(() => weatherBox.classList.add("show"), 100);
        })
        .catch(() => alert("City not found"));
}


function toggleDark() {
    document.body.classList.toggle("dark");
}


function countChar() {
    const text = document.getElementById("feedback").value.length;
    document.getElementById("charCount").innerText = text + " / 200";
}


document.getElementById("contactForm")?.addEventListener("submit", function (e) {
    e.preventDefault(); 

    const successMsg = document.getElementById("successMsg");
    successMsg.innerText = "✅ Send the message successfully";
    successMsg.style.color = "green";

    e.target.reset();
    document.getElementById("charCount").innerText = "0 / 200";
});
