// Inicializar ScrollTrigger de GSAP
gsap.registerPlugin(ScrollTrigger);
        
gsap.utils.toArray('.panel').forEach(panel => {
    gsap.to(panel, {
        scrollTrigger: {
            trigger: panel,
            start: "top 75%",
            toggleActions: "play none none reverse"
        },
        opacity: 1,
        y: 0,
        duration: 1,
        ease: "power3.out"
    });
});

// Efecto de red de partículas para la portada
const canvas = document.getElementById('particleCanvas');
const ctx = canvas.getContext('2d');
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

window.addEventListener('resize', () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
});

let particles = [];
class Particle {
    constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 2 + 1;
        this.speedX = Math.random() * 1 - 0.5;
        this.speedY = Math.random() * 1 - 0.5;
    }
    update() {
        this.x += this.speedX;
        this.y += this.speedY;
        if(this.x > canvas.width || this.x < 0) this.speedX *= -1;
        if(this.y > canvas.height || this.y < 0) this.speedY *= -1;
    }
    draw() {
        ctx.fillStyle = 'rgba(255,255,255,0.3)';
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
    }
}

for(let i=0; i<50; i++) particles.push(new Particle());

function animate() {
    ctx.clearRect(0,0, canvas.width, canvas.height);
    particles.forEach(p => { p.update(); p.draw(); });
    requestAnimationFrame(animate);
}
animate();

// Animación de KPIs con GSAP 
const kpis = [
    { id: "#kpi-total", valorFinal: 4.22, sufijo: " B" },
    { id: "#kpi-promedio", valorFinal: 1.86, sufijo: " mill." },
    { id: "#kpi-max", valorFinal: 1.06, sufijo: " B" }
];

kpis.forEach(kpi => {
    let contador = { val: 0 };
    gsap.to(contador, {
        val: kpi.valorFinal,
        duration: 2.5,
        ease: "power2.out",
        scrollTrigger: {
            trigger: ".kpi-section",
            start: "top 80%"
        },
        onUpdate: () => {
            document.querySelector(kpi.id).innerHTML = contador.val.toFixed(2) + kpi.sufijo;
        }
    });
});

// Lógica para la barra de progreso
window.addEventListener("scroll", () => {
    const scrollTop = document.documentElement.scrollTop;
    const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrollPercentage = (scrollTop / scrollHeight) * 100;
    document.getElementById("progress-bar").style.width = scrollPercentage + "%";
});

// Función para desplegar información en los KPIs
function toggleKpiInfo(card) {
    const detail = card.querySelector('.kpi-detail');
    // Alternar visualización
    if (detail.style.display === "block") {
        gsap.to(detail, { height: 0, opacity: 0, duration: 0.3, onComplete: () => detail.style.display = "none" });
    } else {
        detail.style.display = "block";
        gsap.fromTo(detail, { height: 0, opacity: 0 }, { height: "auto", opacity: 1, duration: 0.3 });
    }
}

