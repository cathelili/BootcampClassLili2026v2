

import { useEffect, useState } from "react"
import UserTicket from "./components/UserTicket"
import UserForm from "./components/UserForm"
function App() {
  const [apiData, setApiData] = useState()
const apiUrl= 'https://6a146e516c7db8aac054843b.mockapi.io/api/users'
  console.log('==> apiData: ', apiData)

  function fetchData() {
    console.log('IN fetchData')
    fetch('https://6a146e516c7db8aac054843b.mockapi.io/api/users')
      .then(response => {
        if (response.ok) {
          return response.json()

        } else {
          throw new Error(`Status code ${response.status}`)
        }

      })
      .then(data => {
        console.log(data)
        setApiData(data)
      })
      .catch(err => {
        console.error(`[ERROR] ${err}`)
      })
  }


  useEffect(() => {
    fetchData()
  }, [])

function addUser(newUser){
console.log('[addUser]', newUser)

// meter el nuevo usuario dentro del array apiData
// setApiData()
fetchData()

}

function renderUsers(apiData){

  return apiData.map(userObj =>{
    return <UserTicket key={userObj.id} {...userObj}/>
  })

}

  return (
    <>
    <h3>First React API app.</h3>
    {/* { apiData ? apiData.map(user => { return <UserTicket key={user.id}
    name={user.name}
    avatar={user.avatar}
    email={user.email} */}
    {/* Arriba, es una opcion algo mas larga, menos limpia */}

    {/* // otra opcion es usar el spread operator asi:

    // { apiData ? apiData.map(user => { return <UserTicket key={user.id} {...user}


    />}) : 'Loading....' } */}

   <UserForm apiUrl={apiUrl} addUserCallback={addUser}/>
   { apiData ? renderUsers(apiData) : 'Loading....' }
    </>
  )
}

export default App