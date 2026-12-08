
import { getPlants } from './api.js';
let plants = null;
const categories = [
    "Aromatique",
    "Plante d'intérieur",
    "Arbre fruitier",
    "Succulente",
    "Plante ornementale"
];
const expositions = [
    "Soleil direct",
    "Mi-ombre",
    "Ombre"
];

const divCard = document.querySelector("#card");
const refer=document.querySelector("#references");
const quantiteTotal=document.querySelector("#totalQ");
const Vstock=document.querySelector("#stock");
const nome=document.querySelector("#nom");
const categorie=document.querySelector("#categorie");
const exposition=document.querySelector("#exposition");
const quantite=document.querySelector("#quantite");
const prix=document.querySelector("#prix");
const image=document.querySelector("#image");
const filterCate=document.querySelector("#filterCategorie");
const serch=document.querySelector("#serch");
const triSelect=document.querySelector("#triSelect");
const error = document.getElementById("error");
const loading = document.getElementById("loading");
const retry = document.getElementById("retry");

const deleteModal=document.querySelector("#deleteModal");
const plantForm=document.querySelector("#plantForm");

const btnAjou=document.querySelector("#ajou");
const ajouter=document.querySelector("#ajouter");
const btnAnnuler=document.querySelector("#annulation");
const btnModif=document.querySelector("#edit");
const cancelDelete=document.querySelector("#cancelDelete");
const confirmDelete=document.querySelector("#confirmDelete");



const errorNom=document.querySelector("#nomError");
const categorieError=document.querySelector("#categorieError");
const expositionError=document.querySelector("#expositionError");
const quantiteError=document.querySelector("#quantiteError");
const prixError=document.querySelector("#prixError");
const imageError=document.querySelector("#imageError");


async function init() {
     loading.classList.remove("hidden");
    error.classList.add("hidden");
    divCard.classList.add("hidden");

    try {
        const data = await getPlants();
        plants = data.plants;
        console.log(plants);
        loadPlant();
        loading.classList.add("hidden");
        divCard.classList.remove("hidden")
        
    } catch  (err){
        console.log(err);
        loading.classList.add("hidden");
            error.classList.remove("hidden");
    
    }
}
init();

retry.addEventListener("click",()=>{
    init();
})
//affichage du categorie

function CategorieSelect(select) {
    categories.forEach(cat => {
    let option = document.createElement("option");

    option.value = cat;
    option.textContent = cat;

    select.appendChild(option);
});
}

CategorieSelect(categorie);
CategorieSelect(filterCate);
console.log(filterCate)

    

expositions.forEach(cat => {
    let option = document.createElement("option");

    option.value = cat;
    option.textContent = cat;

    exposition.appendChild(option);
});


let Idplant=null




function loadPlant(){
    AfficherCards();
    KPIs(plants);
}
serch.addEventListener("input",AfficherCards);
filterCate.addEventListener("change",AfficherCards);
triSelect.addEventListener("change",AfficherCards);



function AfficherCards() {
     divCard.innerHTML="";
    let result=[...plants];
    result = filterPlant(result)
     
    result.forEach(plant => {
       


        const card = document.createElement("article");
        card.className = "bg-green-950 border border-green-900 rounded-2xl p-3 sm:p-4 md:p-5 "
        
        divCard.appendChild(card);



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

        if (plant.quantity === 0) {
    stockAlert.textContent = "Rupture de stock";
    stockAlert.className = "bg-red-900 text-red-300 text-xs font-bold px-3 py-1 rounded-full";

} else if (plant.quantity <= 5) {
    stockAlert.textContent = "Stock faible";
    stockAlert.className = "bg-yellow-900 text-yellow-300 text-xs font-bold px-3 py-1 rounded-full";

} else {
    stockAlert.textContent = "En stock";
    stockAlert.className = "bg-green-900 text-green-300 text-xs font-bold px-3 py-1 rounded-full";
}


        const divBtn = document.createElement("div");
        divBtn.className = "flex gap-2 mt-4"
        const btnEdit = document.createElement("button");
        btnEdit.type = "button";
        btnEdit.textContent = "Modifier";
        btnEdit.className = "bg-green-800 text-white px-4 py-2 rounded-lg";

        


        
        
        



        
        
        
        btnEdit.addEventListener("click",()=>{
            
            openModaledit(plant);
        });

        
    




        const btnDelet = document.createElement("button");
        btnDelet.type = "button";
        btnDelet.textContent = "supprimer";
        btnDelet.className = "bg-green-800 text-red-400 px-4 py-2 rounded-lg";
        btnDelet.dataset.id=plant.id;
        
btnDelet.addEventListener("click", () => {
    Idplant = plant.id;
    deleteModal.classList.remove("hidden");
});

        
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


        

    });

    
}
function  KPIs(list){
    refer.textContent=list.filter((plant)=>plant.quantity > 0).length;
    quantiteTotal.textContent =list.reduce((Q , plant) => Q + plant.quantity ,0);
    Vstock.textContent=list.reduce((Q , plant) => Q + plant.quantity * plant.price ,0)
}
ajouter.addEventListener("click",()=>{
    plantForm.classList.remove("hidden");
})
btnAnnuler.addEventListener("click",()=>{
        plantForm.classList.add("hidden");
        plantForm.reset();
    })


plantForm.addEventListener("submit", (e) => {
    e.preventDefault();

  

    if (!btnModif.classList.contains("hidden")) {
       
        modifierPlante();
    } else {
       
        ajouterPlante();
    }
});

