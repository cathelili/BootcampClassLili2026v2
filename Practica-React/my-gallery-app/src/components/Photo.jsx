
function Photo ({imgObj, onImagecallback}){
    
    return(
<div className="container" onClick= {() => {onImagecallback(imgObj)} } >
    <img src={imgObj.src} alt="" />

    
</div>
    )
}

export default Photo