const ProductView = (product) => {
    return `
    <section class="section-page container">
        <div class="section-header">
            <h2>Tecnología al servicio de la naturaleza</h2>
            <p>Descubre lo que hace a EcoPot Smart único en el mercado.</p>
        </div>
        
        <div class="specs-grid">
            <div class="spec-card">
                <div class="spec-icon">
                    <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="var(--color-primary)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 22h20"/><path d="M2 15h20"/><path d="M5 5h14"/><path d="M5 8h14"/></svg>
                </div>
                <h3>Sensores Capacitivos</h3>
                <p>A diferencia de los sensores resistivos, nuestros sensores capacitivos no se corroen con el tiempo, garantizando lecturas precisas por años.</p>
            </div>
            
            <div class="spec-card">
                <div class="spec-icon">
                    <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="var(--color-accent-orange)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="20" height="20" rx="2" ry="2"/><line x1="2" y1="12" x2="22" y2="12"/><line x1="12" y1="2" x2="12" y2="22"/><circle cx="12" cy="12" r="3"/></svg>
                </div>
                <h3>Microcontrolador ESP32</h3>
                <p>El cerebro del sistema. Potente, eficiente y con conectividad WiFi/Bluetooth dual para una integración perfecta con tu hogar inteligente.</p>
            </div>
            
            <div class="spec-card">
                <div class="spec-icon">
                    <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#2196F3" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"/></svg>
                </div>
                <h3>Bomba Sumergible</h3>
                <p>Operación ultra silenciosa y eficiente. Diseñada para micro-riego preciso sin desperdiciar una sola gota.</p>
            </div>
            
            <div class="spec-card">
                <div class="spec-icon">
                    <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="var(--color-primary)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"/><polyline points="16 6 12 2 8 6"/><line x1="12" y1="2" x2="12" y2="15"/></svg>
                </div>
                <h3>Eficiencia Hídrica</h3>
                <p>Logra un ahorro de agua del 20-40% comparado con el riego manual tradicional, entregando agua solo cuando la planta lo necesita.</p>
            </div>
        </div>

        <div class="tech-deep-dive">
            <div class="tech-text">
                <h3>¿Cómo funciona?</h3>
                <ol class="tech-steps">
                    <li>El sensor monitorea la humedad del suelo en tiempo real.</li>
                    <li>Si la humedad cae por debajo del umbral configurado, el ESP32 activa la bomba.</li>
                    <li>Se libera la cantidad exacta de agua necesaria.</li>
                    <li>Recibes una notificación en tu celular (Versión Smart).</li>
                </ol>
            </div>
        </div>
    </section>
    `;
};


