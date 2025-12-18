const HomeView = (product) => {
    return `
    <section class="hero-section">
        <div class="container hero-content">
            <div class="hero-text">
                <span class="badge">Nuevo Lanzamiento</span>
                <h1>${product.name}: <br/>${product.slogan}</h1>
                <p class="hero-description">
                    Dale vida a tu jardín con la tecnología que tus plantas merecen. 
                    <strong>EcoPot Smart</strong> no es solo una maceta, es un asistente personal de jardinería que asegura el nivel perfecto de humedad, 
                    ayudándote a ahorrar hasta un 40% de agua.
                </p>
                <p class="hero-subtext" style="font-size: 0.95rem; margin-bottom: 2rem; color: #555;">
                    Olvídate de regar en exceso o de que se sequen tus plantas favoritas. 
                    Disfruta de más tiempo libre y un hogar más verde y vibrante.
                </p>
                <div class="hero-buttons">
                    <button class="btn btn-primary btn-buy">Comprar por ${product.currency} ${product.price}</button>
                    <a href="#" class="btn btn-outline" data-link="product" onclick="document.querySelector('[data-link=product]').click()">Ver Detalles</a>
                </div>
            </div>
            <div class="hero-image-container">
                <!-- Placeholder para imagen de producto. Usamos un div decorativo por ahora -->
                <div class="product-mockup">
                    <div class="plant-pot">
                        <div class="sensor-indicator"></div>
                    </div>
                </div>
            </div>
        </div>
        <div class="features-preview container">
            <div class="feature-card-mini">
                <div class="icon">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="color: #2196F3;"><path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"/></svg>
                </div>
                <b>Ahorro de Agua</b>
            </div>
            <div class="feature-card-mini">
                <div class="icon">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="color: #4CAF50;"><rect x="5" y="2" width="14" height="20" rx="2" ry="2"/><line x1="12" y1="18" x2="12.01" y2="18"/></svg>
                </div>
                <b>Monitoreo App</b>
            </div>
            <div class="feature-card-mini">
                <div class="icon">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="color: #8BC34A;"><path d="M7 20h10"/><path d="M10 20c5.5-2.5.8-6.4 3-10"/><path d="M9.5 9.4c1.1.8 1.8 2.2 2.3 3.7-2 .5-3.7-.5-4.5-2 .4-1.5 1.2-2.3 2.2-1.7z"/><path d="M14.1 6a7 7 0 0 0-1.1 4c1.9-.1 3.3-.6 4.3-1.4 1-1 .9-2.5 0-3.3-1.1-1.2-2.7-.4-3.2.7z"/></svg>
                </div>
                <b>Salud Vegetal</b>
            </div>
        </div>
    </section>
    
    <section class="home-details-section" style="padding: 4rem 0; background-color: #fff;">
        <div class="container">
            <div class="section-header" style="margin-bottom: 3rem;">
                <h2>¿Por qué tu hogar necesita EcoPot Smart?</h2>
                <p>La jardinería moderna no debería ser complicada ni consumir mucho tiempo.</p>
            </div>
            
            <div class="details-content" style="display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 3rem; align-items: center;">
                <div class="detail-text">
                    <h3 style="color: var(--color-primary-dark); margin-bottom: 1rem;">El problema del riego tradicional</h3>
                    <p style="margin-bottom: 1.5rem;">
                        ¿Sabías que la causa número uno de muerte en plantas domésticas es el riego incorrecto? 
                        A menudo regamos demasiado, pudriendo las raíces, o muy poco, secando la planta. 
                        Además, los métodos tradicionales desperdician agua valiosa por escorrentía.
                    </p>
                    
                    <h3 style="color: var(--color-primary); margin-bottom: 1rem;">La solución inteligente</h3>
                    <p>
                        <strong>EcoPot Smart</strong> elimina las conjeturas. Sus sensores monitorean el sustrato 24/7. 
                        Cuando tu planta tiene sed, nuestro sistema le da exactamente lo que necesita, gota a gota. 
                        Resultado: plantas más frondosas, flores más duraderas y cero preocupaciones para ti, incluso cuando viajas.
                    </p>
                    <ul style="margin-top: 1rem; list-style: none;">
                        <li style="margin-bottom: 0.5rem; display: flex; align-items: center; gap: 0.5rem;">
                            <span style="color: var(--color-primary);">✓</span> Ideal para personas con agendas ocupadas.
                        </li>
                        <li style="margin-bottom: 0.5rem; display: flex; align-items: center; gap: 0.5rem;">
                            <span style="color: var(--color-primary);">✓</span> Perfecto para vacaciones y viajes largos.
                        </li>
                        <li style="margin-bottom: 0.5rem; display: flex; align-items: center; gap: 0.5rem;">
                            <span style="color: var(--color-primary);">✓</span> Tecnología amigable con el medio ambiente.
                        </li>
                    </ul>
                </div>
                <div class="detail-image" style="background-color: var(--color-bg-light); padding: 2rem; border-radius: 20px; text-align: center; display: flex; align-items: center; justify-content: center;">
                   <img src="public/assets/plant-happy.png" alt="Planta Feliz" style="max-width: 100%; opacity: 0.8; display: none;"> <!-- Placeholder si hubiera imagen -->
                   <div style="font-size: 8rem; color: var(--color-primary);">
                       <svg xmlns="http://www.w3.org/2000/svg" width="128" height="128" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
                   </div>
                </div>
            </div>
        </div>
    </section>

    <!-- Testimonials Marquee -->
    <section class="testimonials-section">
        <div class="container text-center" style="margin-bottom: 3rem; text-align: center;">
            <h2>Lo que dicen nuestros Eco-Lovers</h2>
            <p>Únete a la comunidad que está revolucionando la jardinería urbana.</p>
        </div>
        
        <div class="marquee-container">
            <div class="marquee-track">
                <!-- Tarjeta 1 -->
                <div class="testimonial-card">
                    <div class="stars" style="color: var(--color-accent); display: flex; gap: 2px;">
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="currentColor" stroke="none"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="currentColor" stroke="none"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="currentColor" stroke="none"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="currentColor" stroke="none"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="currentColor" stroke="none"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
                    </div>
                    <p class="comment">"Desde que uso EcoPot, mis helechos nunca han estado tan verdes. ¡Es magia pura!"</p>
                    <div class="user-info">
                        <strong>María G.</strong>
                        <span>Cliente Verificado</span>
                    </div>
                </div>
                <!-- Tarjeta 2 -->
                <div class="testimonial-card">
                    <div class="stars" style="color: var(--color-accent); display: flex; gap: 2px;">
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="currentColor" stroke="none"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="currentColor" stroke="none"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="currentColor" stroke="none"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="currentColor" stroke="none"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="currentColor" stroke="none"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
                    </div>
                    <p class="comment">"Me fui de viaje 2 semanas y mis plantas estaban perfectas al volver. 10/10."</p>
                    <div class="user-info">
                        <strong>Carlos R.</strong>
                        <span>Viajero Frecuente</span>
                    </div>
                </div>
                <!-- Tarjeta 3 -->
                <div class="testimonial-card">
                    <div class="stars">⭐⭐⭐⭐</div>
                    <p class="comment">"El diseño es hermoso y la app es muy fácil de usar. Recomendado."</p>
                    <div class="user-info">
                        <strong>Ana P.</strong>
                        <span>Diseñadora</span>
                    </div>
                </div>
                <!-- Tarjeta 4 -->
                <div class="testimonial-card">
                    <div class="stars" style="color: var(--color-accent); display: flex; gap: 2px;">
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="currentColor" stroke="none"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="currentColor" stroke="none"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="currentColor" stroke="none"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="currentColor" stroke="none"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="currentColor" stroke="none"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
                    </div>
                    <p class="comment">"Ahorro agua y tiempo. La mejor inversión para mi terraza."</p>
                    <div class="user-info">
                        <strong>Luis M.</strong>
                        <span>Eco-Friendly</span>
                    </div>
                </div>
                <!-- Repetición para efecto infinito (Duplicados) -->
                <div class="testimonial-card">
                    <div class="stars" style="color: var(--color-accent); display: flex; gap: 2px;">
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="currentColor" stroke="none"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="currentColor" stroke="none"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="currentColor" stroke="none"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="currentColor" stroke="none"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="currentColor" stroke="none"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
                    </div>
                    <p class="comment">"Desde que uso EcoPot, mis helechos nunca han estado tan verdes. ¡Es magia pura!"</p>
                    <div class="user-info">
                        <strong>María G.</strong>
                        <span>Cliente Verificado</span>
                    </div>
                </div>
                <div class="testimonial-card">
                    <div class="stars" style="color: var(--color-accent); display: flex; gap: 2px;">
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="currentColor" stroke="none"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="currentColor" stroke="none"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="currentColor" stroke="none"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="currentColor" stroke="none"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="currentColor" stroke="none"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
                    </div>
                    <p class="comment">"Me fui de viaje 2 semanas y mis plantas estaban perfectas al volver. 10/10."</p>
                    <div class="user-info">
                        <strong>Carlos R.</strong>
                        <span>Viajero Frecuente</span>
                    </div>
                </div>
                 <div class="testimonial-card">
                    <div class="stars">⭐⭐⭐⭐</div>
                    <p class="comment">"El diseño es hermoso y la app es muy fácil de usar. Recomendado."</p>
                    <div class="user-info">
                        <strong>Ana P.</strong>
                        <span>Diseñadora</span>
                    </div>
                </div>
            </div>
        </div>
    </section>
    `;
};


