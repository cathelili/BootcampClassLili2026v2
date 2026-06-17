const API_URL = 'https://dummyjson.com/auth'

export async function loginUser(username, password) {
    // Esta funcion sirve para realiar la peticion al backend de inicio de sesion, recordar REACT NO comprueba la contraseña, solo envia datos 

const response = await fetch (`${API_URL}/login`, {
    method: 'POST',
    headers: {
        'Content-Type': 'application/json',
    },
    body: JSON.stringify({
        username,
        password,

        // le pedimos a dummyJson que el token expire cada 5min
        expiresInMins:5,
    }),
})

//si la API nos responde un error

if(!response.ok){

    throw new Error('Usuario o contraseña incorrrecto')
}
// si nos devuelve que es todo ok nos devolveria un access token
return response.json();
}

export async function getCurrentUser(token) {
    //esta funcion sirve para preguntar a la API con este token que usuario soy?
    //El token se envia en los headers o cabezera de la autorizacion

    const response = await fetch(`${API_URL}/me`,{
        method: 'GET',
        headers:{
            Authorization: `Bearer ${token}`,
        },
    })
    if(!response.ok){
        throw new Error ('No se ha podido obtener el usuario');
        
    }
    //si todo ok

    return response.json();
}
