import Counter from "./Components/Counter"
import { UserContext } from "./GlobalCounterContext"

function App() {
  return (
    <>
    
    <h1>Global counter: 4</h1>
   
    
    <UserContext.Provider value={}>
    <div className="box">
      <Counter />
    </div>
    <div className="box">
      <Counter />
    </div>
    <div className="box">
      <Counter />
    </div>
    <div className="box">
      <Counter />
    </div>
    </UserContext.Provider>


    </>
  )
}
export default App