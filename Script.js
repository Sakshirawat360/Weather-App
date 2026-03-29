const cities = [
 {name: "jabalpur", temperature: "30", Weather: "Sunny"},
  {name: "Indore", temperature: "25", Weather: "Sunny"},
   {name: "Bhopal", temperature: "20", Weather: "Cold"}
]

const result = document.getElementById("App")

const card = document.createElement("div")
const cityname = document.createElement("h2")
const temperature = document.createElement("p")
const weather = document.createElement("p")
const Button = document.createElement("button")
Button.innerText = "Change City"
card.classList.add("card")
Button.classList.add("btn")

card.appendChild(cityname)
card.appendChild(temperature)
card.appendChild(weather)
card.appendChild(Button)
result.appendChild(card)

let index = 0

function showcity(){  // ye function card mai city data set krega 
cityname.innerText = cities[index].name;
temperature.innerText = `Temperature: ${cities[index].temperature}`;
weather.innerText = `weather: ${cities[index].Weather}`
}
showcity()

Button.addEventListener("click", function(){
   index++;

   if(index>=cities.length){
      index =0;
   }
   showcity()
})