const RECIPIES_API_URL = 'https://6a146e516c7db8aac054843b.mockapi.io/api/Recipies';
export async function getRecipes() {
    const response = await fetch(RECIPIES_API_URL)
    if (!response.ok){
        throw new Error('No se han podido cargar las recetas');
    }
    return response.json()
}