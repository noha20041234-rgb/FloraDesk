import {getPlants} from './api.js';

let plant=null;
async function loadPlant(){
    try{
        const data=await getPlants();
        plant=data.plants;
        console.log(plant)
    }catch(error){
        console.log(error)
    }
}
loadPlant();