// ==========================================
// NUEVO: Explorador Interactivo de Distritos
// ==========================================
const districtData = [
    { distrito: "028-GUAYAQUIL - MARITIMO", efectivoMonto: 888075218.75, efectivoTramites: 14544, ncMonto: 14815782.33, ncTramites: 1292, insight: "Distrito líder en recaudación marítima nacional. Registra una altísima liquidez con un 98.4% de los fondos recibidos en efectivo directo. El ticket promedio de efectivo es sumamente alto ($61k), consolidando a Guayaquil como el principal puerto del Ecuador." },
    { distrito: "055-QUITO", efectivoMonto: 1288359101.14, efectivoTramites: 21134, ncMonto: 21284240.16, ncTramites: 1983, insight: "Sede de la recaudación aérea y de trámites especiales. Supera a Guayaquil en número total de trámites, manteniendo un flujo de efectivo masivo. El uso de Notas de Crédito es el mayor en valor absoluto ($21.2M), lo que refleja compensaciones fiscales corporativas recurrentes." },
    { distrito: "019-GUAYAQUIL - AEREO", efectivoMonto: 1005941860.83, efectivoTramites: 16698, ncMonto: 15366271.84, ncTramites: 1625, insight: "Concentra el transporte aéreo de carga de alto valor en la costa. Su ticket promedio de efectivo ronda los $60.2k. Presenta una composición balanceada, aportando más de mil millones de dólares a la caja fiscal." },
    { distrito: "073-TULCAN", efectivoMonto: 397090684.12, efectivoTramites: 7458, ncMonto: 4192623.29, ncTramites: 563, insight: "Punto clave de la frontera terrestre norte (con Colombia). Domina el flujo terrestre de mercancías. La tasa de Notas de Crédito es mínima (1.0%), lo que indica que el comercio fronterizo prefiere la liquidación inmediata en efectivo." },
    { distrito: "082-HUAQUILLAS", efectivoMonto: 266535635.60, efectivoTramites: 5451, ncMonto: 6691887.52, ncTramites: 306, insight: "Paso fronterizo sur con Perú. Muestra un comportamiento similar a Tulcán pero con menor volumen total. Sin embargo, destaca un ticket promedio inusualmente elevado en Notas de Crédito ($21.8k), lo que sugiere devoluciones arancelarias localizadas." },
    { distrito: "037-MANTA", efectivoMonto: 144247759.59, efectivoTramites: 3585, ncMonto: 1366194.23, ncTramites: 147, insight: "Puerto secundario en crecimiento logístico. Registra un flujo de efectivo estable con ticket promedio de $40.2k. Se beneficia de aranceles pesqueros y de manufactura." },
    { distrito: "127-LATACUNGA", efectivoMonto: 7670441.69, efectivoTramites: 197, ncMonto: 25168.96, ncTramites: 3, insight: "Distrito aeroportuario secundario. Su nivel transaccional es muy bajo pero su ticket promedio se mantiene competitivo, demostrando que atiende envíos industriales específicos." },
    { distrito: "064-PUERTO BOLIVAR", efectivoMonto: 42250692.49, efectivoTramites: 1130, ncMonto: 360028.38, ncTramites: 31, insight: "Aduana especializada en exportaciones agrícolas (principalmente banano). Su recaudación es moderada dado que gran parte de la fruta goza de beneficios arancelarios." },
    { distrito: "091-CUENCA", efectivoMonto: 56092638.23, efectivoTramites: 1953, ncMonto: 527114.45, ncTramites: 42, insight: "Atiende la importación industrial del austro ecuatoriano. Destaca por tener tickets promedio de efectivo más bajos ($28.7k), lo que implica una mayor cantidad de importaciones medianas y pequeñas." },
    { distrito: "145-CEBAF SAN MIGUEL", efectivoMonto: 7736674.33, efectivoTramites: 277, ncMonto: 455.49, ncTramites: 1, insight: "Centro binacional de atención fronteriza amazónico. Es un distrito marginal en recaudación con operaciones sumamente pequeñas, operando casi al 100% en efectivo." },
    { distrito: "109-LOJA - MACARA", efectivoMonto: 18853276.20, efectivoTramites: 677, ncMonto: 115438.71, ncTramites: 7, insight: "Control fronterizo secundario en el sur del país. Conectividad terrestre de bajo impacto y recaudaciones modestas." },
    { distrito: "046-ESMERALDAS", efectivoMonto: 7945137.22, efectivoTramites: 458, ncMonto: 193899.41, ncTramites: 8, insight: "Puerto norte con potencial subutilizado. Muestra una recaudación baja de $7.9M. Llama la atención que su ticket promedio de Notas de Crédito supera al de Efectivo, debido a compensaciones estatales a petroleras o navieras." },
    { distrito: "136-GERENCIA GENERAL", efectivoMonto: 7763988.71, efectivoTramites: 402, ncMonto: 19208.50, ncTramites: 3, insight: "Sede administrativa central de SENAE. Procesa ajustes e ingresos directos de la administración tributaria." }
];

function initDistrictExplorer() {
    const selector = document.getElementById('district-select');
    if (!selector) return;
    
    // Poblar opciones
    districtData.forEach(d => {
        const opt = document.createElement('option');
        opt.value = d.distrito;
        opt.innerText = d.distrito;
        selector.appendChild(opt);
    });
    
    // Actualizar por primera vez con el primer elemento
    updateDistrictExplorer();
}

