// 6. Datos ficticios: 4 de Ingeniería de Sistemas y 4 de Ingeniería Mecatrónica
const ofertasLaborales = [
  // --- INGENIERÍA DE SISTEMAS (4) ---
  {
    id: 1,
    titulo: "Desarrollador Full Stack Junior",
    carrera: "Ingeniería de Sistemas",
    empresa: "TechNova Solutions",
    ubicacion: "Lima (Híbrido)",
    experiencia: "1-2",
    experienciaTexto: "1 a 2 años",
    salario: "S/ 3,800 - S/ 4,500",
    descripcion: "Buscamos un desarrollador apasionado por crear aplicaciones web escalables y APIs RESTful modernas para clientes del sector fintech.",
    requerimientos: [
      "Egresado o bachiller en Ingeniería de Sistemas o afines.",
      "Conocimientos sólidos en JavaScript (ES6+), React y Node.js.",
      "Manejo de bases de datos relacionales (PostgreSQL o MySQL).",
      "Experiencia básica con control de versiones usando Git y GitHub.",
      "Capacidad para trabajar bajo metodologías ágiles (Scrum)."
    ]
  },
  {
    id: 2,
    titulo: "Ingeniero DevOps & Cloud",
    carrera: "Ingeniería de Sistemas",
    empresa: "NubeAndina Corp",
    ubicacion: "Remoto",
    experiencia: "3+",
    experienciaTexto: "3+ años",
    salario: "S/ 6,500 - S/ 8,000",
    descripcion: "Encargado de automatizar despliegues, gestionar infraestructura como código y asegurar la alta disponibilidad de nuestros microservicios.",
    requerimientos: [
      "Título profesional en Ingeniería de Sistemas o Ciencias de la Computación.",
      "Experiencia comprobada administrando servicios en AWS o Azure.",
      "Dominio de contenedores con Docker y orquestación con Kubernetes.",
      "Configuración de pipelines CI/CD (GitHub Actions, Jenkins o GitLab CI)."
    ]
  },
  {
    id: 3,
    titulo: "Analista de Ciberseguridad SOC",
    carrera: "Ingeniería de Sistemas",
    empresa: "SecureNet Perú",
    ubicacion: "Lima (Presencial)",
    experiencia: "1-2",
    experienciaTexto: "1 a 2 años",
    salario: "S/ 4,200 - S/ 5,000",
    descripcion: "Monitoreo continuo de incidentes de seguridad, análisis de vulnerabilidades y respuesta temprana ante amenazas informáticas.",
    requerimientos: [
      "Bachiller en Ingeniería de Sistemas, Redes o Seguridad Informática.",
      "Conocimiento de herramientas SIEM, firewalls y análisis de tráfico.",
      "Comprensión de estándares ISO 27001 y marco NIST.",
      "Habilidad para documentar reportes técnicos de incidentes."
    ]
  },
  {
    id: 4,
    titulo: "Practicante Pre-Profesional de Data & BI",
    carrera: "Ingeniería de Sistemas",
    empresa: "RetailData Group",
    ubicacion: "Arequipa (Híbrido)",
    experiencia: "0",
    experienciaTexto: "Sin experiencia",
    salario: "S/ 1,500",
    descripcion: "Apoyo en la extracción, limpieza y visualización de datos comerciales para optimizar la toma de decisiones gerenciales.",
    requerimientos: [
      "Estudiante de los últimos ciclos de Ingeniería de Sistemas.",
      "Conocimiento intermedio de consultas SQL y Excel avanzado.",
      "Nociones de Power BI o Tableau para creación de dashboards.",
      "Interés por aprender Python aplicado al análisis de datos."
    ]
  },

  // --- INGENIERÍA MECATRÓNICA (4) ---
  {
    id: 5,
    titulo: "Ingeniero de Automatización Industrial",
    carrera: "Ingeniería Mecatrónica",
    empresa: "AutoControl SAC",
    ubicacion: "Lima (Presencial)",
    experiencia: "3+",
    experienciaTexto: "3+ años",
    salario: "S/ 5,800 - S/ 7,200",
    descripcion: "Diseño, programación y puesta en marcha de sistemas automatizados para líneas de producción en la industria alimentaria.",
    requerimientos: [
      "Titulado en Ingeniería Mecatrónica o Ingeniería Electrónica.",
      "Programación avanzada de PLCs Siemens (TIA Portal) y Allen-Bradley.",
      "Diseño e integración de paneles HMI y redes industriales Profinet.",
      "Lectura e interpretación de planos eléctricos y neumáticos.",
      "Disponibilidad para viajar ocasionalmente a plantas industriales."
    ]
  },
  {
    id: 6,
    titulo: "Especialista en Robótica y Visión Artificial",
    carrera: "Ingeniería Mecatrónica",
    empresa: "RobotiX Lab",
    ubicacion: "Trujillo (Presencial)",
    experiencia: "1-2",
    experienciaTexto: "1 a 2 años",
    salario: "S/ 4,500 - S/ 5,500",
    descripcion: "Desarrollo de celdas robotizadas y sistemas de inspección de calidad mediante cámaras industriales y algoritmos de visión.",
    requerimientos: [
      "Bachiller o titulado en Ingeniería Mecatrónica.",
      "Experiencia programando brazos robóticos (ABB, KUKA o Fanuc).",
      "Conocimientos en Python/C++ y librerías como OpenCV.",
      "Modelado mecánico 3D en SolidWorks o Inventor."
    ]
  },
  {
    id: 7,
    titulo: "Ingeniero de Diseño Mecánico y CAD",
    carrera: "Ingeniería Mecatrónica",
    empresa: "MetalMecánica del Sur",
    ubicacion: "Arequipa (Híbrido)",
    experiencia: "1-2",
    experienciaTexto: "1 a 2 años",
    salario: "S/ 3,900 - S/ 4,600",
    descripcion: "Modelado de piezas, ensamblajes y mecanismos electromecánicos para maquinaria minera y agrícola.",
    requerimientos: [
      "Egresado o bachiller en Ingeniería Mecatrónica o Mecánica.",
      "Dominio experto de SolidWorks y simulación básica por elementos finitos (FEA).",
      "Conocimiento de tolerancias geométricas (GD&T) y procesos de manufactura.",
      "Capacidad para elaborar listas de materiales (BOM) y planos de taller."
    ]
  },
  {
    id: 8,
    titulo: "Practicante de IoT y Sistemas Embebidos",
    carrera: "Ingeniería Mecatrónica",
    empresa: "SmartAgro Tech",
    ubicacion: "Remoto",
    experiencia: "0",
    experienciaTexto: "Sin experiencia",
    salario: "S/ 1,400",
    descripcion: "Prototipado de nodos sensores inalámbricos para telemetría agrícola y monitoreo remoto de variables ambientales.",
    requerimientos: [
      "Estudiante de 8vo ciclo en adelante de Ingeniería Mecatrónica.",
      "Programación de microcontroladores ESP32, STM32 o Arduino en C/C++.",
      "Conocimiento de protocolos de comunicación (MQTT, LoRaWAN, I2C, SPI).",
      "Diseño básico de circuitos impresos (PCB) en KiCad o EasyEDA."
    ]
  }
];

