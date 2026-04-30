/**
 * Módulo para persistir tareas en LocalStorage.
 */

const CLAVE = 'tareas_lab6';

// Guarda las tareas en el navegador
export const guardar = (lista) => {
    localStorage.setItem(CLAVE, JSON.stringify(lista));
};

// Carga las tareas desde el navegador
export const cargar = () => {
    const datos = localStorage.getItem(CLAVE);
    return datos ? JSON.parse(datos) : [];
};
