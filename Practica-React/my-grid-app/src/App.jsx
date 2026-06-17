
function App() {
const column = selectedCol
const row = selectedRow

function pintarCelda(selectedRow, selectedCol) {
  const index = (fila - 1) * 10 + (columna - 1)

  const celdas = document.querySelectorAll(".cell")

  celdas.forEach((celda) => {
    celda.classList.remove("active")
  })

  celdas[index].classList.add("active")
}

  function handlerButtonRight(){


  }

  function onButtonclick(e){

    if (e.target.id === "right" ){
      handlerButtonRight()
      
    }
  }

  return (
    <>
{/* 
<div class="grid">

  {/* <!-- 100 cells -->
  <!-- 10x10 -->
  <!-- You can keep this simple -->
  <!-- Generate manually or with a loop in real projects -->
  <!-- 100 divs below -->
  <!-- (Shortened explanation; actual cells follow) -->
  <!-- 100 cells -->
  <!-- Row 1 --> */}

  <div className="cell"></div><div className="cell"></div><div className="cell"></div><div class="cell"></div><div class="cell"></div>
  <div className="cell"></div><div className="cell"></div><div className="cell"></div><div class="cell"></div><div class="cell"></div>
  {/* <!-- Row 2 --> */}
  <div class="cell"></div><div class="cell"></div><div class="cell"></div><div class="cell"></div><div class="cell"></div>
  <div class="cell"></div><div class="cell"></div><div class="cell"></div><div class="cell"></div><div class="cell"></div>
  {/* <!-- Row 3 --> */}
  <div class="cell"></div><div class="cell"></div><div class="cell"></div><div class="cell"></div><div class="cell"></div>
  <div class="cell"></div><div class="cell"></div><div class="cell"></div><div class="cell"></div><div class="cell"></div>
  {/* <!-- Row 4 --> */}
  <div class="cell"></div><div class="cell"></div><div class="cell"></div><div class="cell"></div><div class="cell"></div>
  <div class="cell"></div><div class="cell"></div><div class="cell"></div><div class="cell"></div><div class="cell"></div>
  {/* <!-- Row 5 --> */}
  <div class="cell"></div><div class="cell"></div><div class="cell"></div><div class="cell"></div><div class="cell"></div>
  <div class="cell"></div><div class="cell"></div><div class="cell"></div><div class="cell"></div><div class="cell"></div>
  {/* <!-- Row 6 --> */}
  <div class="cell"></div><div class="cell"></div><div class="cell"></div><div class="cell"></div><div class="cell"></div>
  <div class="cell"></div><div class="cell"></div><div class="cell"></div><div class="cell"></div><div class="cell"></div>
  {/* <!-- Row 7 --> */}
  <div class="cell"></div><div class="cell"></div><div class="cell"></div><div class="cell"></div><div class="cell"></div>
  <div class="cell"></div><div class="cell"></div><div class="cell"></div><div class="cell"></div><div class="cell"></div>
  {/* <!-- Row 8 --> */}
  <div class="cell"></div><div class="cell"></div><div class="cell"></div><div class="cell"></div><div class="cell"></div>
  <div class="cell"></div><div class="cell"></div><div class="cell"></div><div class="cell"></div><div class="cell"></div>
  {/* <!-- Row 9 --> */}
  <div class="cell"></div><div class="cell"></div><div class="cell"></div><div class="cell"></div><div class="cell"></div>
  <div class="cell"></div><div class="cell"></div><div class="cell"></div><div class="cell"></div><div class="cell"></div>
  {/* <!-- Row 10 --> */}
  <div class="cell"></div><div class="cell"></div><div class="cell"></div><div class="cell"></div><div class="cell"></div>
  <div class="cell"></div><div class="cell"></div><div class="cell"></div><div class="cell"></div><div class="cell"></div>
</div> */}

<div class="buttons">
  <button id="left" style={{
    backgroundColor:"red"
  }}>&larr;</button>
  <button id="right" onClick={onButtonclick}>&rarr;</button>
  <button id="up"  >&uarr;</button>
  <button id="down">&darr;</button>
</div>








    </>
 
    
  )
}

export default App
