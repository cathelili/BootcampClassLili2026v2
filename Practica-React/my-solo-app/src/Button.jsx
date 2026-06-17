// Este era el intento de liliana 
//function Button (){
//  return(
  //  <button className="button"> Button A </button>


 // )  
//}

//export default Button


function Button({btnData}) {
    function onBtnClick(colorHex){
        alert(colorHex)
    }
    return (
      <div className="button" onClick={()=>{ onBtnClick( btnData.color)}}>
          {btnData.title}
         
      </div>
    )
  }
  export default Button