// Estado de la aplicación (recuperando favoritos y postulaciones de localStorage)
let guardadosIds = JSON.parse(localStorage.getItem("proexp_guardados")) || [];
let postuladosIds = JSON.parse(localStorage.getItem("proexp_postulados")) || [];
let vistaActual = "ofertas"; // 'ofertas' | 'guardados' | 'ayuda'

// Referencias al DOM
const contenedorOfertas = document.getElementById("contenedor-ofertas");
const inputPuesto = document.getElementById("input-puesto");
const inputLugar = document.getElementById("input-lugar");
const selectExperiencia = document.getElementById("select-experiencia");
const contadorGuardados = document.getElementById("contador-guardados");
const tituloVista = document.getElementById("titulo-vista");
const subtituloVista = document.getElementById("subtitulo-vista");
const seccionBuscador = document.getElementById("seccion-buscador");
const vistaAyuda = document.getElementById("vista-ayuda");
const navLinks = document.querySelectorAll(".nav-link");

// Inicializar
function init() {
  actualizarContador();
  renderizarOfertas();
  configurarEventos();
}

// Actualizar el número en el navbar
function actualizarContador() {
  contadorGuardados.textContent = guardadosIds.length;
}

// Guardar o quitar de favoritos
function toggleGuardado(id) {
  if (guardadosIds.includes(id)) {
    guardadosIds = guardadosIds.filter(item => item !== id);
  } else {
    guardadosIds.push(id);
  }
  localStorage.setItem("proexp_guardados", JSON.stringify(guardadosIds));
  actualizarContador();
  renderizarOfertas();
}

// Simular postulación
function postularOferta(id) {
  if (!postuladosIds.includes(id)) {
    postuladosIds.push(id);
    localStorage.setItem("proexp_postulados", JSON.stringify(postuladosIds));
    renderizarOfertas();
  }
}

