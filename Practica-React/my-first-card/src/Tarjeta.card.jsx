import Avatar from "./Avatar"

function Tarjeta({src, nombre, edad}) {
    return (
        <div className="tarjeta">
            <Avatar src={scr} nombre={nombre}/>
            <p>Mi nombre es: {nombre}</p>
            <p> Mi edad es: {edad}</p>
        </div>
    )
}

export default Tarjeta