const form = document.getElementById('taskForm');
const tasksContainer = document.getElementById('tasksContainer');

// URL de la API (si estás en local)
const API_URL = 'http://localhost:3000/api/tasks';

// 1. Cargar tareas al iniciar
document.addEventListener('DOMContentLoaded', loadTasks);

async function loadTasks() {
    try {
        const response = await fetch(API_URL);
        const tasks = await response.json();
        renderTasks(tasks);
    } catch (error) {
        console.error('Error cargando tareas:', error);
    }
}

// 2. Pintar tareas en el DOM
function renderTasks(tasks) {
    tasksContainer.innerHTML = ''; // Limpiar contenedor
    
    tasks.forEach(task => {
        const card = document.createElement('div');
        card.className = 'task-card';
        
        // Formatear fecha
        const fecha = new Date(task.fecha).toLocaleDateString();

        card.innerHTML = `
            <h3>${task.titulo}</h3>
            <div class="task-meta">
                <span class="badge">${task.tecnologia}</span> • ${fecha}
            </div>
            <p>${task.descripcion || 'Sin descripción'}</p>
            <p>Estado: <strong>${task.estado}</strong></p>
            <button class="btn-delete" onclick="deleteTask('${task._id}')">
                Eliminar / Archivar
            </button>
        `;
        tasksContainer.appendChild(card);
    });
}

// 3. Crear nueva tarea (POST)
form.addEventListener('submit', async (e) => {
    e.preventDefault(); // Evitar recarga de página

    const newTask = {
        titulo: document.getElementById('title').value,
        descripcion: document.getElementById('desc').value,
        tecnologia: document.getElementById('tech').value,
        estado: 'pending' // Por defecto
    };

    try {
        const response = await fetch(API_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(newTask)
        });

        if (response.ok) {
            form.reset(); // Limpiar formulario
            loadTasks();  // Recargar la lista sin refrescar F5
        }
    } catch (error) {
        console.error('Error creando tarea:', error);
    }
});

// 4. Eliminar tarea (DELETE)
// Hacemos la función global para que el onclick del HTML la detecte
window.deleteTask = async (id) => {
    if(!confirm('¿Seguro que quieres eliminar esta tarea?')) return;

    try {
        const response = await fetch(`${API_URL}/${id}`, {
            method: 'DELETE'
        });

        if (response.ok) {
            loadTasks(); // Actualizar vista
        }
    } catch (error) {
        console.error('Error eliminando tarea:', error);
    }
};