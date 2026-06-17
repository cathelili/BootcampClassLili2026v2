function App() {
    let counter = 0
  
  
    function onBtnclick(){
      counter++
      console.log('[onBtnclick]: ', counter)
  
    }
  
    return (
      <>
      <h1>Contador</h1>
     <button onClick={onBtnclick}>{counter}</button>
      </>
    )
  }
  
  export default App
  