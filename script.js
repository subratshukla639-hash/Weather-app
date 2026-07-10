const CityInput = document.getElementById('CityInput');
const Searchbutton = document.getElementById('Searchbutton');
const weatherInfo = document.getElementById('weatherInfo');
const temp = document.getElementById("temp")  
const temp1 = document.getElementById("temp1")
const condition = document.getElementById("condition")
const humidity = document.getElementById("humidity")
const uv = document.getElementById("uv")
const wind = document.getElementById("wind")
const city = document.getElementById("city")
const wind1= document.getElementById("wind1")
const visbility = document.getElementById("visbility")
const pressure = document.getElementById("pressure")
const pressure1 = document.getElementById("pressure1")
const index = document.getElementById("index")
           
Searchbutton.addEventListener("click", async () => {
    const cityName = CityInput.value;
     console.log(cityName);
     const citiyName = CityInput.value;
     const URL = `https://api.weatherapi.com/v1/current.json?key=4e7d5245aad643b8ace94546260606&q=${cityName}`;
     console.log(citiyName);
     console.log(URL);
     try{
     const response = await fetch(`https://api.weatherapi.com/v1/current.json?key=4e7d5245aad643b8ace94546260606&q=${cityName}`);
     const data = await response.json();
     console.log(data);
    console.log(data.current.temp_c);
     console.log(data.location.name);
     console.log(data.location.region);

     

   temp.innerHTML= `${data.current.temp_c}C;`;
   temp1.innerHTML = `Temp in farehd : ${data.current.temp_f}f;`;
   condition.innerHTML = `Condition : ${data.current.condition.text}`
   humidity.innerHTML = `Humidity : ${data.current.humidity}%`
   city.innerHTML = `City : ${data.location.name}`
   uv.innerHTML = `UV-index : ${data.current.uv}`
   wind.innerHTML = `Wind-direction : ${data.current.wind_dir}`
   wind1.innerHTML = `Wind-speed in kph : ${data.current.wind_kph}`
   visbility.innerHTML = `visibility : ${data.current.vis_km} km`
   pressure.innerHTML = `Pressure in IN: ${data.current.pressure_in}`
   pressure1.innerHTML = `Pressure in MB : ${data.current.pressure_mb}`

  }
     catch(error) {
   console.log(error);
}

    



});

     



 


    
    