// Filtrar y pintar tarjetas
function renderizarOfertas() {
  if (vistaActual === "ayuda") return;

  const textoPuesto = inputPuesto.value.toLowerCase().trim();
  const textoLugar = inputLugar.value.toLowerCase().trim();
  const filtroExp = selectExperiencia.value;

  // Base de datos según la pestaña activa
  let listaBase = vistaActual === "guardados"
    ? ofertasLaborales.filter(oferta => guardadosIds.includes(oferta.id))
    : ofertasLaborales;

  // Aplicar filtros del buscador
  const ofertasFiltradas = listaBase.filter(oferta => {
    const coincidePuesto = 
      oferta.titulo.toLowerCase().includes(textoPuesto) ||
      oferta.carrera.toLowerCase().includes(textoPuesto) ||
      oferta.descripcion.toLowerCase().includes(textoPuesto);

    const coincideLugar = oferta.ubicacion.toLowerCase().includes(textoLugar);
    const coincideExp = filtroExp === "todos" || oferta.experiencia === filtroExp;

    return coincidePuesto && coincideLugar && coincideExp;
  });

  // Limpiar contenedor
  contenedorOfertas.innerHTML = "";

  // Mensaje si no hay resultados
  if (ofertasFiltradas.length === 0) {
    const mensaje = vistaActual === "guardados"
      ? "Aún no tienes ofertas guardadas. Haz clic en la estrella de cualquier empleo para guardarlo aquí."
      : "No se encontraron ofertas con esos criterios de búsqueda.";
    contenedorOfertas.innerHTML = `<div class="mensaje-vacio"><p>${mensaje}</p></div>`;
    return;
  }

  // Generar HTML de cada tarjeta
  ofertasFiltradas.forEach(oferta => {
    const esGuardado = guardadosIds.includes(oferta.id);
    const esPostulado = postuladosIds.includes(oferta.id);

    const card = document.createElement("article");
    card.className = "card-empleo";

    card.innerHTML = `
      <div>
        <button 
          class="btn-estrella ${esGuardado ? "guardado" : ""}" 
          title="${esGuardado ? "Quitar de guardados" : "Guardar oferta"}"
          onclick="toggleGuardado(${oferta.id})"
        >
          ${esGuardado ? "★" : "☆"}
        </button>

        <span class="etiqueta-carrera">${oferta.carrera}</span>
        <h2 class="card-titulo">${oferta.titulo}</h2>
        
        <div class="card-meta">
          <span>🏢 ${oferta.empresa}</span>
          <span>📍 ${oferta.ubicacion}</span>
          <span>💼 ${oferta.experienciaTexto}</span>
        </div>

        <p class="card-descripcion">${oferta.descripcion}</p>

        <ul class="card-requerimientos">
          ${oferta.requerimientos.map(req => `<li>${req}</li>`).join("")}
        </ul>
      </div>

      <div class="card-footer">
        <span class="salario">${oferta.salario}</span>
        <button 
          class="btn-postular ${esPostulado ? "postulado" : ""}" 
          onclick="postularOferta(${oferta.id})"
          ${esPostulado ? "disabled" : ""}
        >
          ${esPostulado ? "✓ Postulado" : "Postular"}
        </button>
      </div>
    `;

    contenedorOfertas.appendChild(card);
  });
}

// Cambiar entre Inicio / Ofertas Lab / Ayuda / Guardados
function cambiarVista(nuevaVista) {
  vistaActual = nuevaVista;

  navLinks.forEach(link => {
    link.classList.remove("activo");
    if (link.dataset.vista === nuevaVista) {
      link.classList.add("activo");
    }
  });

  if (nuevaVista === "ayuda") {
    seccionBuscador.classList.add("oculto");
    contenedorOfertas.classList.add("oculto");
    vistaAyuda.classList.remove("oculto");
    tituloVista.textContent = "Ayuda y Soporte";
    subtituloVista.textContent = "Resuelve tus dudas sobre cómo usar ProExp";
  } else {
    seccionBuscador.classList.remove("oculto");
    contenedorOfertas.classList.remove("oculto");
    vistaAyuda.classList.add("oculto");

    if (nuevaVista === "guardados") {
      tituloVista.textContent = "Mis Ofertas Guardadas";
      subtituloVista.textContent = "Empleos que marcaste con estrella para revisar más tarde";
    } else {
      tituloVista.textContent = "Ofertas Laborales Disponibles";
      subtituloVista.textContent = "Explora oportunidades en Ingeniería de Sistemas e Ingeniería Mecatrónica";
    }

    renderizarOfertas();
  }
}

// Eventos de filtros y navegación
function configurarEventos() {
  inputPuesto.addEventListener("input", renderizarOfertas);
  inputLugar.addEventListener("input", renderizarOfertas);
  selectExperiencia.addEventListener("change", renderizarOfertas);

  document.querySelectorAll("[data-vista]").forEach(elemento => {
    elemento.addEventListener("click", (e) => {
      e.preventDefault();
      cambiarVista(elemento.dataset.vista);
    });
  });
}

// Arrancar la app
init();