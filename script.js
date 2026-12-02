document.addEventListener('DOMContentLoaded', () => {
    const menuToggle = document.getElementById('menuToggle');
    const navLinks = document.getElementById('navLinks');
    const navItems = document.querySelectorAll('.nav-item');

    // 1. Marcar con línea blanca fija el enlace correspondiente a la página actual
    const paginaActual = document.body.getAttribute('data-page');

    navItems.forEach((item) => {
        const destino = item.getAttribute('data-nav');
        if (destino === paginaActual) {
            item.classList.add('active');
        } else {
            item.classList.remove('active');
        }

        // Cerrar menú móvil al seleccionar un enlace
        item.addEventListener('click', () => {
            if (navLinks.classList.contains('active')) {
                navLinks.classList.remove('active');
            }
        });
    });

    // 2. Abrir o cerrar el menú hamburguesa en pantallas pequeñas
    if (menuToggle && navLinks) {
        menuToggle.addEventListener('click', () => {
            navLinks.classList.toggle('active');
        });
    }
});