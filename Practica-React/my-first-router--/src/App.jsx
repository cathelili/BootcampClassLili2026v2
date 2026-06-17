import AboutUs from "./pages/AboutUs"
import { Link, Outlet } from "react-router-dom"
function App() {
  

  return (
    <>
      <h1>APP</h1>
      <nav>
        <Link to= '/about'>About</Link> |
        <Link to= '/'>APP</Link>
      </nav>

      <Outlet />

    </>
  )
}

export default App
 