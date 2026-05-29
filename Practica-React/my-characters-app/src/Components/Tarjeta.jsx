function Tarjeta({ nombre, emoji, arma, ataque, energia }) {

    return (
        <div className="container">

        <h2>{nombre}</h2>
        <p>{ emoji }</p>
        <p>arma: { arma }</p>
        <p>ataque: {ataque }</p>
       <p>energia: {energia }</p>
    
        </div>
        )
}
export default Tarjeta