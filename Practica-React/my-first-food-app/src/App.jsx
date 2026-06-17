import { Link, Outlet } from "react-router-dom"


function App() {


  return (
    <>
   <h1>My Favourite Food</h1>

   <nav>
    <Link to='1'>Lasagna</Link> |
    <Link to='2'>Pasta-Carbonara</Link> |
    <Link to='3'>Tamal</Link> |
   </nav>

   <Outlet/>
    </>
  )
}

export default App
