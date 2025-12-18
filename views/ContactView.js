const ContactView = () => {
    return `
    <section class="section-page container">
        <div class="contact-wrapper">
            <div class="contact-info">
                <h2>Contáctanos</h2>
                <p>¿Tienes dudas sobre qué EcoPot es ideal para ti? ¿Necesitas soporte técnico? Estamos aquí para ayudar.</p>
                
                <div class="info-item">
                    <b>Ventas y Distribución</b>
                    <p>ventas@ecopotsmart.pe</p>
                </div>
                <div class="info-item">
                    <b>Soporte Técnico</b>
                    <p>soporte@ecopotsmart.pe</p>
                </div>
            </div>

            <form class="contact-form card" id="contact-form">
                <h3>Envíanos un mensaje</h3>
                <div class="form-group">
                    <label for="name">Nombre Completo</label>
                    <input type="text" id="name" required placeholder="Juan Pérez">
                </div>
                <div class="form-group">
                    <label for="email">Correo Electrónico</label>
                    <input type="email" id="email" required placeholder="juan@ejemplo.com">
                </div>
                <div class="form-group">
                    <label for="subject">Asunto</label>
                    <select id="subject">
                        <option value="sales">Información de Ventas</option>
                        <option value="support">Soporte Técnico</option>
                        <option value="other">Otro</option>
                    </select>
                </div>
                <div class="form-group">
                    <label for="message">Mensaje</label>
                    <textarea id="message" rows="4" required placeholder="Escribe tu consulta aquí..."></textarea>
                </div>
                <button type="submit" class="btn btn-primary btn-block">Enviar Mensaje</button>
            </form>
        </div>
    </section>
    `;
};


