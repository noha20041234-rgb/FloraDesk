import { villesMaroc} from './VillesMaroc.js';
const villeSelect=document.querySelector("#ville");
const villeAffich=document.querySelector("#villeAffichee");
const btnVille=document.querySelector("#affichVille");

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

villeSelect.addEventListener("change",(e)=>{
     citySelect=recupVille();
    console.log(citySelect.latitude);
    console.log(citySelect.longitude);
    getVille(citySelect);
})


function recupVille(){
    let idVille=villeSelect.value;
    let city=villesMaroc.find((ville)=>ville.id=idVille)
    return city;
}



async function getVille(citySelect) {
    const url=`https://api.open-meteo.com/v1/forecast?latitude=${citySelect.latitude}&longitude=${citySelect.longitude}&hourly=temperature_2m`;
    try{
        const response=await fetch(url);
        if(!response.ok){
        throw new Error(response.status);
    }
    const data=await response.json();
    console.log(data);
        
    
    }catch(error){
        console.log(error);

    }
    
}

