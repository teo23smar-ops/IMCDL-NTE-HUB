// DATABASE TÁCTICA DE SINCRONIZACIÓN (IMCDL PROJECT)
const databaseSincro = {
    "NANAMI": {
        tipo: "ÉTER",
        pareja: "SAKIN",
        efecto: "Resonancia de Vacío: Multiplica el daño crítico por 1.5x."
    },
    "MINT": {
        tipo: "VOLTAJE",
        pareja: "NANAMI",
        efecto: "Sobrecarga de Éter: Paraliza a las anomalías durante 3 segundos."
    },
    "SAKIN": {
        tipo: "FUEGO",
        pareja: "SORA",
        efecto: "Torbellino Ígneo: El fuego se extiende a todos los enemigos cercanos."
    },
    "WEI": {
        tipo: "FUEGO",
        pareja: "MINT",
        efecto: "Plasma Térmico: Rompe escudos de clase pesada instantáneamente."
    }
};

// Lógica de detección de clics
document.querySelectorAll('.card-pj').forEach(tarjeta => {
    tarjeta.addEventListener('click', () => {
        // Obtenemos el nombre que escribiste en el <h3> del HTML
        const nombreAgente = tarjeta.querySelector('h3').innerText.toUpperCase();
        const info = databaseSincro[nombreAgente];

        if (info) {
            alert(
                `🔋 SINCRONIZACIÓN ACTIVADA\n` +
                `---------------------------\n` +
                `Agente: ${nombreAgente}\n` +
                `Tipo: ${info.tipo}\n` +
                `Mejor Pareja: ${info.pareja}\n\n` +
                `EFECTO TÁCTICO:\n${info.efecto}`
            );
        } else {
            alert("⚠️ Error: Datos de sincronización no encontrados para este agente.");
        }
    });
});
