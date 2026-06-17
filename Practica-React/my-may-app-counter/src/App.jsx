import { useState } from "react"

function App() {
  const [counter, setCounter] = useState(1)


  function onBtnclick(){
    let newCounter =counter + 1
    setCounter(newCounter)
    console.log('[onBtnclick]: ', newCounter)

  }

  return (
    <>
    <h1>Contador</h1>
   <button onClick={onBtnclick}>{counter}</button>
    </>
  )
}

export default App
