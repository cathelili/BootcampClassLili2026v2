import { useState } from "react"

function UserForm({ apiUrl, addUserCallback }) {

    const [submittingForm, setSubmittingForm] = useState(false)
    const [userData, setUserData] = useState({
        name: '',
        email: '',
        avatar: ''
    })

    function handleSubmit(ev) {
        ev.preventDefault()
        console.log('[handleSubmit]')

        // Recomendacion de guy,Se crea un objeto con los valores introducidos en el formulario
        const newUser = {
            name: userData.name.trim(),
            email: userData.email.trim(),
            avatar: userData.avatar.trim()
        }

        // Configuración de la petición POST para enviar el nuevo usuario
        const requestData = {
            method: 'POST', // Crear un nuevo registro
            body: JSON.stringify(newUser), // Convertimos el objeto a JSON
            headers: {
                'Content-type': 'application/json; charset=UTF-8',
            },
        }

        // Enviamos los datos al servidor usando fetch        
        fetch(apiUrl, requestData)
            .then(response => {
                if (response.ok) {
                    // Si la respuesta es correcta, convertimos a JSON                    
                    return response.json()
                    

                } else {
                    // Si hay error, lanzamos un mensaje con el código de estado                    
                    throw new Error(`Status code ${response.status}`)
                }
            })
            .then(data => {
                // Llamamos al callback para añadir el usuario en el componente padre                
                addUserCallback(data)

                setUserData


            })
            .catch(err => {
                // Captura de errores en la petición                
                console.error(`[ERROR] ${err}`)
            })

            .finally(() => { setSubmittingForm(false) })
            
    }

    function handleChange(e) {
        let currentPropName = e.target.name
        let currentPropValue = e.target.value
        setUserData((prev) => ({ ...prev, [currentPropName]: currentPropValue }))
    }


    return (

        <div className="user-form">
            <pre>{JSON.stringify(userData)}</pre>
            <form
                onSubmit={handleSubmit}
            >
                <label>name:
                    <input type="text" name="name"
                        placeholder="Nombre de usuario"
                        autoComplete="off"
                        disabled={submittingForm}
                        value={userData.name}
                        onChange={handleChange}
                    />
                </label>
                <label>email:
                    <input type="text" name="email"
                        placeholder="Correo de Usuario"
                        autoComplete="off"
                        disabled={submittingForm}
                        value={userData.email}
                        onChange={handleChange}
                    />
                </label>

                <label>avatar:
                    <input type="text" name="avatar"
                        placeholder="URL del avatar"
                        autoComplete="off"
                        disabled={submittingForm}
                        value={userData.avatar}
                        onChange={handleChange}
                    />
                </label>
                s
                <button type="submit">
                    Enviar

                </button>







            </form>
        </div>

    )

}
export default UserForm
