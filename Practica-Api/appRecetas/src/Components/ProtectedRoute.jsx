import { Navigate } from "react-router-dom";

import { useAuth } from "../Context/useAuth";


export function ProtectedRoute({children}){
    const { isAuthenticated, loading } = useAuth();

    //Mientras comprobamos si hay un usuario autenticado mostramos un mensaje de carga
    //Esto evita redirecciones falsas cuando la pagina esta cargandose mientras se comprueba
if (loading){
    return <p className="feedback">Cargando sesión...</p>
}

//si no tenemos un token valido no podemos acceder a las paginas donde se encuentra este recurso
//Navigate le mandara automaticameente a la pagina de login

if (!isAuthenticated) {
    return < Navigate to= "/login" replace />
}
// si esta identificado ook
return children;

}