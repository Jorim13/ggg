// main.js

// Función para cargar navbar
function loadNavbar() {
    fetch('fragments/navbar.html')
        .then(res => res.text())
        .then(data => {
            document.getElementById('navbar-container').innerHTML = data;
            setActiveLink(); // marcar la sección activa
        });
}

function loadFooter() {
    fetch('fragments/footer.html')
        .then(res => res.text())
        .then(data => {
            document.getElementById('footer-container').innerHTML = data;
            setActiveLink(); // marcar la sección activa
        });
}

// Función para marcar la sección activa según la URL
function setActiveLink() {
    const path = window.location.pathname.split("/").pop(); // ejemplo: productos.html
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
        const href = link.getAttribute('href');
        // Marcar activo si coincide con la página actual
        if ((path === '' || path === 'index.html') && (href === '/' || href === 'index.html')) {
            link.classList.add('active');
        } else if (href === path) {
            link.classList.add('active');
        }
    });
}

// Ejecutar al cargar la página
document.addEventListener('DOMContentLoaded', () => {
    loadNavbar();
    loadFooter();
});
