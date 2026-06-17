import photosArr from "./Data/Photos"
import Photo from "./components/Photo"


function App() {



  return (
    <>
    <div className="container">
     {photosArr.map((el,idx) => {
     <Photo key={idx} imgObj={el} onImagecallback={onImgClick} />
     } )}

 </div>
 </>
  )
}

export default App
