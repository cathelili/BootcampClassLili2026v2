function SongTicket({SongObject}){
    return (
        <div className="SongList">
            SongObject: {SongObject.title} <br />
            SongObject: {SongObject.author} <br />
            SongObject: {SongObject.year} <br />
            SongObject:{SongObject.urlsong} <br />
        
        </div>
    )
}
export default SongTicket