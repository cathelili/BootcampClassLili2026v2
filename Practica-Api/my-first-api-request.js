// const response = await fetch('https://6a146e516c7db8aac054843b.mockapi.io/api/users')
// console.log(response)


// const result = await response.json()
// console.log(result)

// Hay otra forma de llamar al json con una funcion aca abajo 

async function getResults() {
    const response = await fetch('https://6a146e516c7db8aac054843b.mockapi.io/api/users')
    const result = await response.json()

    return result
    
}

const res = await getResults()
console.log (res)