
export async function getPlants(){
    
    const response=await fetch('./plants.json');
    if(!response.ok){
        throw new Error(response.status);
    }
    return response.json();
}
