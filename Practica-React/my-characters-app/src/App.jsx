import { useState } from "react"
import Tarjeta from "./Components/Tarjeta"
import { personajes } from "./Data/characters"

function App() {
  
const [characters, setCharacters] = useState(personajes)

  return (
    <>
    
     {characters.map((personaje)=>( 
      <button key={personaje.id}
      {...personaje}/>
     ))}
    </>
  )
}

export default App
