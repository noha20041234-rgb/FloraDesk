import { villesMaroc} from './VillesMaroc.js';
const villeSelect=document.querySelector("#ville");
const villeAffich=document.querySelector("#villeAffichee");
const load=document.querySelector("#loader");
const messageErreur=document.querySelector("#messageErreur");


const temperature=document.querySelector("#temperature");
const Vent=document.querySelector("#Vent");
const precipitation=document.querySelector("#precipitations");
const risquePluie=document.querySelector("#risquePluie")

function creetVille(){
    let villes=villesMaroc.map(ville=>{
        const option=document.createElement("option");
        option.textContent=ville.name;
        option.value=ville.id
        return option;
    })
   
    villeSelect.append(...villes);
}
creetVille()

let citySelect=null;

villeSelect.addEventListener("change", async () => {

    let idVille = villeSelect.value;

    if (idVille === "") {
        messageErreur.textContent = "Veuillez sélectionner une ville";
        return;
    }

    citySelect = villesMaroc.find(
        ville => ville.id == idVille
    );

    if (!citySelect) {
        messageErreur.textContent = "Ville introuvable";
        return;
    }

    load.classList.remove("hidden");
    villeSelect.disabled = true;

    villeAffich.textContent = citySelect.name + ", Maroc";

    temperature.textContent = "";
    Vent.textContent = "";
    precipitation.textContent = "";
    risquePluie.textContent = "";
    messageErreur.textContent = "";

    try {
        const data = await getVille(citySelect);

        if (!data.current || !data.daily ||
            !data.daily.precipitation_probability_max) {
            throw new Error("Données météo invalides");
        }

        temperature.textContent = data.current.temperature_2m;
        Vent.textContent = data.current.wind_speed_10m;
        precipitation.textContent = data.current.precipitation;
        risquePluie.textContent =
            data.daily.precipitation_probability_max[0];

    } catch (error) {

        console.error("Erreur météo :", error);

        messageErreur.textContent =
            "Impossible de récupérer les données météo";

    } finally {

        load.classList.add("hidden");
        villeSelect.disabled = false;
    }
});



async function getVille(citySelect) {
   
    const url=`https://api.open-meteo.com/v1/forecast?latitude=${citySelect.latitude}&longitude=${citySelect.longitude}&current=temperature_2m,wind_speed_10m,precipitation&daily=precipitation_probability_max,temperature_2m_max&timezone=auto&forecast_days=1`
    
        const response=await fetch(url);
        if(!response.ok){
        throw new Error(response.status);
    }
    return response.json();
    
    
    
}






