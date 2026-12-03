import { villesMaroc} from './VillesMaroc.js';
const villeSelect=document.querySelector("#ville");
const villeAffich=document.querySelector("#villeAffichee");
const btnVille=document.querySelector("#affichVille");

function AfficherVille(){
    let villes=villesMaroc.map(ville=>{
        const option=document.createElement("option");
        option.textContent=ville.name;
        option.value=ville.id
        return option;
    })
   
    villeSelect.append(...villes);
}
AfficherVille()


villeSelect.addEventListener("change",(e)=>{
    let citySelect=recupVille();
    console.log(citySelect)
})


function recupVille(){
    let idVille=villeSelect.value;
    let city=villesMaroc.find((ville)=>ville.id=idVille)
    return city;
}


const url=https://api.open-meteo.com/v1/forecast?latitude=52.52&longitude=13.41&hourly=temperature_2m