function validation() {

    let Nom = nome.value.trim();
    let Categorie = categorie.value;
    let Exposition = exposition.value;
    let Quantite = quantite.value.trim();
    let Prix = prix.value.trim();
    let photo = image.value.trim();

    // Effacer les anciens messages
    errorNom.textContent = "";
    categorieError.textContent = "";
    expositionError.textContent = "";
    quantiteError.textContent = "";
    prixError.textContent = "";
    imageError.textContent = "";

    // Expressions régulières
    let regixNom = /^[a-zA-ZÀ-ÿ\s'-]{2,30}$/;
    let regexQuantite = /^\d+$/;
    let regixPrice = /^\d+(\.\d{1,2})?$/;
    let regixImage = /^https?:\/\/.+/;

    let valid = true;

    // Validation du nom
    if (Nom === "" || !regixNom.test(Nom)) {
        errorNom.textContent = "Nom invalide";
        valid = false;
    }

    // Validation de la catégorie
    if (Categorie === "") {
        categorieError.textContent = "Veuillez choisir une catégorie";
        valid = false;
    }

    // Validation de l'exposition
    if (Exposition === "") {
        expositionError.textContent = "Veuillez choisir une exposition";
        valid = false;
    }

    // Validation de la quantité
    if (Quantite === "" || !regexQuantite.test(Quantite)) {
        quantiteError.textContent = "Quantité invalide";
        valid = false;
    }

    // Validation du prix
    if (Prix === "" || !regixPrice.test(Prix)) {
        prixError.textContent = "Prix invalide";
        valid = false;
    }

    // Validation de l'image (optionnelle)
    if (photo !== "" && !regixImage.test(photo)) {
        imageError.textContent = "URL de l'image invalide";
        valid = false;
    }

    // Focus sur le premier champ invalide
    if (!valid) {

        if (errorNom.textContent !== "") {
            nome.focus();

        } else if (categorieError.textContent !== "") {
            categorie.focus();

        } else if (expositionError.textContent !== "") {
            exposition.focus();

        } else if (quantiteError.textContent !== "") {
            quantite.focus();

        } else if (prixError.textContent !== "") {
            prix.focus();

        } else if (imageError.textContent !== "") {
            image.focus();
        }
    }

    return valid;
}


function ajouterPlante(){
    if(!validation()){
        return;
    }
    let newPlante={
        id:Date.now(),
      name: nome.value.trim(),
      category: categorie.value,
      exposition: exposition.value,
      quantity: Number(quantite.value                                                                                                                                                                                                                             ),
      price: Number(prix.value),
      image: image.value,
    };
    plants.push(newPlante);
    // console.log(plants)
    
    loadPlant();
    
    plantForm.classList.add("hidden");
    }

    function openModaledit(plant){

    document.querySelector("#Idm").value=plant.id
    nome.value = plant.name;
    categorie.value = plant.category;
    exposition.value = plant.exposition;
    quantite.value = plant.quantity;
    prix.value = plant.price;
    image.value = plant.image;
    plantForm.classList.remove("hidden");
    btnAjou.classList.add("hidden");
    btnModif.classList.remove("hidden");
    nome.disabled = true;
    exposition.disabled = true;
    image.disabled = true;
    
    }
    function modifierPlante(){
       if(!validation()){
        return;
       }
       let id=document.querySelector("#Idm").value;
       let index=plants.findIndex((plant)=>plant.id==id);
       if(index!== -1){
        
        plants[index].category = categorie.value;
        
        plants[index].quantity = quantite.value.trim();
        plants[index].price = prix.value.trim();
        
       }
       loadPlant();
       plantForm.classList.add("hidden");
       btnModif.classList.add("hidden");
       btnAjou.classList.remove("hidden");  

    }


    cancelDelete.addEventListener("click",()=>{
        deleteModal.classList.add("hidden");
    });
    confirmDelete.addEventListener("click",()=>{
        plants=plants.filter((plant)=>plant.id!=Idplant);
        console.log(plants);
        loadPlant();
        deleteModal.classList.add("hidden");
        

    });
    function filterPlant(plantes){
    let valeurserch=serch.value.toLowerCase().trim();
    console.log(plantes);
    // console.log(Array.isArray(plantes));
    
   
    if(valeurserch!==""){
        plantes=plantes.filter(plante=>plante.name.toLowerCase().trim().includes(valeurserch) || plante.scientificName.toLowerCase().trim().includes(valeurserch));
        
    }if(filterCate.value!==""){
        plantes=plantes.filter(plante=>plante.category==filterCate.value);
        console.log(result);

    }if(triSelect.value==="az"){
        plantes.sort((a,b)=>a.name.localeCompare(b.name))
        // console.log(result)
    }else if(triSelect.value==="za"){
         plantes.sort((a,b)=>b.name.localeCompare(a.name))
        // console.log(result)

    }else if(triSelect.value==="prix-croi"){
        plantes.sort((a,b)=>a.price-b.price)
        // console.log(result)

    }else if(triSelect.value==="prix-desc"){
        plantes.sort((a,b)=>b.price-a.price)
        // console.log(result)
    }else if(triSelect.value==="quantite"){
        plantes.sort((a,b)=>a.quantity-b.quantity)
        // console.log(result)
    }else if(triSelect.value==="quantitedecrois"){
        plantes.sort((a,b)=>b.quantity-a.quantity)
        // console.log(result)
    }
    return plantes

   } 
   
   

   







    














