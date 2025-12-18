const SustainabilityView = () => {
    return `
    <section class="section-page container">
        <div class="section-header" style="text-align: center; margin-bottom: 4rem;">
            <span class="badge" style="background: var(--color-primary-light); color: var(--color-primary-dark);">Misión 2030</span>
            <h2 style="font-size: 3rem; margin-top: 1rem;">Tecnología que Ama al Planeta</h2>
            <p style="font-size: 1.2rem; max-width: 700px; margin: 0 auto;">
                No solo cultivamos plantas, cultivamos un futuro sostenible. Cada EcoPot está diseñado para reducir, reutilizar y regenerar.
            </p>
        </div>

        <div class="sustainability-grid" style="display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 2rem; margin-bottom: 4rem;">
            <!-- Card 1: Agua -->
            <div class="eco-card" style="background: white; padding: 2rem; border-radius: 20px; box-shadow: var(--shadow-soft); border-top: 6px solid #2196F3; text-align: center;">
                <div style="font-size: 4rem; margin-bottom: 1rem;">
                    <svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="#2196F3" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"/></svg>
                </div>
                <h3 style="color: #2196F3;">Ahorro Hídrico</h3>
                <div class="stat-circle" style="width: 120px; height: 120px; border-radius: 50%; border: 10px solid #E3F2FD; margin: 1.5rem auto; display: flex; align-items: center; justify-content: center; position: relative;">
                    <span style="font-size: 2rem; font-weight: bold; color: #2196F3;">40%</span>
                    <svg style="position: absolute; top: -10px; left: -10px; width: 120px; height: 120px; transform: rotate(-90deg);">
                        <circle cx="60" cy="60" r="50" fill="none" stroke="#2196F3" stroke-width="10" stroke-dasharray="314" stroke-dashoffset="188" />
                    </svg>
                </div>
                <p>Menos consumo de agua comparado con riego manual gracias a la precisión por goteo.</p>
            </div>

            <!-- Card 2: Materiales -->
            <div class="eco-card" style="background: white; padding: 2rem; border-radius: 20px; box-shadow: var(--shadow-soft); border-top: 6px solid var(--color-primary); text-align: center;">
                <div style="font-size: 4rem; margin-bottom: 1rem;">
                    <svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="var(--color-primary)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/></svg>
                </div>
                <h3 style="color: var(--color-primary);">Materiales</h3>
                <div class="stat-circle" style="width: 120px; height: 120px; border-radius: 50%; border: 10px solid #E8F5E9; margin: 1.5rem auto; display: flex; align-items: center; justify-content: center; position: relative;">
                    <span style="font-size: 2rem; font-weight: bold; color: var(--color-primary);">100%</span>
                </div>
                <p>Polímeros reciclados de alta densidad y componentes electrónicos libres de plomo (RoHS).</p>
            </div>

            <!-- Card 3: Energía -->
            <div class="eco-card" style="background: white; padding: 2rem; border-radius: 20px; box-shadow: var(--shadow-soft); border-top: 6px solid var(--color-accent-orange); text-align: center;">
                <div style="font-size: 4rem; margin-bottom: 1rem;">
                    <svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="var(--color-accent-orange)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>
                </div>
                <h3 style="color: var(--color-accent-orange);">Eficiencia</h3>
                <div style="margin: 2rem 0;">
                    <div style="background: #FFF3E0; height: 20px; border-radius: 10px; overflow: hidden;">
                        <div style="width: 95%; background: var(--color-accent-orange); height: 100%;"></div>
                    </div>
                    <p style="margin-top: 0.5rem; font-weight: bold; color: var(--color-accent-orange);">Ultra Bajo Consumo</p>
                </div>
                <p>El microcontrolador entra en modo "Deep Sleep" consumiendo apenas microamperios.</p>
            </div>
        </div>

        <article class="eco-manifesto" style="background: var(--color-primary-dark); color: white; padding: 3rem; border-radius: 30px; position: relative; overflow: hidden;">
            <div style="position: relative; z-index: 2;">
                <h3 style="color: var(--color-accent); font-size: 2rem; margin-bottom: 1.5rem;">Nuestro Compromiso Circular</h3>
                <p style="font-size: 1.1rem; margin-bottom: 1rem; color: white;">
                    El ciclo de vida de EcoPot está pensado para no dejar huella. Ofrecemos un programa de <strong>retoma de dispositivos antiguos</strong> para reciclar sus componentes electrónicos y plásticos.
                </p>
                <p style="font-size: 1.1rem; color: white;">
                    Porque la tecnología más avanzada es aquella que permite que la naturaleza siga su curso.
                </p>
            </div>
            <div style="position: absolute; right: -50px; bottom: -50px; font-size: 15rem; opacity: 0.2; color: white;">
                <svg xmlns="http://www.w3.org/2000/svg" width="256" height="256" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>
            </div>
        </article>
    </section>
    `;
};


