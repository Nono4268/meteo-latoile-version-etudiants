 let datetime =document.querySelector(".datetime") 
//je demande a ma machine la date du jour et de l'heure
let D = new Date()
let date = D.toLocaleDateString()
let heure = D.toLocaleTimeString()

datetime.innerHTML = ` <h2>${date}</h2>
<h3>${heure}</h3> `

let url ="https://api.open-meteo.com/v1/forecast?latitude=52.52&longitude=13.41&daily=weather_code,temperature_2m_max,temperature_2m_min&current=temperature_2m,weather_code"

//on va aller interroger l'api pour recuperer les donnees meteo
fetch(url)
.then(rep=>{return rep.json()})
 .then(data=>{
        console.log(data)   
afficheToday(data.current)
//change le background du body
weatherBg(data.current.weather_code)
afficherLaMeteoDesJoursSuivants(data.daily)
    })

    //role : affiche le temps qu'il fait aujourd'hui
    //Parametre : un objet , on va l'appeler current, les infos du temps qu'il fait actuellement
    //retour : rien
    function afficheToday(current){
//je recupere la div qui a la class css current  
let div =document.querySelector(".current") 

//je construit mon petit bout de template
let template = `<div class="picto-weather picto-${weatherAnalysis(current.weather_code)} "></div>

<p class="tmax">${current.temperature_2m}°C</p>`
//j'injecte mon template dans ma div
div.innerHTML = template
}


//role : transforme un code de temps en "mot"
//Parametre : le code numerique
// retour : le mot correspondant

function weatherAnalysis(code){
	
	if(code == 0){
		// clear sky
		return "sun"
	}else if(code >=1 && code < 45 ){
		// partialy cloudy
		return "suncloud"
	}else if(code >=45 && code < 61){
		// foggy & cloudy
		return "cloud"
	}else if((code >=61 && code < 71) ||(code >=80 && code < 85) ){
		// Rainy
		return "rain"
	}else if((code >=71 && code < 77) || (code>= 85 && code<95 )){
		// snow
		return "snow"
	}else if(code>95){
		// thunder
		return "thunder"
	}else{
		return "coucou"
	}
}




//role : donner la bonne classe css au body en fonction du temps qu'il fait actuellement
//parametre : code, le code du temps qu'il fait
//retour : rien

function weatherBg(code){
    //je reconstruit le nom de la classe css
    let classeCSS = `bg-weather-${weatherAnalysis(code)}`
    //bg-weath-
    //je la donne au body
    document.querySelector("body").classList.add(classeCSS)
}
function afficherLaMeteoDesJoursSuivants(daily){
    //Daily est  un objet avec des cles temperature_2m_max, tempetature_2n_min, weather_code, et time, il faut a chaque fois que je prenne la meme position dans les tableau pour afficher les petites cartes de demain, apres demain etc...
// je vais chercher la zone dans laquelle injecter les petites cartes
let div = document.querySelector(".carousel-daily-container")
// pour chaque element des tableaux :
for(let i=0; i<=6; i++){
//je reconstruit le bout de template
// je l'injecte dans la div
let template =`<div class="dayly-weather">
<h4>${daily.time[i]}</h4>
<div class="minipicto minipicto-${weatherAnalysis(daily.
weather_code[i])}"></div>
<h3 class="tmax">${daily.temperature_2m_max[i]}°C</h3>
<h3 class="tmin">${daily.temperature_2m_min[i]}°C</h3>
</div>`
// j'affiche chaque petite carte dans la bonne div
div.innerHTML += template
}
}
