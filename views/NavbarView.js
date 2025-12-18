const NavbarView = () => {
    return `
    <nav class="navbar container">
        <div class="logo">
            <span class="logo-eco">Eco</span><span class="logo-pot">Pot</span> <span class="logo-tag">Smart</span>
        </div>
        <button class="navbar-toggle" id="navbar-toggle" aria-label="Abrir menú">
            ☰
        </button>
        <ul class="nav-menu" id="navbar-menu">
            <li><a href="#" class="nav-link active" data-link="home">Inicio</a></li>
            <li><a href="#" class="nav-link" data-link="product">Producto</a></li>
            <li><a href="#" class="nav-link" data-link="pricing">Precios</a></li>
            <li><a href="#" class="nav-link" data-link="sustainability">Sostenibilidad</a></li>
            <li><a href="#" class="nav-link" data-link="contact">Contacto</a></li>
            <li><a href="#" class="btn btn-sm btn-primary nav-cta btn-buy">Comprar Ahora</a></li>
        </ul>
    </nav>
    `;
};


