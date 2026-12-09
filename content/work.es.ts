import type { CaseStudy } from "./types";

export const workEs: CaseStudy[] = [
  {
    slug: "enterprise-crm-modernization",
    index: "001",
    name: "Modernización de CRM Enterprise",
    tagline:
      "WinForms legacy + stored procedures → .NET Web API + React, para una gran empresa logística de EE.UU.",
    stamps: ["PRODUCTION", "NDA", "CLIENT"],
    stack: [".NET", "C#", "React", "SQL Server", "LINQ", "Azure DevOps", "LaunchDarkly"],
    period: "2024 — presente",
    keyMetric: "timeouts → sub-segundo",
    situation:
      "Una empresa logística de EE.UU. opera su gestión de clientes sobre una aplicación WinForms con décadas de antigüedad, respaldada por cientos de stored procedures sin documentar. La lógica de negocio existe solo como comportamiento en producción: no hay especificaciones ni autores originales. El mandato: reconstruirla como una plataforma moderna .NET Web API + React sin regresar un solo flujo del que depende el negocio.",
    evidence: [
      {
        metric: "6+ releases trimestrales",
        caption:
          "cadencia sostenida de entrega con ownership de punta a punta: diseño SQL, API, UI en React, soporte de releases",
      },
      {
        metric: "timeouts visibles al usuario",
        caption:
          "pantallas críticas de clientes expiraban con datasets grandes antes de optimizar queries y endpoints",
      },
      {
        metric: "capa de servicios fragmentada",
        caption:
          "capas de auth redundantes y payloads en base64 acumulados tras años de servicios parchados",
      },
    ],
    visuals: [
      {
        src: "/exhibits/crm-redacted",
        title: "~/crm — pantallas de producción",
        caption:
          "Pantallas del cliente reservadas bajo NDA. El trabajo se ve en los números; los screenshots se quedan en casa.",
        width: 2880,
        height: 1800,
        redacted: true,
      },
    ],
    diagnosis:
      "El riesgo nunca fue el stack nuevo: fue el drift silencioso de comportamiento. Los stored procedures legacy codificaban reglas de negocio que nadie podía enumerar. Cada módulo migrado necesitaba que su comportamiento legacy fuera reverse-engineered, caracterizado y probado como equivalente antes de poder retirar la versión WinForms.",
    intervention: [
      "Ingeniería inversa de stored procedures sin documentar y reconstrucción de módulos de gestión de clientes (workflows de aprobación, clasificación, pantallas de facturación y pagos) como APIs .NET + React, con paridad de funcionalidad.",
      "Lideré la migración de stored procedures a LINQ y consolidé servicios fragmentados en una sola experience API, eliminando capas de auth redundantes y overhead de base64.",
      "Optimicé SQL y endpoints de producción: pantallas críticas pasaron de timeouts visibles al usuario a respuestas sub-segundo; resolví fallas recurrentes de cold-start y paginación en datasets grandes.",
      "Líder de soporte de release en ciclos trimestrales: cola de incidentes de producción, cherry-picks de hotfixes a ramas de release, coordinación de aprobación de cambios.",
      "Construí servidores MCP a la medida (Python + Playwright) que extraen tickets del ITSM y generan artefactos de change management, recortando horas de papeleo por ciclo de release.",
      "Definí una metodología forense de investigación en 6 fases (data-first, refutación obligatoria) que hoy se usa para diagnosticar y documentar incidentes de producción.",
    ],
    outcome: [
      { metric: "< 1s", caption: "tiempo de respuesta en pantallas críticas que antes expiraban" },
      { metric: "0 regresiones", caption: "flujos legacy reemplazados con paridad a lo largo de releases" },
      { metric: "horas/release", caption: "ahorradas con papeleo de change management automatizado vía MCP" },
      { metric: "ratio de defectos estable", caption: "a lo largo de releases con revisión obligatoria por pares + IA" },
    ],
    annotation:
      "Identificadores del cliente e internos reservados bajo NDA. Alcance y resultados tal como aparecen publicados en mi CV.",
  },
  {
    slug: "el-carril",
    index: "002",
    name: "el-carril",
    tagline:
      "Plataforma de apuestas con dinero real para carreras parejeras en México — wallet, ledger, eventos en vivo",
    stamps: ["PRODUCTION", "PERSONAL"],
    stack: ["NestJS", "Prisma", "PostgreSQL", "Redis", "React", "k6"],
    period: "2025 — presente",
    url: "https://elcarrilmx.com",
    keyMetric: "ledger de doble partida, 0 violaciones de invariantes",
    situation:
      "Las apuestas parejeras en México corren sobre efectivo, libretas y confianza. Diseñé y construí una plataforma que mueve dinero real entre personas reales: depósitos, empate de apuestas, liquidación, retiros. En un sistema así, un error de redondeo no es un bug: es el dinero de alguien.",
    evidence: [
      {
        metric: "los floats están prohibidos",
        caption:
          "todo valor monetario es Decimal/NUMERIC de punta a punta; las fronteras de serialización se auditan por pérdida de precisión",
      },
      {
        metric: "una sola ruta de escritura",
        caption:
          "un único LedgerService es dueño de toda mutación de saldo; ningún otro código puede tocar dinero",
      },
      {
        metric: "spike: 200 VUs",
        caption:
          "pruebas de carga con k6 sobre datos con forma de producción encontraron el techo de CPU en el hashing de contraseñas (argon2), no en el ledger",
      },
    ],
    visuals: [
      {
        src: "/exhibits/el-carril-home.webp",
        title: "elcarrilmx.com — cartelera del día, libro abierto",
        caption:
          "La cartelera en vivo: apuestas entre apostadores, sin banca contraria — cada postura publicada viene de otro apostador.",
        width: 2880,
        height: 1800,
      },
      {
        src: "/exhibits/el-carril-mobile.webp",
        title: "elcarrilmx.com — móvil",
        caption: "El mismo libro, a la medida del rancho: la mayoría sigue las carreras desde el teléfono.",
        width: 780,
        height: 1688,
      },
    ],
    diagnosis:
      "La integridad financiera no puede ser una convención de code review; tiene que ser estructural. El diseño hace irrepresentable el manejo incorrecto de dinero: ledger append-only, claves de idempotencia en cada mutación, aislamiento serializable en la liquidación, y snapshots de saldo recomputables desde el ledger en cualquier momento.",
    intervention: [
      "Ledger de doble partida, append-only, sobre PostgreSQL con transacciones serializables para liquidación y claves de idempotencia en cada mutación de dinero.",
      "El admin no puede otorgar saldo por diseño: la única entrada de dinero es un depósito con comprobante verificado — un invariante, no una política.",
      "Audit log acotado a lo que importa (movimientos de dinero, resultados de carreras, cambios de identidad), particionado por mes con archivado en almacenamiento frío, tras costear el enfoque ingenuo de loguearlo todo.",
      "Pruebas de carga con k6 sobre un dataset con forma de producción usando un runbook de backup → preparación → throttle off → prueba → restauración; establecí un techo de capacidad (~100 VUs sostenidos en la infra actual) y la ruta de upgrade para superarlo.",
      "Redis para sesiones y caché de hot paths; rate limiting en endpoints de auth y dinero.",
    ],
    outcome: [
      { metric: "100% reconciliable", caption: "saldos recomputables desde el ledger en cualquier punto del tiempo" },
      { metric: "~100 VUs", caption: "carga sostenida en infra mínima, con techo medido (no adivinado)" },
      { metric: "argon2", caption: "identificado como el verdadero cuello de botella de CPU vía forense de carga, no por suposición" },
    ],
    annotation:
      "La línea de código más valiosa de este proyecto es la que hace imposible que el admin regale saldo.",
  },
  {
    slug: "viridental",
    index: "003",
    name: "Viridental",
    tagline:
      "Sistema de gestión clínica para un consultorio dental — odontograma, periodoncia, expedientes de pacientes",
    stamps: ["LIVE", "CLIENT"],
    stack: ["NestJS", "Prisma", "PostgreSQL", "React", "PWA"],
    period: "2025 — presente",
    keyMetric: "clasificación AAP/EFP 2018, digitalizada",
    situation:
      "Un consultorio dental (Dra. Viridiana Ochoa) llevaba sus registros clínicos en papel: odontogramas dibujados a mano, estadificación periodontal consultada en tablas impresas, historial de pacientes en folders. El objetivo era un sistema que una dentista realmente use junto al sillón, no un software genérico de administración de consultorios.",
    evidence: [
      {
        metric: "AAP/EFP 2018",
        caption:
          "las tablas oficiales de estadios/grados de periodontitis y clasificación de gingivitis, codificadas como el modelo de dominio",
      },
      {
        metric: "junto al sillón = tablet",
        caption: "PWA instalada en la tablet del consultorio; tolerante a offline, interacciones touch-first",
      },
    ],
    visuals: [
      {
        src: "/exhibits/viridental-dashboard.webp",
        title: "viridental — hoy, junto al sillón",
        caption:
          "El día de la doctora en una pantalla: agenda de hoy, cobrado vs. por cobrar, y cobros vencidos a más de 30 días.",
        width: 2880,
        height: 1800,
      },
      {
        src: "/exhibits/viridental-perio.webp",
        title: "viridental — periodontograma",
        caption:
          "Captura por sitio con auto-avance siguiendo el recorrido real de sondaje; estadio y grado AAP/EFP derivados de los hallazgos, y firmados.",
        width: 2880,
        height: 1800,
      },
      {
        src: "/exhibits/viridental-odonto.webp",
        title: "viridental — odontograma",
        caption:
          "Condiciones y tratamientos registrados directo sobre los dientes, con leyenda clínica y plan de tratamiento por superficie.",
        width: 2880,
        height: 1800,
      },
    ],
    diagnosis:
      "El software clínico fracasa cuando digitaliza formularios en lugar de razonamiento clínico. La clasificación periodontal es un procedimiento de decisión (pérdida ósea, pérdida dental, factores de complejidad → estadio; tasa de progresión, factores de riesgo → grado), así que el sistema debe calcularla desde los hallazgos, no pedirle a la dentista que llene un dropdown.",
    intervention: [
      "Odontograma interactivo como superficie principal de navegación: condiciones y tratamientos se registran directamente sobre los dientes.",
      "Módulo periodontal que deriva estadio y grado desde los hallazgos clínicos registrados, siguiendo las tablas oficiales AAP/EFP 2018 que la doctora ya usaba en papel.",
      "Timeline del paciente que unifica tratamientos, pagos y notas clínicas; backend NestJS + Prisma + PostgreSQL con acceso basado en roles.",
      "Construido como PWA para que la tablet del consultorio lo corra como app nativa, sin la fricción de una app store.",
    ],
    outcome: [
      { metric: "papel → 0", caption: "registros clínicos totalmente digitales para pacientes nuevos" },
      { metric: "estadificación calculada", caption: "clasificación periodontal derivada de hallazgos, no transcrita" },
    ],
  },
  {
    slug: "mikeas-movement",
    index: "004",
    name: "MIKEAS Movement",
    tagline: "Ecommerce D2C para una marca mexicana de ropa lifestyle — storefront, checkout, admin",
    stamps: ["PRODUCTION", "CLIENT"],
    stack: ["Next.js 15", "TypeScript", "PostgreSQL", "Playwright", "Vitest"],
    period: "2025 — presente",
    url: "https://www.mikeasmovement.com",
    keyMetric: "E2E en 3 dispositivos antes de cada release",
    situation:
      "Una marca mexicana de ropa que vende directo al consumidor necesitaba storefront y back office construidos desde cero: catálogo, carrito, checkout, gestión de pedidos, analítica. La mayoría de su tráfico es móvil, así que móvil es el objetivo de diseño, no una ocurrencia tardía.",
    evidence: [
      {
        metric: "mobile-first, obligatorio",
        caption: "storefront y admin se diseñan primero a ancho de teléfono, desde el primer mock",
      },
      {
        metric: "cookies/CORS/touch",
        caption:
          "las clases de bugs que los unit tests no pueden atrapar — la razón por la que cada módulo sale con E2E multi-dispositivo",
      },
    ],
    visuals: [
      {
        src: "/exhibits/mikeas-home.webp",
        title: "mikeasmovement.com — storefront",
        caption: "El storefront carga la marca: ropa minimalista, lienzo minimalista.",
        width: 2880,
        height: 1800,
      },
      {
        src: "/exhibits/mikeas-mobile.webp",
        title: "mikeasmovement.com — móvil",
        caption:
          "El viewport que realmente vende: diseñado primero a ancho de teléfono, donde vive la mayoría del tráfico.",
        width: 780,
        height: 1688,
      },
    ],
    diagnosis:
      "La calidad en ecommerce es una propiedad de integración: un checkout que pasa unit tests puede seguir perdiendo carritos por una cookie mal configurada en Safari de iOS. La disciplina que importa es probar el flujo completo en los dispositivos que los clientes realmente usan, antes de que algo llegue a producción.",
    intervention: [
      "Build full-stack en Next.js 15: storefront, flujos de carrito y checkout, y un admin dashboard con shadcn charts para analítica de ventas.",
      "Pirámide de tests por módulo: suites de integración con Vitest más E2E con Playwright cubriendo el golden path y casos límite en viewports de desktop, iPad y iPhone.",
      "Compuerta de release: la suite E2E corre contra la API + base de datos local antes de cualquier push, porque un push deploya a producción.",
      "Admin y storefront comparten design system; el comportamiento responsive se revisa en cada breakpoint como parte de la definición de terminado.",
    ],
    outcome: [
      { metric: "3 dispositivos", caption: "desktop, iPad, iPhone — cada módulo probado E2E antes del release" },
      { metric: "push = prod", caption: "el trunk deploya con seguridad porque la compuerta de release no es negociable" },
    ],
  },
  {
    slug: "be-all",
    index: "005",
    name: "Be All",
    tagline:
      "Plataforma híbrida de aprendizaje + comercio — cursos, webinars, productos físicos y digitales, un solo checkout",
    stamps: ["PRODUCTION", "CLIENT"],
    stack: ["Next.js 14", "MySQL", "Prisma", "Stripe", "Clerk", "Claude API"],
    period: "2024 — presente",
    url: "https://www.beallfam.com",
    keyMetric: "31 modelos · 84 rutas de API",
    situation:
      "Un negocio educativo en español necesitaba vender lo que la mayoría de las plataformas te obligan a repartir en tres herramientas: cursos en video, webinars en vivo, y productos físicos y digitales — además de manejar pagos, reembolsos y envíos para el mercado mexicano. La respuesta típica es un LMS pegado a una tienda pegada a una herramienta de eventos, con tres checkouts y tres paneles de admin. El encargo: una plataforma, un checkout, un back office.",
    evidence: [
      {
        metric: "31 modelos de Prisma",
        caption:
          "cursos con capítulos y progreso, webinars con cupo y precio early-bird, productos con inventario, órdenes unificadas",
      },
      {
        metric: "84 rutas de API",
        caption:
          "cubriendo 16+ dominios: checkout, reembolsos, cupones, analítica, envíos, notificaciones, admin",
      },
      {
        metric: "tres ciclos de compra",
        caption:
          "un curso, un asiento de webinar y una playera se venden, reembolsan y contabilizan distinto — pero el negocio necesita un solo registro de órdenes",
      },
    ],
    visuals: [
      {
        src: "/exhibits/be-all-home.webp",
        title: "beallfam.com — landing",
        caption:
          "Una sola tienda para tres verticales: cursos, webinars y productos detrás de un mismo checkout.",
        width: 2880,
        height: 1800,
      },
      {
        src: "/exhibits/be-all-mobile.webp",
        title: "beallfam.com — móvil",
        caption: "El mismo catálogo en el dispositivo donde la audiencia realmente se inscribe.",
        width: 780,
        height: 1688,
      },
    ],
    diagnosis:
      "El comercio híbrido fracasa cuando cada vertical desarrolla su propio pipeline de compra: los reembolsos y los reportes se fragmentan hasta que nadie puede responder '¿cuánto vendimos este mes?'. La arquitectura tenía que compartir un núcleo de órdenes, reembolsos y cupones entre verticales, dejando que cada una conserve su lógica de dominio — progreso para cursos, cupo para webinars, inventario para productos físicos.",
    intervention: [
      "Sistema de órdenes unificado sobre Stripe Checkout con fulfillment manejado por webhooks: los cursos se desbloquean, los productos digitales se entregan y las órdenes físicas entran a envío — todo desde un solo evento de pago.",
      "Motor de reembolsos con máquina de estados real (pendiente → revisión → aprobado → procesando → completado), servicio de auto-aprobación por políticas configurables, audit log por estado, y liberación de asientos de webinar al reembolsar.",
      "Sistema de cupones con descuentos por porcentaje, monto fijo y envío gratis, límites por usuario, targeting por categoría y rastro de auditoría completo (precio original, precio final, IP).",
      "Núcleo de LMS: cursos en video por capítulos con progreso por usuario; webinars con ventanas early-bird, cupos y notificaciones de reagendado; reseñas de productos con workflow de aprobación.",
      "Consultor de analítica con IA: un dashboard impulsado por Claude que lee métricas de ingresos, reembolsos y categorías a 30 días y responde preguntas sobre ellas, con exportación a Excel y PDF.",
      "Flujos de email transaccional para cada tipo de compra, más dashboards de admin para órdenes, reembolsos y equipo.",
    ],
    outcome: [
      { metric: "1 checkout", caption: "para tres verticales de producto con reglas distintas de fulfillment y reembolso" },
      { metric: "reembolsos auto-resueltos", caption: "el motor de políticas aprueba los casos rutinarios; los humanos solo ven las excepciones" },
      { metric: "en producción", caption: "vivo en beallfam.com sirviendo a un mercado hispanohablante" },
    ],
  },
  {
    slug: "iw-orchestrator",
    index: "006",
    name: "iw-orchestrator",
    tagline:
      "Un orquestador local que obliga a los agentes de IA a demostrar su trabajo: Claude desarrolla, el host corre las pruebas, Codex audita y un diario encadenado con hashes decide",
    stamps: ["BETA", "PERSONAL"],
    stack: ["Node.js 24", "Claude Code", "Codex CLI", "Git", "Docker", "JS sin frameworks"],
    period: "2026 — presente",
    keyMetric: "8/8 tareas cerradas, cero intervenciones",
    situation:
      "Los agentes de IA escriben código rápido, pero lo que un agente dice que hizo no es evidencia. Quería que unos agentes avanzaran de noche, sin supervisión, el backlog real de una de mis aplicaciones privadas .NET + web, y despertar con trabajo en el que pudiera confiar, en una máquina donde no hubiera pasado nada que nadie supiera explicar. Para eso hace falta un orquestador que nunca le crea a un agente: ni que las pruebas pasaron, ni que la tarea está terminada, ni que un proceso se puede matar sin problema.",
    evidence: [
      {
        metric: "autorreporte ≠ evidencia",
        caption:
          "el auditor recibe el commit y la evidencia de pruebas con su sha256, nunca el resumen que el agente desarrollador hace de su propio trabajo",
      },
      {
        metric: "caídas a media tarea",
        caption:
          "reinicios, coordinadores muertos y pruebas que arrancan y nunca reportan: cada uno deja un resultado que nadie puede probar",
      },
      {
        metric: "procesos compartidos",
        caption:
          "agentes, Docker y contenedores de prueba corren junto a otras sesiones en la misma máquina; un nombre de proceso o un PID no prueban de quién es",
      },
    ],
    visuals: [
      {
        src: "/exhibits/iw-office-audit.webp",
        title: "panel iw — corrida nocturna, tarea en auditoría",
        caption:
          "El panel de noche: el desarrollador entregó, la receta de pruebas del host pasó y el escritorio del auditor está encendido. Cada etiqueta sale del diario; el panel no guarda estado propio.",
        width: 1296,
        height: 774,
      },
      {
        src: "/exhibits/iw-office-needs-you.webp",
        title: "panel iw — te necesita",
        caption:
          "Se lanzó una corrida de pruebas y su resultado nunca quedó registrado. El motor no adivina ni reintenta: detiene la tarea y llama a la única persona que puede decidir.",
        width: 1296,
        height: 840,
      },
    ],
    diagnosis:
      "Lo difícil de la autonomía no es generar código: es saber qué pasó en realidad. Un orquestador que adivina (que reintenta ante la duda, que mata un proceso por su nombre, que cree en un «listo») tarde o temprano corrompe el trabajo o destruye algo que no era suyo. Por eso el diseño tiene una sola regla: la única autoridad es un diario de solo anexar, encadenado con sha256 y verificado antes de cada decisión. Lo que el diario no puede probar es desconocido, y desconocido significa detenerse y preguntarle a un humano, nunca reintentar.",
    intervention: [
      "Flujo por tarea: Claude desarrolla en una rama → el host corre recetas de prueba fijas y registra la evidencia con sha256 → Codex audita en solo lectura a partir del commit y de esa evidencia → la tarea solo se cierra con APPROVED más las verificaciones del host; un CHANGES_REQUIRED la regresa a desarrollo.",
      "Diario de solo anexar con fsync y cadena sha256, verificado antes de cada decisión. Un núcleo puro solo admite transiciones de estado legales, escribe exactamente un evento terminal por operación y deja en BLOCKED cualquier tarea con resultado desconocido en lugar de reintentarla.",
      "Propiedad de procesos con prueba: cada lanzamiento se reserva en el diario antes de arrancar; un proceso cuenta como nuestro solo si su padre es nuestro y nació dentro de la ventana del lanzamiento. Todo lo demás se deja en paz: pausar reporta PAUSED solo cuando todo está confirmado y, si no, PAUSING_INCOMPLETE con la lista.",
      "La autoridad sigue siendo humana: solo yo autorizo una corrida y solo yo declaro algo listo; los agentes del motor no pueden hacer push. Funciona solo con suscripciones: si se agota la cuota, el motor espera dentro de su ventana o se detiene; nunca recurre a una API de pago.",
      "Relevo entre escritorio y laptop: una herramienta certifica la salida y la llegada contra los SHA exactos de los commits y la punta del diario, para que dos máquinas nunca bifurquen el mismo diario. Probado con un viaje de ida y vuelta completo.",
      "Un panel local, una «oficina animada» con un escritorio por rol, que solo pinta el diario: el motor es dueño del estado y el panel nunca guarda el suyo.",
      "El orquestador se construye con la misma disciplina: ninguna sesión audita su propio cambio, y cada hallazgo de auditoría se corrige con una prueba que falla sobre el commit auditado y pasa después.",
    ],
    outcome: [
      { metric: "8/8 tareas", caption: "cerradas sin intervención humana en un piloto nocturno sobre el backlog real, e integradas después a la aplicación" },
      { metric: "2,007 / 2,008", caption: "pruebas en verde en la última corrida completa de la suite, 0 fallando" },
      { metric: "0 dependencias npm", caption: "Node.js puro: las únicas piezas móviles son los agentes que supervisa" },
      { metric: "1,348 commits", caption: "en 56 días, con 418 informes de auditoría independiente archivados junto al código" },
    ],
    annotation:
      "La auditoría independiente de ese piloto salió «aprobado con límites», y los límites están listados, no escondidos: la atribución de procesos detecta pero no previene, y el motor sigue deteniéndose por un humano cada vez que no puede probar qué pasó.",
  },
  {
    slug: "cuepilot",
    index: "007",
    name: "CuePilot",
    tagline:
      "Un apuntador en vivo para exponer mis propios spikes técnicos: oye la pregunta y trae la respuesta de mis notas en unos dos segundos",
    stamps: ["BETA", "PERSONAL"],
    stack: ["Kotlin", "Jetpack Compose", "Electron", "React", "TypeScript", "Deepgram", "Claude API"],
    period: "2026",
    url: "https://github.com/junior8adlt/CuePilot-showcase",
    keyMetric: "1.95 s a una respuesta, medido en el celular",
    situation:
      "Cuando le expongo un spike técnico a mi equipo, las preguntas difíciles llegan a media frase: por qué esta cola y no la otra, cuánto da el p99, cómo es el rollback. Las respuestas están en mis notas, solo que no en mi cabeza en ese segundo exacto. CuePilot escucha la junta, nota cuando alguien me pregunta algo y trae una respuesta corta sacada de mis propias notas del spike, lo bastante rápido para que sirva mientras la pregunta sigue en el aire. Empezó como app de escritorio para Windows y luego la porté a Android nativo, para que un celular sobre el escritorio lo haga sin integrarse con ninguna plataforma de juntas.",
    evidence: [
      {
        metric: "la latencia es el producto",
        caption:
          "una respuesta correcta ocho segundos tarde es solo silencio; cada etapa tiene presupuesto contra el tiempo a la primera palabra",
      },
      {
        metric: "un micrófono, muchas voces",
        caption:
          "en Android un solo micrófono del celular oye toda la sala, así que la app tiene que distinguir mi voz de la de los demás",
      },
      {
        metric: "21 hallazgos de auditoría",
        caption:
          "una revisión independiente del port a Android en 4 rondas: una última frase perdida al pausar, respuestas viejas tras cambiar el contexto, hablantes etiquetados con el reloj equivocado",
      },
    ],
    visuals: [
      {
        src: "/exhibits/cuepilot-answer.webp",
        title: "cuepilot android — respuesta",
        caption:
          "Una pregunta oída en la sala, respondida desde el FAQ preparado en 2.1 s. La nota y el equipo de la demo son ficticios.",
        width: 780,
        height: 1690,
      },
      {
        src: "/exhibits/cuepilot-calibrate.webp",
        title: "cuepilot android — calibrar la voz",
        caption:
          "Quince segundos leyendo en voz alta para que un solo micrófono aprenda cuál voz es la mía.",
        width: 780,
        height: 1690,
      },
      {
        src: "/exhibits/cuepilot-faq.webp",
        title: "cuepilot android — FAQ preparado",
        caption:
          "Veinte preguntas probables generadas a partir de la nota antes de la junta; si una coincide, la respuesta sale al instante.",
        width: 780,
        height: 1690,
      },
    ],
    diagnosis:
      "La calidad del modelo nunca fue el cuello de botella; lo fue el tiempo a la primera palabra y, después, la corrección bajo concurrencia. Por eso el pipeline precalcula todo lo que puede (contexto en caché, un FAQ pregenerado), empieza a generar en el instante en que detecta una pregunta y hace estructuralmente imposible mostrar un resultado viejo o cancelado. En Android los bugs más difíciles vivían en el tiempo: sesiones encimadas, una pausa que cortaba la última frase y un «quién habló» calculado con el reloj del teléfono mientras la transcripción corre en tiempo de audio.",
    intervention: [
      "Pipeline en streaming: audio → Deepgram Nova-3 por un WebSocket directo → buffer de frases → un clasificador rápido con salida en esquema JSON que detecta preguntas → Claude transmite la respuesta a una tarjeta que se cronometra desde la pregunta hasta la primera palabra.",
      "Prompt caching con TTL de 1 hora sobre las instrucciones y las notas del spike, precalentado al empezar a escuchar para que la primera pregunta nunca pague la escritura del caché. Unas 20 preguntas probables se pregeneran por nota y responden al instante si coinciden, con una llave hecha del hash de nota, contexto y papel, para que se invaliden cuando cualquiera de ellos cambia.",
      "Escritorio: dos canales de audio independientes, mi micrófono y el audio del sistema por loopback de WASAPI, así que quién habla es algo físico y no una inferencia.",
      "Android: un solo micrófono, así que diarización más una calibración de voz de 15 segundos y un switch de «hablo yo», todo modelado como intervalos en el reloj del audio (el cero de Deepgram es el primer bloque enviado), con las transcripciones finales partidas palabra por palabra por hablante.",
      "Corrección de sesiones: sesiones numeradas con arranque y parada en fila detrás de un mutex; pausar envía CloseStream y espera hasta 3 s las frases finales para que la última sobreviva; una época de detecciones descarta las clasificaciones en vuelo tras un reinicio; un stream de Claude ya abierto se cancela de verdad con el cliente asíncrono y la cancelación de corrutinas (una conexión que todavía se está abriendo es el único límite documentado).",
      "Deepgram cierra el stream (código 1006) cuando el vocabulario propio pasa de 500 tokens, y los identificadores en PascalCase se tokenizan peor de lo que sugieren las estimaciones; un estimador por palabra con topes duros se mantiene bajo el límite, con un solo reintento sin keyterms si el stream se cae de todos modos.",
      "Privacidad por construcción: mis propias API keys, cifradas con AES-GCM en Android Keystore y fuera de los respaldos; sin servidor intermedio; el audio nunca se guarda.",
    ],
    outcome: [
      { metric: "1.95 s", caption: "de la pregunta a la respuesta vía el FAQ preparado, medido en vivo en un Galaxy S25 Ultra" },
      { metric: "4.4 s", caption: "para una respuesta en vivo en streaming en el mismo equipo" },
      { metric: "52 pruebas", caption: "unitarias en el port a Android, desde 19, la mayoría regresiones atadas a hallazgos de auditoría" },
      { metric: "port en 1 día", caption: "del escritorio a Android nativo en cinco ramas, y después cuatro rondas de auditoría independiente" },
    ],
    annotation:
      "Una herramienta personal para exponer mi propio trabajo: un usuario, mis notas, mis keys. La lección que me dejó está en los números del resultado: una respuesta correcta tres segundos tarde no es respuesta.",
  },
  {
    slug: "dato-intruso",
    index: "008",
    name: "Dato Intruso",
    tagline:
      "Un pipeline de animación hecho solo con código que publica un video corto con fuente cada día, y se niega a renderizar uno que repita al anterior",
    stamps: ["LIVE", "PERSONAL"],
    stack: ["Node.js", "Canvas 2D", "ffmpeg", "Python", "Chrome headless", "ElevenLabs", "YouTube Data API"],
    period: "2026 — presente",
    url: "https://www.youtube.com/@datointruso",
    keyMetric: "9 videos · 86 escenas · 9 días",
    situation:
      "Dato Intruso es un canal de curiosidades en español: un video vertical al día en YouTube, TikTok, Instagram y Facebook, cada dato con su fuente, contado como teatro de papel recortado. Dos restricciones lo volvieron un problema de ingeniería. Cada fotograma lo dibuja el código, sin generadores de video con IA. Y las plataformas castigan a los canales que parecen plantilla, mientras que un ritmo diario empuja a una operación de una sola persona justo hacia eso.",
    evidence: [
      {
        metric: "1 video al día",
        caption:
          "verificación, guion, voz, animación, mezcla y cuatro plataformas, cada día, a cargo de una persona y un equipo de agentes",
      },
      {
        metric: "73.5 s contra 50–55 s",
        caption:
          "la primera narración duró mucho más de lo que estimaba el guion: cualquier tiempo adivinado a partir del texto se desfasa",
      },
      {
        metric: "26–30 dB por debajo",
        caption:
          "el efecto de sonido clave del primer video quedó enterrado bajo la voz, mezclado dentro de la pista de música",
      },
    ],
    visuals: [
      {
        src: "/exhibits/dato-intruso-contact-sheet.webp",
        title: "revisión — hoja de contacto a 2 fps",
        caption:
          "Lo que se revisa antes de publicar: el video como hoja de contacto a 2 fps, revisado cuadro por cuadro en busca de cortes rotos, subtítulos y puesta en escena.",
        width: 2226,
        height: 1686,
      },
      {
        src: "/exhibits/dato-intruso-frame.webp",
        title: "historia nº 1 — 22.6 s",
        caption:
          "Un fotograma dibujado por completo con código: piezas de papel con sombra, personajes a dos cuadros, subtítulos sincronizados palabra por palabra con la voz.",
        width: 780,
        height: 1387,
      },
      {
        src: "/exhibits/dato-intruso-safe-zones.webp",
        title: "miniatura — zonas seguras",
        caption:
          "Las miniaturas se revisan automáticamente en tamaño chico, con rayado en las zonas que tapa la propia interfaz de cada plataforma.",
        width: 540,
        height: 960,
      },
    ],
    diagnosis:
      "«Que no parezca plantilla» no puede ser un juicio a ojo en el video cuarenta; tiene que ser un contrato que el build hace cumplir. Lo mismo pasa con la sincronía y el volumen: lo que se juzga de oído se desfasa. Por eso todo lo que puede desfasarse se mide (los tiempos, con alineación de la voz por carácter; el volumen, en LUFS; la repetición, contra un registro de los videos anteriores), y el build se detiene cuando una medición falla.",
    intervention: [
      "Cada video es un módulo de JavaScript que dibuja cada fotograma en un canvas 2D a 1080×1920 y 30 fps: piezas de papel con sombra, recortes a mano, capas con paralaje. Los personajes se animan a dos cuadros (12 poses por segundo) mientras la cámara se mueve de forma continua, y esa mezcla es la que se lee como stop-motion.",
      "La narración regresa con tiempos por carácter, convertidos en tiempos por palabra que marcan los cortes de escena, los subtítulos palabra por palabra, la entrada del sello y los eventos de sonido. Los subtítulos con cifras se casan con las palabras dichas («2009» ↔ «dos mil nueve»); si un subtítulo no casa, el build se detiene y dice dónde. La voz se guarda en caché con una huella sha256, así que un re-render nunca la paga dos veces.",
      "Registro anti-plantilla: un catálogo de 8 estructuras, 8 ganchos, 7 tipos de plano y 8 composiciones de miniatura. Cada video declara sus elecciones, y el build se niega a renderizar si la misma estructura, gancho y miniatura aparecen en los últimos 6 videos de su tema; avisa si se repite el tempo, el momento del sello o la misma estructura tres veces seguidas.",
      "Las escenas se renderizan en procesos paralelos, cada una a su propio archivo: 72 s con 3 procesos y 48 s con 8, medido, con cerca de 1.2 GB por proceso como el techo real.",
      "La música se sintetiza en Python, sin samples; los efectos de sonido narrativos van en una pista de primer plano nivelada con EBU R128 a 3 dB por debajo de la voz; la mezcla final se normaliza a −16 LUFS con loudnorm lineal en dos pasadas, y el build lo comprueba.",
      "El sello «DATO Nº» de cada tema usa filtros SVG que un canvas no puede pintar, así que Chrome headless lo pre-renderiza en cuadros transparentes, guardados en caché con una huella de su código y sus fuentes.",
      "Agentes con papeles separados: Claude escribe los guiones, los films y las herramientas; otros agentes verifican cada dato contra fuentes primarias y miden la demanda del tema; una sesión anima cada video. Yo apruebo el tema, el guion y la portada.",
    ],
    outcome: [
      { metric: "9 en 9 días", caption: "videos publicados desde el arranque: 8 estructuras distintas, tempo de 66 a 104 bpm" },
      { metric: "86 escenas", caption: "dibujadas por completo con código, ~19 mil líneas entre motor, films y audio" },
      { metric: "−16.0 LUFS", caption: "volumen medido de la mezcla final, normalización lineal en dos pasadas comprobada por el build" },
      { metric: "48 s", caption: "para renderizar las escenas de un video en paralelo, antes 72 s" },
    ],
    annotation:
      "La audiencia todavía es pequeña: una docena de suscriptores y de unos cientos a unos miles de vistas por video. Este caso es sobre el pipeline, no sobre el alcance. La narración es una voz sintética, etiquetada como IA donde la plataforma lo pide.",
  },
];
