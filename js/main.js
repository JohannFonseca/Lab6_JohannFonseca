// --- Archivo Principal: Une todo ---
import * as Storage from './storage.js';
import * as Tasks from './taskManager.js';
import * as UI from './ui.js';

document.addEventListener('DOMContentLoaded', () => {
    // 1. Carga inicial
    const guardadas = Storage.cargar();
    Tasks.setTareas(guardadas);
    UI.render(Tasks.getTareas());

    const input = document.getElementById('taskInput');
    const btn = document.getElementById('addTaskBtn');
    const lista = document.getElementById('taskList');

    // Función para agregar tareas
    const handleAdd = () => {
        const text = input.value;
        if (!text.trim()) return UI.aviso('Escribe algo...', 'error');

        const nueva = Tasks.agregar(text);
        if (nueva) {
            Storage.guardar(Tasks.getTareas());
            UI.render(Tasks.getTareas());
            UI.limpiar(input);
            UI.aviso('¡Tarea lista!', 'success');
        }
    };

    btn.addEventListener('click', handleAdd);
    input.addEventListener('keypress', (e) => { if (e.key === 'Enter') handleAdd(); });

    // --- Delegación de eventos (Optimizado) ---
    lista.addEventListener('click', (e) => {
        const item = e.target.closest('.task-item');
        if (!item) return;

        const id = parseInt(item.dataset.id);

        // Si clickeó borrar
        if (e.target.closest('.delete-btn')) {
            e.stopPropagation();
            Tasks.eliminar(id);
            Storage.guardar(Tasks.getTareas());
            UI.render(Tasks.getTareas());
            return UI.aviso('Eliminado');
        }

        // Si clickeó la tarea (raíz)
        Tasks.toggle(id);
        Storage.guardar(Tasks.getTareas());
        UI.render(Tasks.getTareas());
    });
});
