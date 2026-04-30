// --- Lógica: Todo se guarda en este arreglo ---
let tareas = [];

export const setTareas = (nuevas) => { tareas = nuevas; };
export const getTareas = () => [...tareas];

// Agrega una tarea nueva con un ID único
export const agregar = (texto) => {
    if (!texto.trim()) return null;
    const nueva = { id: Date.now(), text: texto, completed: false };
    tareas.push(nueva);
    return nueva;
};

// Quita una tarea del arreglo
export const eliminar = (id) => {
    tareas = tareas.filter(t => t.id !== id);
};

// Cambia de "pendiente" a "completado"
export const toggle = (id) => {
    tareas = tareas.map(t => 
        t.id === id ? { ...t, completed: !t.completed } : t
    );
};
