// let url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apikey}`;

//useing then 


// function getWeather(city){
//      let apikey = `e293cc39aec6d769b3cc618986643f29`;
//      fetch(
//           `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apikey}`
//      ).then(
//           (raw)=>raw.json()
//      ).then(
//           (res)=>{console.log(res);}
//      );
// }

// getWeather("Pune");

// using async await
async function getWeather(city){
     try{
          let apikey = `e293cc39aec6d769b3cc618986643f29`;
     let raw = await fetch(
          `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apikey}`
     );


     if(!raw.ok){
          throw new Error(`City ${city} not found`);
     }


     let res = await raw.json();
     const tempInCelsius = res.main.temp - 273.15;
     

     if(tempInCelsius> 30){
          console.warn("too hot out there..."); 
     }else if(tempInCelsius < 0){
          console.warn("too cold out there...");
     }else{
          console.log("weather is moderate");
     }



     } catch(err){
          console.log(err.message);
          
     }

}

getWeather("leh");
