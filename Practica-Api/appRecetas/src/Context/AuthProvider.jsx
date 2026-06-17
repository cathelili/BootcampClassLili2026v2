import { useState, useCallback, useEffect} from "react";
import { loginUser,getCurrentUser } from "../Api/authApi";
import { AuthContext } from "./authContext";

const TOKEN_STORAGE_KEY = 'token';
const TOKEN_EXPIRATION_STORAGE_KEY = 'tokenExpiration';
const SESSION_DURATION_MS = 5 * 60 * 1000;

function getStoredToken() {
    const storedToken = localStorage.getItem(TOKEN_STORAGE_KEY);
    const storedExpiration = localStorage.getItem(TOKEN_EXPIRATION_STORAGE_KEY );

    //si no hay token o no hay fecha de expiración no hay sesión valida
    if(!storedExpiration || !storedToken){
        return null;
    }
//convertir un numero para pasarlo a Date.now
const expirationDate = Number(storedExpiration);

// sin la fecha actual (si ahora mismo)es mayor que la fecha guardada, quiere decir que la sesión expiró

if (Date.now() > expirationDate){
    localStorage.removeItem(TOKEN_STORAGE_KEY);
    localStorage.removeItem(TOKEN_EXPIRATION_STORAGE_KEY);
    return null;
}

return storedToken;
}



export function AuthProvider ( {children}){
const [user, setUser] = useState(null);
const [token, setToken] = useState(null);

// Aqui declaramos constante que usaremos para saber si esta autenticado o no pasando 
//el token si este no es null estará autenticado 

const isAuthenticated = Boolean(token);

async function login( username, password) {
    const data = await loginUser(username, password)

    //calcular ......
    const expirationDate = Date.now() + SESSION_DURATION_MS;

    localStorage.setItem(TOKEN_STORAGE_KEY, data.accessToken);
    localStorage.setItem(TOKEN_EXPIRATION_STORAGE_KEY, String(expirationDate));
-
    setToken(data.accessToken)
    setUser({
        id: data.id,
        username: data.username,
        firstName: data.firstNAme,
        lastName: data.lastName,
        email: data.email,
        image:data.image,
    })
    
}
const logout = useCallback(function logout(){
    //cuando cerramos la sesion limpiamos cualqueir rastro de la sesión
    localStorage.removeItem(TOKEN_EXPIRATION_STORAGE_KEY);
    localStorage.removeItem(TOKEN_STORAGE_KEY);
    setToken(null);
    setUser(null);
},[])

useEffect(() => {
    async function loadUser() {
        // comprobacion: si no hay token no deja cargar el ususario
        if(!token){
            setloading(false);
            return;
        }
        //si todo ok continua
        try {
            //si hay token le preguntamos a la API de dummy quien es la persona identificada
            const currentUser = await getCurrentUser(token);
            setUser(currentUser);
        } catch {
            // si no hay token o no sirve limpiamos la sesion
            logout()
            
        } finally {
            setloading(false);
        }
        loadUser();
        
    }

}, [token, logout])



//Este efecto sera el reloj que contrá los 5 min para cerar la sesión
useEffect(()=> {
if(!token){
    return; 
}

const storedExpiration = localStorage.getItem(TOKEN_EXPIRATION_STORAGE_KEY);

//si no hay fecha de expiración vamos a llamar al logoutprar evitar llamar a un setState

if(!storedExpiration){ 
const missingExpiration =setTimeout(()=> {
    logout()
},0)
return () => clearTimeout(missingExpiration)
}

//calculamos el tiempo restante
const timeUntilExpiration = Number(storedExpiration) - Date.now();
// si el timepo es 0 o negativo  es que ya caduco
if (timeUntilExpiration <= 0){
    const expiredSessionTimer = setTimer(() => {
        logout();
    }, 0)
    return () => clearTimeout(expiredSessionTimer);
}

// si queda timepo para expirar programamos el reloj para que automaticamente
// cierre sesión en ese tiempo haga logout borre token y ProtectedRoute expulsa al usuario
//de rutas protegidas

const expirationTimer = setTimeout(() => {
    logout();
}, timeUntilExpiration)
return() => clearTimeout(expirationTimer);
},[token, logout])


return (
    <AuthContext.Provider value={{user, token, isAuthenticated, login, logout}}>
        {children}
    </AuthContext.Provider>
)

}
export default AuthProvider