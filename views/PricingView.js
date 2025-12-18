const PricingView = (product) => {
    return `
    <section class="section-page container">
        <div class="section-header">
            <h2>Elige tu EcoPot</h2>
            <p>Soluciones adaptadas a cada tipo de jardinero.</p>
        </div>

        <div class="pricing-container">
            ${product.versions.map(version => `
                <div class="pricing-card ${version.name.includes('Smart') ? 'featured' : ''}">
                    ${version.name.includes('Smart') ? '<div class="popular-tag">Más Popular</div>' : ''}
                    <h3 class="plan-name">${version.name}</h3>
                    <div class="price-tag">
                        <span class="currency">S/</span>
                        <span class="amount">${version.price.toFixed(2)}</span>
                    </div>
                    <ul class="features-list">
                        ${version.features.map(feature => `<li>✓ ${feature}</li>`).join('')}
                    </ul>
                    <button class="btn ${version.name.includes('Smart') ? 'btn-primary' : 'btn-outline'} btn-buy">
                        Seleccionar
                    </button>
                </div>
            `).join('')}
        </div>
    </section>
    `;
};


