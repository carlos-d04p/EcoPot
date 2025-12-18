const ProductModel = {
    name: "EcoPot Smart",
    slogan: "Automatización y cuidado de plantas",
    price: 144.90,
    currency: "S/",
    description: "Sistema de riego automatizado que optimiza el uso del agua y garantiza la salud de tus plantas.",
    features: [
        "Sensores capacitivos de humedad (no se corroen)",
        "Microcontrolador ESP32 de bajo consumo",
        "Bomba sumergible silenciosa",
        "Ahorro de agua del 20-40%"
    ],
    versions: [
        {
            name: "Básica",
            price: 89.90,
            features: ["Sensor de humedad", "Riego automático", "Indicador LED"]
        },
        {
            name: "Smart (Recomendada)",
            price: 144.90,
            features: ["Conexión WiFi", "App Móvil", "Estadísticas de riego", "Sensores premium"]
        }
    ]
};
