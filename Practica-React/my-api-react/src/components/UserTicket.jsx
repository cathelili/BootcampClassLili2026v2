function UserTicket({name, avatar, email}){

return(
<div className="UserTicket">
<h1 className="username">{name}</h1>
<img className="img"src={avatar} alt={name}/>
<p>{email}</p>
</div>

)

}

export default UserTicket