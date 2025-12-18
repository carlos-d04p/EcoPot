// AppController version "Global Scope" para file://
// Asume que ProductModel y todas las Vistas ya están cargadas en el scope global.

class AppController {
    constructor() {
        this.appContainer = document.getElementById('app');
        this.navbarContainer = document.getElementById('navbar-container');
        this.mainContent = document.getElementById('main-content');
        this.footerContainer = document.getElementById('footer-container');
        this.currentRoute = 'home';

        this.routes = {
            'home': HomeView,
            'product': ProductView,
            'pricing': PricingView,
            'sustainability': SustainabilityView,
            'contact': ContactView
        };

        this.init();
    }

    init() {
        this.renderNavbar();
        this.renderFooter();
        // Manejar ruta inicial basada en URL hash
        const initialRoute = window.location.hash.slice(1) || 'home';
        this.renderView(initialRoute);

        // --- FIX CRITICO: DELEGACION GLOBAL DE EVENTOS ---
        // Se adjunta al body UNA sola vez. Detecta cualquier click en .btn-buy, 
        // sin importar si el botón existía al inicio o se creó dinámicamente.
        document.body.addEventListener('click', (e) => {
            // Busca si el elemento clickeado (o alguno de sus padres) tiene la clase .btn-buy
            const btn = e.target.closest('.btn-buy');
            if (btn) {
                e.preventDefault(); // Por si acaso es un enlace
                this.navigateTo('pricing');
            }
        });

        // Escuchar cambios en el historial (atrás/adelante)
        window.addEventListener('popstate', (e) => {
            if (e.state && e.state.route) {
                this.renderView(e.state.route);
            }
        });
    }

    renderNavbar() {
        this.navbarContainer.innerHTML = NavbarView();

        // Attach event listeners to navbar links
        const links = this.navbarContainer.querySelectorAll('[data-link]');
        links.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const route = e.target.getAttribute('data-link');
                this.navigateTo(route);
            });
        });

        // Mobile Menu Toggle Logic (Simple version)
        const toggleBtn = document.getElementById('navbar-toggle');
        const menu = document.getElementById('navbar-menu');
        if (toggleBtn && menu) {
            toggleBtn.addEventListener('click', () => {
                menu.classList.toggle('active');
            });
        }
    }

    renderFooter() {
        if (this.footerContainer) {
            this.footerContainer.innerHTML = FooterView();
        }
    }

    navigateTo(route) {
        if (this.currentRoute === route) return;

        window.history.pushState({ route }, null, `#${route}`);
        this.renderView(route);

        // Close mobile menu if open
        const menu = document.getElementById('navbar-menu');
        if (menu && menu.classList.contains('active')) {
            menu.classList.remove('active');
        }
    }

    renderView(route) {
        this.currentRoute = route;
        const ViewComponent = this.routes[route] || this.routes['home'];

        // Fade out effect
        this.mainContent.style.opacity = '0';

        setTimeout(() => {
            // Render content
            this.mainContent.innerHTML = ViewComponent(ProductModel);

            // Re-attach internal listeners if needed (like buy buttons)
            this.attachViewListeners();

            // Fade in
            this.mainContent.style.opacity = '1';
            window.scrollTo(0, 0);
        }, 200);

        this.updateActiveLink(route);
    }

    updateActiveLink(route) {
        const links = this.navbarContainer.querySelectorAll('.nav-link');
        links.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('data-link') === route) {
                link.classList.add('active');
            }
        });
    }

    attachViewListeners() {
        // Form submit override
        const contactForm = document.getElementById('contact-form');
        if (contactForm) {
            contactForm.addEventListener('submit', (e) => {
                e.preventDefault();
                alert('¡Gracias por contactarnos! Un asesor se comunicará contigo pronto.');
                contactForm.reset();
            });
        }
    }
}

// Inicializar la aplicación
document.addEventListener('DOMContentLoaded', () => {
    new AppController();
});
