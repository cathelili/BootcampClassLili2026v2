import PhotoModal from "./components/PhotoModal.css"

function PhotoModal({imgObj}){
    return(
        <div className="overlay">
        <img src="https://fastly.picsum.photos/id/356/800/600.jpg?hmac=mqpR-bEfsxbcxdPMKHlvzxoryEFa__KAuFIK7QOSL1c" />
        <button className="close-btn">✕</button>
        </div>
    )
}

export default PhotoModal