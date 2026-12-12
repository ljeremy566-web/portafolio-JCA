window.JCA_PROJECTS = [
  {
    id: "dakanai-system",
    number: "01.",
    title: "Dakanai System",
    client: "Dakanai Mayorista",
    category: "Software ERP",
    year: "2026",
    featured: true,
    image: "assets/real/dk1.jpeg",
    gallery: [
      "assets/real/dk4.jpeg",
      "assets/real/nose.jpeg",
      "assets/real/dk2.jpeg",
      "assets/real/dk5.jpeg"
    ],
    summary: "Sistema integral para tienda de ventas mayorista con módulos de almacén, piso de ventas, caja y administración.",
    role: "Arquitectura de software, UI/UX y desarrollo full-stack",
    description: "Diseñamos y construimos una plataforma operativa a medida para comercio mayorista. Conecta en tiempo real al vendedor en piso (búsqueda por SKU y escaneo), el almacén (cola de tickets y listas de recolección por lote), caja y el panel de administración con análisis comercial.",
    specs: [
      { label: "Módulos", value: "Almacén, Ventas, Caja, Administración" },
      { label: "Flujo", value: "Tickets en tiempo real por lote y SKU" },
      { label: "Analítica", value: "KPIs comerciales, ritmo y exportación Excel" }
    ],
    bentoNotes: [
      "Búsqueda instantánea por SKU y código para vendedores en piso.",
      "Gestión de tickets y despacho coordinado entre almacén y ventas."
    ]
  },
  {
    id: "offset-delay",
    number: "02.",
    title: "Offset",
    client: "Producto Propio",
    category: "Streaming & Desktop",
    year: "2026",
    featured: true,
    image: "assets/real/nose2.jpeg",
    gallery: [
      "assets/real/nose2.jpeg"
    ],
    summary: "Gestor de delay dinámico en vivo para OBS con servidor RTMP local, control de buffer y borrado instantáneo de leaks.",
    role: "Ingeniería de video, interfaz dark-mode y aplicación local",
    description: "Herramienta enfocada en creadores y transmisiones en vivo. Permite activar o ajustar el delay dinámico (15s a 120s) sin perder frames, ocultar el directo al instante, limpiar segmentos del buffer (-15s, -30s o todo) y conectarse en segundos a OBS mediante RTMP local.",
    specs: [
      { label: "Protocolo", value: "RTMP local (rtmp://127.0.0.1:1935/live)" },
      { label: "Controles", value: "Delay dinámico 15s–120s y borrado de buffer" },
      { label: "Integración", value: "Dock URL y atajos para OBS" }
    ],
    bentoNotes: [
      "Protección inmediata en vivo con botones de ocultar directo y borrar leak.",
      "Cero pérdida de frames con estado de señal en tiempo real."
    ]
  },
  {
    id: "content-studio",
    number: "03.",
    title: "Content Studio",
    client: "Plataforma SaaS",
    category: "IA & Producto Web",
    year: "2026",
    featured: true,
    image: "assets/real/nose3.jpeg",
    gallery: [
      "assets/real/nose3.jpeg"
    ],
    summary: "Espacio de trabajo con inteligencia artificial para planificar roadmaps de contenido de 30 días, guiones e investigación.",
    role: "Diseño de producto, arquitectura web e integración IA",
    description: "Aplicación web para estructurar estrategias de contenido paso a paso. Organiza 30 días de publicaciones divididos por etapas (Atracción, Confianza, Autoridad, Conversión), integra investigación en YouTube, Oráculo IA y editor de guiones.",
    specs: [
      { label: "Planificación", value: "Roadmap automatizado de 30 días" },
      { label: "Módulos", value: "Roadmap, YouTube Research, Oráculo IA" },
      { label: "Enfoque", value: "Producción editorial asistida por IA" }
    ],
    bentoNotes: [
      "Seguimiento visual del estado de producción día por día.",
      "Generación contextual de ideas y guiones según nicho y referencia."
    ]
  },
  {
    id: "legacy-tinting",
    number: "04.",
    title: "Legacy Window Tinting",
    client: "Legacy Automotive",
    category: "Web & Simulador",
    year: "2025",
    featured: true,
    image: "assets/real/r1.jpeg",
    gallery: [
      "assets/real/r2.jpeg",
      "assets/real/r3.jpeg"
    ],
    summary: "Sitio web comercial con simulador interactivo de nivel de polarizado (VLT) en tiempo real y flujo de reservas.",
    role: "Diseño web, desarrollo frontend e interactividad",
    description: "Desarrollamos la presencia digital para un taller especializado en detailing y polarizado automotriz. Incluye una herramienta interactiva para comparar porcentajes de VLT (Clear, Light, Medium, Dark, Limo) en tiempo real y catálogo de servicios.",
    specs: [
      { label: "Funcionalidad", value: "Selector interactivo Tint Level (VLT)" },
      { label: "Secciones", value: "Servicios, Simulador, Reservas" },
      { label: "Estética", value: "Dark automotive con acento ámbar" }
    ],
    bentoNotes: [
      "Comparación visual inmediata para ayudar al cliente antes de agendar.",
      "Arquitectura orientada a conversión directa por reserva y WhatsApp."
    ]
  },
  {
    id: "tei-naal",
    number: "05.",
    title: "TEI — NAAL Corporation",
    client: "NAAL Corporation S.A.C.",
    category: "Plataforma Educativa",
    year: "2026",
    featured: true,
    image: "assets/real/tei-hero.jpg",
    gallery: [
      "assets/real/tei-servicios.jpg",
      "assets/real/tei-certificaciones.jpg",
      "assets/real/tei-cuenta.jpg",
      "assets/real/tei-director.jpg"
    ],
    summary: "Plataforma web académica y comercial para formación especializada, asesoría en investigación científica, certificaciones profesionales y cuenta estudiantil.",
    role: "Diseño UI/UX, arquitectura web y desarrollo full-stack",
    description: "Desarrollamos la plataforma digital de TEI (NAAL Corporation S.A.C., Chimbote, Perú), orientada a estudiantes, profesionales e instituciones. Integra catálogo de cursos y 17 servicios de investigación científica con filtros por categoría, exámenes de certificación profesional (BAPC, SACPC, TDPC, TFPPC), carrito de compras, portal Cuenta NAAL con autenticación y perfil académico del Dr. Alfredo Daza Vergaray con publicaciones y libros en Big Data y minería de datos.",
    specs: [
      { label: "Módulos", value: "Cursos, Servicios, Certificaciones, Cuenta NAAL" },
      { label: "Servicios", value: "17 servicios filtrables en 5 áreas académicas" },
      { label: "Certificaciones", value: "Exámenes BAPC, SACPC, TDPC y TFPPC" }
    ],
    bentoNotes: [
      "Portal Cuenta NAAL con acceso, registro y seguimiento de clases, materiales y certificados.",
      "Sección de Dirección Académica con trayectoria, publicaciones científicas y libros publicados."
    ]
  },
  {
    id: "kristell-importaciones",
    number: "06.",
    title: "Kristell Importaciones",
    client: "Kristell",
    category: "Diseño UI / Figma",
    year: "2025",
    featured: false,
    image: "assets/real/k1.jpeg",
    gallery: [
      "assets/real/k1.jpeg"
    ],
    summary: "Diseño de interfaz en Figma para tienda de artículos de fiesta e importaciones con identidad visual renovada.",
    role: "Diseño UI, dirección visual y prototipado en Figma",
    description: "Propuesta de diseño web y sistema visual para comercio de decoración y eventos. Combina tipografía expresiva, composición curva orgánica y catálogo de productos listo para implementación ecommerce.",
    specs: [
      { label: "Herramienta", value: "Figma" },
      { label: "Entregable", value: "Landing comercial y catálogo visual" },
      { label: "Canal", value: "Integración directa con WhatsApp" }
    ],
    bentoNotes: [
      "Jerarquía clara orientada a pedidos rápidos y contacto directo.",
      "Paleta verde esmeralda y fucsia alineada a la identidad de la marca."
    ]
  },
  {
    id: "litloss-portfolio",
    number: "07.",
    title: "Litloss",
    client: "Litloss Music",
    category: "Diseño UI / Figma",
    year: "2025",
    featured: false,
    image: "assets/real/figma1.jpeg",
    gallery: [
      "assets/real/figma1.jpeg"
    ],
    summary: "Concepto editorial en Figma para artista musical: catálogo de temas, maquetas de audio y biografía minimalista.",
    role: "Dirección de arte y diseño de interfaz en Figma",
    description: "Exploración de interfaz limpia en blanco y negro centrada en la música y el retrato del artista. Estructura directa para listar lanzamientos, reproducir maquetas (.mp3) y presentar la sección Sobre mí.",
    specs: [
      { label: "Herramienta", value: "Figma" },
      { label: "Estilo", value: "Editorial monocromático" },
      { label: "Módulos", value: "Temas, Maquetas, Conceptos, Sobre mí" }
    ],
    bentoNotes: [
      "Composición radial en portada alrededor del retrato principal.",
      "Lista minimalista de pistas y maquetas sin distracciones visuales."
    ]
  }
];
