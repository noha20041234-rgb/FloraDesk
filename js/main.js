import { getPlants } from './api.js';
const divCard = document.querySelector("#card");
const refer=document.querySelector("#references");
const quantiteTotal=document.querySelector("#totalQ");
const Vstock=document.querySelector("#stock")

let plants = null;

async function loadPlant() {
    try {
        const data = await getPlants();
        plants = data.plants;
        console.log(plants);
        createCard(plants);
        KPIs(plants);
    } catch (error) {
        console.log(error)
    }
}
loadPlant();

function createCard(array) {
    const fragement = document.createDocumentFragment();
    array.forEach(plant => {


        const card = document.createElement("article");
        card.className = "bg-green-950 border border-green-900 rounded-2xl p-4 "



        const imag = document.createElement("img");
        imag.src = plant.image,
            imag.alt = plant.name;
        imag.className = "w-full h-48 object-cover rounded-xl mb-4"
        const titre = document.createElement("h3");
        titre.textContent = plant.name;
        titre.className = "text-white text-lg font-bold mb-1"
        const scieNom = document.createElement("p");
        scieNom.textContent = plant.scientificName;
        scieNom.className = "text-gray-400 italic text-sm mb-3"
        const categorie = document.createElement("p");
        categorie.textContent = plant.category;
        categorie.className = "inline-block bg-green-900 text-lime-300 text-xs px-3 py-1 rounded-full mb-3";

        const stockAlert = document.createElement("span");

        if (plant.quantity <= 5) {
            stockAlert.textContent = "Stock critique";
            stockAlert.className = " bg-red-900 text-red-300 text-xs font-bold px-3 py-1 rounded-full";
        } else {
            stockAlert.textContent = "En stock";
            stockAlert.className = " bg-green-900 text-green-300 text-xs font-bold px-3 py-1 rounded-full";
        }


        const divBtn = document.createElement("div");
        divBtn.className = "flex gap-2 mt-4"
        const btnEdit = document.createElement("button");
        btnEdit.type = "button";
        btnEdit.textContent = "Modifier";
        btnEdit.className = "bg-green-800 text-white px-4 py-2 rounded-lg"
        const btnDelet = document.createElement("button");
        btnDelet.type = "button";
        btnDelet.textContent = "supprimer";
        btnDelet.className = "bg-green-800 text-red-400 px-4 py-2 rounded-lg"
        const divQ = document.createElement("div");
        divQ.className = "flex flex-col gap-2 border-t border-green-900 pt-3 mb-4";
        const price = document.createElement("span");
        price.textContent = plant.price + " DH";
        price.className = "text-lime-300 font-bold text-lg"
        const quantity = document.createElement("span");
        quantity.textContent = plant.quantity;
        quantity.className = "text-lime-300 font-bold text-lg";
        const exposition = document.createElement("span");
        exposition.textContent = plant.exposition;
        exposition.className = "text-lime-300 font-bold text-lg";

        divQ.append(price, quantity, exposition);
        divBtn.append(btnEdit, btnDelet);
        card.append(imag,stockAlert, titre, scieNom, categorie, divQ, divBtn);
        fragement.appendChild(card);

    });

    divCard.appendChild(fragement);
}
function  KPIs(list){
    refer.textContent=list.filter((plant)=>plant.quantity>0).length;
    quantiteTotal.textContent =list.reduce((Q , plant) => Q + plant.quantity ,0);
    Vstock.textContent=list.reduce((Q , plant) => Q + plant.quantity * plant.price ,0)
}
