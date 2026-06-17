
const tareas = [];

function getMaxId() {

    if (tareas.length === 0) {
        return 0;
    }

    let idMasAlto = 0;
    

    for (let i = 0; i < tareas.length; i++) {
        if (tareas[i].id > idMasAlto) {
            idMasAlto = tareas[i].id;
        }
    }
    
    return idMasAlto;
}


function createTask(title, priority) {
  
    if (priority < 1 || priority > 5) {
        console.log(` Error: La prioridad para "${title}" debe estar entre 1 y 5.`);
        return; 
    }

    
    const maxId = getMaxId();
    const nuevoId = maxId + 1;

    const nuevaTarea = {
        id: nuevoId,
        title: title,
        priority: priority,
        done: false 
    };

  
    tareas.push(nuevaTarea);
    console.log(`Tarea creada con éxito [ID: ${nuevoId}]: "${title}"`);
}


function showTasks(priority) {
    console.log("\n--- LISTA DE TAREAS ---");


    if (priority === undefined) {
        if (tareas.length === 0) {
            console.log("No hay tareas en la lista.");
            return;
        }
    
        tareas.forEach(tarea => {
            console.log(`[ID: ${tarea.id}] ${tarea.title} | Prioridad: ${tarea.priority} | Completada: ${tarea.done}`);
        });
    } 
 
    else {
        const tareasFiltradas = tareas.filter(tarea => tarea.priority === priority);

        if (tareasFiltradas.length === 0) {
            console.log(`No hay tareas registradas con la prioridad ${priority}.`);
            return;
        }

    
        tareasFiltradas.forEach(tarea => {
            console.log(`[ID: ${tarea.id}] ${tarea.title} | Prioridad: ${tarea.priority} | Completada: ${tarea.done}`);
        });
    }
}