function updateDistrictExplorer() {
    const selector = document.getElementById('district-select');
    if (!selector) return;
    
    const selectedName = selector.value;
    const d = districtData.find(item => item.distrito === selectedName);
    if (!d) return;
    
    const totalRecaudado = d.efectivoMonto + d.ncMonto;
    const totalTramites = d.efectivoTramites + d.ncTramites;
    const ticketPromedio = totalRecaudado / totalTramites;
    
    // Formateadores
    const fmtMoney = (val) => new Intl.NumberFormat('es-EC', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(val);
    const fmtNumber = (val) => new Intl.NumberFormat('es-EC').format(val);
    
    document.getElementById('exp-total').innerText = fmtMoney(totalRecaudado);
    document.getElementById('exp-tramites').innerText = fmtNumber(totalTramites);
    document.getElementById('exp-ticket').innerText = fmtMoney(ticketPromedio);
    
    // Calcular porcentajes
    const pctEfectivo = (d.efectivoMonto / totalRecaudado) * 100;
    const pctNc = (d.ncMonto / totalRecaudado) * 100;
    
    document.getElementById('pct-efectivo').innerText = pctEfectivo.toFixed(1) + "%";
    document.getElementById('pct-nc').innerText = pctNc.toFixed(1) + "%";
    
    // Animar las barras de progreso usando GSAP
    gsap.to('#bar-efectivo', { width: pctEfectivo + "%", duration: 0.8, ease: "power2.out" });
    gsap.to('#bar-nc', { width: pctNc + "%", duration: 0.8, ease: "power2.out" });
    
    // Actualizar veredicto
    document.getElementById('explorer-verdict').innerHTML = `<strong>Análisis del Distrito:</strong> ${d.insight}`;
}

// Initialize on DOMContentLoaded
window.addEventListener('DOMContentLoaded', () => {
    initDistrictExplorer();
    runSimulation();
});

// ==========================================
// NUEVO: Simulador de Políticas e Impacto
// ==========================================
const BASE_REVENUE = 4220000000; // $4.22 Billion

function runSimulation() {
    // Inputs
    const tariffAdjust = parseFloat(document.getElementById('sim-tariff').value); // -10% a 20%
    const digitalShare = parseFloat(document.getElementById('sim-digital').value); // -20% a 40%
    const liquidationEff = parseFloat(document.getElementById('sim-liquidation').value); // 0% a 100%
    
    // Actualizar etiquetas en la interfaz
    document.getElementById('val-tariff').innerText = (tariffAdjust >= 0 ? "+" : "") + tariffAdjust.toFixed(1) + "%";
    document.getElementById('val-digital').innerText = (digitalShare >= 0 ? "+" : "") + digitalShare.toFixed(0) + "%";
    document.getElementById('val-liquidation').innerText = liquidationEff.toFixed(0) + "%";
    
    // Cálculos de Simulación
    // 1. Impacto Arancelario:
    const tariffImpact = BASE_REVENUE * (tariffAdjust / 100);
    
    // 2. Impacto Digitalización:
    // Mayor digitalización reduce la evasión y costos de procesamiento en un promedio de $7.5M por 1%
    const digitalImpact = digitalShare * 7500000;
    
    // 3. Impacto Eficiencia en Liquidaciones:
    // En 2025, ineficiencias de liquidación reducen ingresos en 2.46M promedio. Automatizar recupera recursos.
    // Base es 50% de eficiencia.
    const liquidationImpact = (liquidationEff - 50) * 3600000;
    
    // Resultado Total Proyectado
    const simulatedRevenue = BASE_REVENUE + tariffImpact + digitalImpact + liquidationImpact;
    const netChange = simulatedRevenue - BASE_REVENUE;
    
    // Formatear outputs
    const fmtBillions = (val) => "$" + (val / 1000000000).toFixed(3) + " B";
    const fmtMillions = (val) => {
        const valAbs = Math.abs(val);
        const prefix = val >= 0 ? "+" : "-";
        if (valAbs >= 1000000) {
            return prefix + "$" + (valAbs / 1000000).toFixed(2) + " M";
        }
        return prefix + "$" + valAbs.toFixed(0);
    };
    
    // Renderizado
    document.getElementById('sim-total-recaudado').innerText = fmtBillions(simulatedRevenue);
    
    const badge = document.getElementById('sim-diff-badge');
    const badgeValue = document.getElementById('sim-diff-value');
    
    if (netChange === 0) {
        badge.className = "sim-difference-badge";
        badgeValue.innerText = "±$0.00 (Línea Base)";
    } else if (netChange > 0) {
        badge.className = "sim-difference-badge positive";
        badgeValue.innerText = fmtMillions(netChange) + " (Incremento)";
    } else {
        badge.className = "sim-difference-badge negative";
        badgeValue.innerText = fmtMillions(netChange) + " (Pérdida)";
    }
    
    // Renderizado del Status y Análisis
    const statusText = document.getElementById('sim-status');
    const analysisText = document.getElementById('sim-analysis-text');
    
    let statusClass = "warning";
    let statusLabel = "Estable";
    let analysisMsg = "";
    
    if (netChange > 200000000) {
        statusClass = "success";
        statusLabel = "Crecimiento Exponencial";
        analysisMsg = `El incremento proyectado supera los 200 millones debido al aumento arancelario y a una digitalización récord. Se recomienda asegurar infraestructura de servidores para evitar cuellos de botella por transacciones electrónicas masivas.`;
    } else if (netChange > 50000000) {
        statusClass = "success";
        statusLabel = "Crecimiento Moderado";
        analysisMsg = `Se observa una tendencia favorable en los ingresos. La automatización de liquidaciones y la mayor penetración de canales virtuales compensan posibles contracciones del comercio internacional.`;
    } else if (netChange >= -50000000) {
        statusClass = "warning";
        statusLabel = "Estable";
        analysisMsg = `El sistema se mantiene operando dentro de rangos normales de tolerancia fiscal. Las fluctuaciones en el comercio son contenidas gracias al mantenimiento de los canales tradicionales y digitales.`;
    } else if (netChange >= -200000000) {
        statusClass = "danger";
        statusLabel = "Déficit Moderado";
        analysisMsg = `Alerta de contracción económica. La caída en las tasas arancelarias o un retroceso hacia trámites en ventanilla física erosionan la base tributaria aduanera de forma constante.`;
    } else {
        statusClass = "danger";
        statusLabel = "Déficit Crítico";
        analysisMsg = `Peligro fiscal. La reducción drástica de aranceles combinada con ineficiencias críticas de fiscalización en liquidaciones adicionales amenazan la liquidez del SENAE, con pérdidas de cientos de millones.`;
    }
    
    statusText.className = "sim-status-indicator " + statusClass;
    statusText.innerText = "Estado: " + statusLabel;
    analysisText.innerText = analysisMsg;
}

// ==========================================
// NUEVO: Navegación de Secciones y Desplazamiento
// ==========================================
const sections = document.querySelectorAll('section.panel');
const navDots = document.querySelectorAll('.nav-dot');

// Desplazamiento suave al hacer clic en los puntos de navegación
navDots.forEach(dot => {
    dot.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = dot.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        if (targetSection) {
            targetSection.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

// Activar punto de navegación según la sección visible
window.addEventListener('scroll', () => {
    let currentSectionId = '';
    
    sections.forEach(sec => {
        const rect = sec.getBoundingClientRect();
        if (rect.top <= window.innerHeight / 2 && rect.bottom >= window.innerHeight / 2) {
            currentSectionId = sec.getAttribute('id');
        }
    });
    
    if (currentSectionId) {
        navDots.forEach(dot => {
            if (dot.getAttribute('href') === `#${currentSectionId}`) {
                dot.classList.add('active');
            } else {
                dot.classList.remove('active');
            }
        });
    }
});

// Desplazamiento por flechas (Sección anterior / siguiente)
function scrollSection(direction) {
    const activeDot = document.querySelector('.nav-dot.active');
    if (!activeDot) return;
    
    const dotsArray = Array.from(navDots);
    const currentIndex = dotsArray.indexOf(activeDot);
    const nextIndex = currentIndex + direction;
    
    if (nextIndex >= 0 && nextIndex < dotsArray.length) {
        const targetId = dotsArray[nextIndex].getAttribute('href');
        const targetSection = document.querySelector(targetId);
        if (targetSection) {
            targetSection.scrollIntoView({ behavior: 'smooth' });
        }
    }
}