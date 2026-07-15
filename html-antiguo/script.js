document.addEventListener('DOMContentLoaded', () => {
    // Seleccionamos todos los contenedores que tengan desplegables
    const dropdowns = document.querySelectorAll('.tiene-desplegable');

    dropdowns.forEach(container => {
        const subMenu = container.querySelector('.sub-menu');
        let timer;

        // Al entrar al área (botón o menú)
        container.addEventListener('mouseenter', () => {
            clearTimeout(timer); // Cancelamos el cierre si estaba pendiente
            subMenu.style.display = 'block';
        });

        // Al salir del área
        container.addEventListener('mouseleave', () => {
            // Esperamos un momento antes de cerrar
            timer = setTimeout(() => {
                subMenu.style.display = 'none';
            }, 300); // 300 milisegundos de cortesía
        });
    });
});