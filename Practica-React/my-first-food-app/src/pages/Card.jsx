import { useParams } from "react-router-dom"
import food from "../Data/Food"
function Card(){
const {foodId } = useParams()
const foodIdNumber = Number(foodId)
const foodFound = food.find((dish) => dish.id ===foodIdNumber)

return (
    <>

  
    <h2>{foodFound?.title}</h2>
    <img src={foodFound?.photo}/>
    
    
    </>
  

)
}


export default Card