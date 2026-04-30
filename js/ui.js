// --- UI: Dibuja las tareas en el HTML ---
const lista = document.getElementById('taskList');
const contador = document.getElementById('pendingCount');

// Limpia la lista y crea los elementos HTML
export const render = (listaTareas) => {
    lista.innerHTML = '';
    listaTareas.forEach(t => {
        const item = document.createElement('li');
        item.className = `task-item ${t.completed ? 'completed' : ''}`;
        item.dataset.id = t.id;
        item.innerHTML = `
            <div class="task-content">
                <div class="checkbox"></div>
                <span class="task-text">${t.text}</span>
            </div>
            <button class="delete-btn">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18"></path><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"></path><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"></path></svg>
            </button>`;
        lista.appendChild(item);
    });
    contador.textContent = listaTareas.filter(t => !t.completed).length;
};

// Muestra mensajes rápidos (Toast)
export const aviso = (msg, tipo = 'info') => {
    const toast = document.createElement('div');
    toast.className = `toast ${tipo}`;
    toast.textContent = msg;
    document.getElementById('toastContainer').appendChild(toast);
    setTimeout(() => toast.remove(), 3000);
};

// Limpia la caja de texto
export const limpiar = (input) => {
    input.value = '';
    input.focus();
};
