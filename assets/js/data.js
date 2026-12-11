/* ==========================================================
   Contenido del portfolio (ES / EN)
   Editá acá tus textos: el sitio se arma solo a partir de esto.
   ========================================================== */
window.CONTENT = {
  links: {
    github: "https://github.com/eleniogarcia",
    linkedin: "https://www.linkedin.com/in/elenio-garcia-bustamante-497587229",
    site: "https://eleniogarcia.github.io/"
  },

  /* ---------- Datos que no cambian con el idioma ---------- */
  shared: {
    heroChips: [
      { icon: "nodejs", label: "Node.js", cls: "c1", depth: 18 },
      { icon: "python", label: "Python", cls: "c2", depth: -14 },
      { icon: "postgresql", label: "PostgreSQL", cls: "c3", depth: 22 },
      { icon: "mongodb", label: "MongoDB", cls: "c4", depth: -20 }
    ],
    experience: [
      { id: "simplebuy", icon: "🛒", link: "https://simplebuy.com.ar", linkLabel: "simplebuy.com.ar",
        tags: ["Node.js", "Express", "MongoDB", "React", "Vite", "Mercado Pago", "AWS S3", "JWT", "node-cron", "Playwright"] },
      { id: "freelance", icon: "💼", link: "https://mielissimo.com.ar", linkLabel: "mielissimo.com.ar",
        tags: ["Node.js", "Express", "PostgreSQL", "Supabase", "Railway", "Vercel", "Electron", "SQLite", "Mercado Pago"] },
      { id: "club", icon: "🏛️", link: "https://clubjudicialvm.com.ar", linkLabel: "clubjudicialvm.com.ar",
        tags: ["MySQL 8", "SQL", "InnoDB", "GitFlow", "GitHub Actions", "Playwright"] },
      { id: "tesis", icon: "🎓",
        tags: ["Python", "scikit-learn", "SHAP", "pandas", "PostgreSQL", "ETL", "RAG", "ChromaDB", "Ollama", "Linux"] }
    ],
    projects: [
      { id: "simplebuy", featured: true, cats: ["prod"], status: "live", image: "assets/img/simplebuy.webp", domain: "simplebuy.com.ar",
        tags: ["Node.js", "Express", "MongoDB", "React", "Mercado Pago", "AWS S3"],
        links: [{ url: "https://simplebuy.com.ar", label: "visit" }] },
      { id: "mielissimo", cats: ["prod"], status: "live", image: "assets/img/mielissimo.webp", domain: "mielissimo.com.ar",
        tags: ["Node.js", "Express", "PostgreSQL", "Supabase", "Vercel"],
        links: [{ url: "https://mielissimo.com.ar", label: "visit" }] },
      { id: "club", cats: ["prod"], status: "live", image: "assets/img/clubjudicial.webp", domain: "clubjudicialvm.com.ar",
        tags: ["MySQL 8", "GitHub Actions", "Playwright"],
        links: [{ url: "https://clubjudicialvm.com.ar", label: "visit" }] },
      { id: "panaderia", cats: ["prod"], status: "done", art: "bakery",
        tags: ["Electron", "SQLite", "Mercado Pago QR"] },
      { id: "tesis", cats: ["ai"], status: "wip", art: "roc",
        tags: ["Python", "scikit-learn", "SHAP", "PostgreSQL", "RAG", "Ollama"] },
      { id: "arbitraje", cats: ["personal"], status: "side", art: "bot",
        tags: ["Python", "asyncio", "FastAPI", "SQLAlchemy", "Docker", "pytest"] },
      { id: "clips", cats: ["personal", "ai"], status: "side", art: "clips",
        tags: ["Python", "Whisper", "FFmpeg"] }
    ],
    marquee: [
      [
        { icon: "nodejs", label: "Node.js" }, { icon: "express", label: "Express", inv: true },
        { icon: "python", label: "Python" }, { icon: "fastapi", label: "FastAPI" },
        { icon: "postgresql", label: "PostgreSQL" }, { icon: "mysql", label: "MySQL" },
        { icon: "mongodb", label: "MongoDB" }, { icon: "sqlite", label: "SQLite" },
        { icon: "docker", label: "Docker" }, { icon: "linux", label: "Linux" },
        { icon: "githubactions", label: "GitHub Actions" }, { icon: "git", label: "Git" },
        { icon: "javascript", label: "JavaScript" }, { icon: "typescript", label: "TypeScript" }
      ],
      [
        { icon: "react", label: "React" }, { icon: "vitejs", label: "Vite" },
        { icon: "electron", label: "Electron" }, { icon: "playwright", label: "Playwright" },
        { icon: "pytest", label: "pytest" }, { icon: "pandas", label: "pandas", inv: true },
        { icon: "scikitlearn", label: "scikit-learn" }, { icon: "ollama", label: "Ollama", inv: true },
        { emoji: "☁️", label: "AWS S3" }, { emoji: "💳", label: "Mercado Pago" },
        { icon: "supabase", label: "Supabase" }, { icon: "vercel", label: "Vercel", inv: true },
        { icon: "railway", label: "Railway", invL: true }, { icon: "materialui", label: "Material UI" },
        { icon: "java", label: "Java" }
      ]
    ]
  },

  /* =========================== ESPAÑOL =========================== */
  es: {
    meta: {
      title: "Elenio García Bustamante · Backend Developer",
      description: "Portfolio de Elenio García Bustamante, Backend Developer (Node.js · Python · SQL) de Villa Mercedes, San Luis. Cofundador de SimpleBuy. APIs, bases de datos, pagos y automatización."
    },
    nav: { about: "Sobre mí", experience: "Experiencia", projects: "Proyectos", stack: "Stack", education: "Formación", contact: "Contacto" },
    ui: {
      skip: "Saltar al contenido",
      home: "Ir al inicio",
      theme: "Cambiar entre modo claro y oscuro",
      lang: "Switch to English",
      menu: "Abrir menú",
      toTop: "Volver arriba",
      visit: "Ver sitio",
      showMore: "Ver más logros",
      showLess: "Ver menos",
      privateNote: "El código de los proyectos de clientes y de equipo es privado: te los muestro con gusto en una charla. 😉",
      moreTitle: "Hay más en mi GitHub",
      moreText: "Prácticas, experimentos y proyectos de la facu.",
      moreCta: "Ver repositorios",
      mateToast: "¡Salud! 🧉 Te cebaste un mate virtual.",
      eggHint: "psst… escribí <kbd>mate</kbd> en cualquier parte",
      eggClick: "o tocá acá 🧉",
      madeWith: "Hecho con 💙, mucho código y algo de mate en Villa Mercedes, San Luis 🇦🇷",
      rights: "Elenio García Bustamante",
      scroll: "Scrolleá",
      consoleHi: "¡Hola, curioso! 👋",
      consoleMsg: "Si estás mirando la consola, seguro te gusta el código tanto como a mí. ¿Charlamos? → "
    },
    hero: {
      badge: "Disponible para nuevas oportunidades",
      greeting: "¡Hola! Soy",
      roles: ["Backend Developer", "Node.js · Python · SQL", "Cofundador de SimpleBuy", "Datos e IA aplicada", "Analista en Sistemas"],
      desc: "Construyo sistemas que andan en producción y resuelven problemas reales de comercios reales: APIs, bases de datos, pagos y automatizaciones. Si algo se hace a mano y se puede automatizar, ahí estoy. 🧉",
      cta1: "Ver mis proyectos",
      cta2: "Charlemos",
      location: "Villa Mercedes, San Luis 🇦🇷",
      notifs: [
        { icon: "💳", title: "Pago aprobado", text: "Webhook de Mercado Pago verificado" },
        { icon: "🛒", title: "Nuevo pedido", text: "SimpleBuy · tienda online" },
        { icon: "⏰", title: "node-cron", text: "Tiendas abiertas en horario" },
        { icon: "📊", title: "Modelo entrenado", text: "AUC 0,83 · alerta temprana" },
        { icon: "🚀", title: "Deploy exitoso", text: "Railway + Vercel" },
        { icon: "✅", title: "Tests E2E en verde", text: "Playwright · GitHub Actions" }
      ]
    },
    terminal: [
      { cmd: "whoami", out: ["Elenio García Bustamante · Backend Dev 🇦🇷"] },
      { cmd: "cat stack.json", json: true, out: [
        "{ \"back\": [\"Node.js\", \"Express\", \"FastAPI\"],",
        "  \"db\":   [\"PostgreSQL\", \"MySQL\", \"MongoDB\"],",
        "  \"ia\":   [\"scikit-learn\", \"RAG\", \"Ollama\"] }"
      ] },
      { cmd: "cat simplebuy/metricas.json", json: true, out: [
        "{ \"comercios\": 3, \"pedidos_mes\": \"~200\",",
        "  \"pagos_perdidos\": 0 }"
      ] },
      { cmd: "echo $MOOD", out: ["listo para el próximo desafío 🚀"] }
    ],
    sections: {
      about: { eyebrow: "// sobre mí", title: "Mucho gusto 👋" },
      experience: { eyebrow: "// experiencia", title: "Dónde estuve metiendo código", sub: "Sistemas reales, con usuarios reales y en producción." },
      projects: { eyebrow: "// proyectos", title: "Cosas que construí <span class=\"grad-text\">(y andan)</span>", sub: "Desde un SaaS con comercios activos hasta un modelo de IA para que nadie abandone la facu." },
      stack: { eyebrow: "// stack", title: "Mi caja de herramientas", sub: "Lo que uso todos los días para construir, probar y poner cosas en producción." },
      education: { eyebrow: "// formación", title: "Lo que estudié" },
      contact: { eyebrow: "// contacto", title: "¿Charlamos? 🧉" }
    },
    about: {
      paragraphs: [
        "Soy <strong>Backend Developer</strong> y <strong>Analista en Sistemas de Información</strong>, de Villa Mercedes, San Luis. Hace más de un año y medio que construyo y opero sistemas en producción: diseño APIs REST, modelo bases de datos SQL y NoSQL, integro pagos con Mercado Pago y automatizo todo lo que se pueda automatizar.",
        "Cofundé <strong>SimpleBuy</strong>, un SaaS multi-tenant que usan comercios de verdad, y hago sistemas a medida para negocios de la zona. En paralelo estoy terminando <strong>Ingeniería en Sistemas</strong> en la UNViMe, con una tesis que usa machine learning para detectar a tiempo el abandono universitario.",
        "Me gusta entender el problema antes de escribir la primera línea, laburar en equipo y que lo que entrego funcione de verdad. Y si hay mate de por medio, mejor. 🧉"
      ],
      facts: [
        { icon: "📍", text: "Villa Mercedes, San Luis, Argentina" },
        { icon: "🧳", text: "Disponible para mudarme a cualquier lugar de Argentina" },
        { icon: "🎓", text: "Ingeniería en Sistemas · tesis en curso" },
        { icon: "🚀", text: "Cofundador de SimpleBuy" },
        { icon: "🗣️", text: "Español nativo · Inglés básico-intermedio" }
      ],
      now: {
        title: "Ahora mismo",
        items: ["🛒 Desarrollando SimpleBuy", "🎓 Terminando la tesis con IA", "💼 Abierto a mi próximo desafío como Backend Developer"]
      },
      cardRole: "Backend Developer",
      status: "Online y con el mate listo"
    },
    stats: [
      { value: 1.5, decimals: 1, suffix: "+", label: "años construyendo sistemas en producción" },
      { value: 4, label: "sistemas en uso real (SaaS, e-commerce, escritorio y gestión)" },
      { value: 200, prefix: "~", label: "pedidos por mes en SimpleBuy" },
      { value: 600, label: "productos digitalizados en Mielissimo" },
      { value: 105, label: "socios gestionados en el Club Judicial" },
      { value: 0.83, decimals: 2, label: "de AUC en mi modelo que predice abandono" }
    ],
    experience: {
      simplebuy: {
        role: "Cofundador y Desarrollador Backend / Full Stack",
        org: "SimpleBuy",
        period: "2025 – hoy",
        type: "SaaS · equipo de 4 · en producción",
        summary: "Un SaaS de tienda online y gestión de pedidos para comercios. Lo armamos entre 4 y hoy está en producción, con comercios reales usándolo.",
        bullets: [
          "Llevé a producción la plataforma que usan <strong>3 comercios</strong>, con unos <strong>200 pedidos y USD 3.000 procesados por mes</strong>. La API REST está hecha en Node.js, Express y MongoDB.",
          "Diseñé una <strong>arquitectura multi-tenant</strong> donde cada comercio tiene su propio subdominio: dar de alta uno nuevo lleva <strong>3 minutos</strong>.",
          "Integré <strong>Mercado Pago con webhooks</strong> que verifican cada transacción: <strong>cero pagos perdidos</strong> desde el lanzamiento.",
          "Automaticé la apertura de las tiendas y los avisos a los comercios por Telegram y email con jobs en node-cron.",
          "Cuidé la seguridad con JWT (access y refresh token), rate limiting en el login y CORS restringido por subdominio.",
          "Guardé las imágenes de unos 200 productos en AWS S3 con URLs prefirmadas, sin exponer el almacenamiento.",
          "Hice el frontend en React y Vite, y validé los flujos principales con tests end-to-end en Playwright."
        ]
      },
      freelance: {
        role: "Desarrollador Freelance",
        org: "Sistemas de gestión para comercios",
        period: "2026 – hoy",
        type: "Freelance · de punta a punta",
        summary: "Hago sistemas a medida para negocios de la zona: relevo lo que necesitan, cotizo, desarrollo y entrego.",
        bullets: [
          "<strong>Mielissimo</strong> 🍬 Digitalicé las ventas de una tienda de dulces con <strong>600 productos</strong>: le hice la tienda online (mielissimo.com.ar) y un punto de venta con lector de código de barras, sobre una API REST en Node.js, Express y PostgreSQL (Supabase), con migraciones versionadas y deploy en Railway y Vercel.",
          "<strong>Panadería Catalina</strong> 🥐 En <strong>2 meses</strong> entregué un sistema de escritorio (Electron y SQLite) que le permitió calcular <strong>por primera vez el costo de cada receta</strong>, con caja, ventas y cobro por QR de Mercado Pago. Relevé los requisitos, coticé y entregué el proyecto."
        ]
      },
      club: {
        role: "Responsable de Base de Datos",
        org: "Club Judicial Villa Mercedes",
        period: "2026",
        type: "Práctica Profesional Supervisada · equipo de 3 · en producción",
        summary: "Sistema de gestión de socios, alquileres, cuotas y pagos que hicimos entre 3 para mi Práctica Profesional Supervisada. Hoy está en producción.",
        bullets: [
          "Puse en producción la base de datos que administra <strong>105 socios</strong> con sus alquileres, cuotas y pagos parciales, con un modelo relacional en <strong>MySQL 8</strong> (InnoDB, normalizado a 3FN).",
          "Relevé y analicé <strong>31 casos de uso</strong> junto al cliente y al equipo.",
          "Aceleré los reportes con índices B-Tree y FULLTEXT, columnas generadas y tablas resumen.",
          "Chau trabajo manual: programé eventos de MySQL que liberan solas las reservas sin seña después de 1 hora.",
          "Armé una importación de planillas Excel con rollback ante cualquier error, para que nunca quede un pago cargado a medias.",
          "Evolucioné el esquema con migraciones versionadas, y trabajamos con GitFlow, pull requests y CI/CD en GitHub Actions, con tests E2E en Playwright en cada PR."
        ]
      },
      tesis: {
        role: "Proyecto Final de Carrera",
        org: "Alerta temprana de abandono universitario con IA · UNViMe",
        period: "2026 – en curso",
        type: "Investigación · PROIPRO IA0425 · Datos e IA",
        summary: "Mi tesis de Ingeniería: usar los datos reales de la universidad para detectar a tiempo a quienes pueden abandonar, así los tutores llegan antes.",
        bullets: [
          "Construí un modelo predictivo en scikit-learn que supera al modelo anterior del proyecto: <strong>AUC de 0,83</strong> y detecta <strong>4 de cada 5 abandonos</strong> contactando solo a la mitad de la cohorte.",
          "Desarrollé el ETL en SQL sobre la base PostgreSQL de SIU-Guaraní: <strong>905 ingresantes, 5 cohortes y 38 variables</strong> de inscripciones, accesos, cursadas y censo.",
          "Aseguré la calidad del dataset con 14 validaciones automáticas de casos borde y un control de fuga de información. Cuando una auditoría detectó datos posteriores a la fecha de corte, corregí la extracción y la métrica informada.",
          "Participé en la instalación y configuración de un servidor Linux en la facultad para sumar capacidad de cómputo.",
          "Desarrollé un <strong>sistema RAG local</strong> (embeddings BGE-M3, ChromaDB y un LLM en Ollama) con una interfaz web para que los tutores consulten la información.",
          "Cumplí la Ley 25.326 de protección de datos personales, anonimizando los datos con SHA-256 y sal."
        ]
      }
    },
    filters: [
      { id: "all", label: "Todos" },
      { id: "prod", label: "En producción" },
      { id: "ai", label: "Datos e IA" },
      { id: "personal", label: "Personales" }
    ],
    art: { costs: "Costos", cash: "Caja", sub: "¡qué jugada!", opportunity: "oportunidad verificada" },
    projects: {
      simplebuy: {
        title: "SimpleBuy", badge: "En producción", role: "Cofundador · Backend / Full Stack",
        tagline: "Tu tienda online en minutos",
        desc: "SaaS multi-tenant de tiendas online y pedidos: cada comercio con su subdominio, pagos con Mercado Pago verificados por webhooks y avisos automáticos por Telegram y email.",
        alt: "Captura de la página de inicio de SimpleBuy"
      },
      mielissimo: {
        title: "Mielissimo", badge: "En producción", role: "Freelance",
        tagline: "Tienda online + punto de venta",
        desc: "Digitalicé las ventas de una tienda de dulces con 600 productos: e-commerce y un punto de venta con lector de código de barras sobre una API REST con PostgreSQL.",
        alt: "Captura de la tienda online de Mielissimo"
      },
      club: {
        title: "Club Judicial VM", badge: "En producción", role: "PPS · Base de datos",
        tagline: "Socios, alquileres, cuotas y pagos",
        desc: "El sistema de gestión del club. Fui responsable de la base de datos: MySQL 8 en 3FN, eventos programados, índices FULLTEXT e importación de Excel con rollback.",
        alt: "Captura del sitio del Club Judicial Villa Mercedes"
      },
      panaderia: {
        title: "Panadería Catalina", badge: "Entregado", role: "Freelance",
        tagline: "Costos, caja y cobros con QR",
        desc: "App de escritorio que le permitió a la panadería calcular por primera vez el costo de cada receta, con caja, ventas y cobro por QR de Mercado Pago. Entregada en 2 meses."
      },
      tesis: {
        title: "Alerta temprana de abandono", badge: "Tesis en curso", role: "Proyecto final · UNViMe",
        tagline: "Detectar a tiempo para llegar a tiempo",
        desc: "Modelo predictivo (AUC 0,83) sobre datos reales de SIU-Guaraní que detecta 4 de cada 5 abandonos, más un RAG local para que los tutores consulten la información."
      },
      arbitraje: {
        title: "ArbitrajeBot", badge: "Proyecto personal", role: "Side project",
        tagline: "Cazador de oportunidades cripto 24/7",
        desc: "Servicio que monitorea 10 exchanges en paralelo y verifica cada oportunidad contra la API real antes de alertar. Backoff exponencial, rate limits, deduplicación y avisos por Telegram y WhatsApp."
      },
      clips: {
        title: "Clip Factory", badge: "Proyecto personal", role: "Side project",
        tagline: "De 6 horas de stream a clips listos",
        desc: "Pipeline que transcribe transmisiones de 1 a 6 horas con Whisper, puntúa los mejores momentos y genera clips verticales con subtítulos. Ya generó cerca de 100."
      }
    },
    stack: [
      { icon: "🧠", title: "Lenguajes", items: ["JavaScript (Node.js)", "Python", "SQL", "TypeScript", "Java"], note: "TypeScript y Java a nivel académico." },
      { icon: "⚙️", title: "Backend", items: ["APIs REST", "Express", "FastAPI", "JWT", "Webhooks", "node-cron", "Eventos de MySQL", "Multi-tenant"] },
      { icon: "🗄️", title: "Bases de datos", items: ["PostgreSQL", "MySQL", "MongoDB", "SQLite", "ChromaDB", "Modelado", "Índices", "Migraciones"] },
      { icon: "📊", title: "Datos e IA", items: ["ETL", "Calidad de datos", "pandas", "scikit-learn", "SHAP", "RAG", "LLMs (Ollama)"] },
      { icon: "☁️", title: "DevOps y cloud", items: ["Git", "GitFlow", "GitHub Actions", "Docker", "Linux", "AWS S3", "Railway", "Vercel", "Supabase"] },
      { icon: "🧪", title: "Testing, frontend y más", items: ["pytest", "Playwright (E2E)", "React", "Vite", "Material UI", "Electron", "Scrum"] }
    ],
    education: [
      { icon: "🎓", title: "Ingeniería en Sistemas de Información", inst: "Universidad Nacional de Villa Mercedes (UNViMe)", period: "2022 – hoy",
        status: [{ done: true, text: "Cursada completa" }, { done: true, text: "Práctica Profesional Supervisada completa" }, { done: false, text: "Tesis en curso: alerta temprana de abandono con IA" }] },
      { icon: "📜", title: "Analista en Sistemas de Información", inst: "UNViMe · título intermedio", period: "2022 – 2025",
        status: [{ done: true, text: "¡Recibido!" }] }
    ],
    languages: {
      icon: "🗣️", title: "Idiomas",
      items: [{ name: "Español", level: "Nativo", dots: 5 }, { name: "Inglés", level: "Básico-intermedio · leo documentación técnica", dots: 3 }]
    },
    contact: {
      text: "Estoy abierto a nuevas oportunidades como <strong>Backend Developer</strong> y también a proyectos freelance para comercios. Si tenés una propuesta, una duda o simplemente querés intercambiar ideas, escribime: respondo rápido (y con buena onda).",
      linkedin: "Escribime por LinkedIn",
      github: "Mirá mi GitHub",
      note: "📍 Villa Mercedes, San Luis · 🧳 Me mudo a cualquier lugar de Argentina"
    }
  },

  /* =========================== ENGLISH =========================== */
  en: {
    meta: {
      title: "Elenio García Bustamante · Backend Developer",
      description: "Portfolio of Elenio García Bustamante, Backend Developer (Node.js · Python · SQL) from Villa Mercedes, San Luis, Argentina. Co-founder of SimpleBuy. APIs, databases, payments and automation."
    },
    nav: { about: "About", experience: "Experience", projects: "Projects", stack: "Stack", education: "Education", contact: "Contact" },
    ui: {
      skip: "Skip to content",
      home: "Go to top",
      theme: "Toggle light and dark mode",
      lang: "Cambiar a español",
      menu: "Open menu",
      toTop: "Back to top",
      visit: "Visit site",
      showMore: "Show more highlights",
      showLess: "Show less",
      privateNote: "Client and team projects keep their code private: happy to walk you through them in a call. 😉",
      moreTitle: "There's more on my GitHub",
      moreText: "Practice repos, experiments and university projects.",
      moreCta: "See repositories",
      mateToast: "Cheers! 🧉 You just brewed a virtual mate.",
      eggHint: "psst… type <kbd>mate</kbd> anywhere",
      eggClick: "or tap here 🧉",
      madeWith: "Made with 💙, lots of code and some mate in Villa Mercedes, San Luis 🇦🇷",
      rights: "Elenio García Bustamante",
      scroll: "Scroll",
      consoleHi: "Hey there, curious one! 👋",
      consoleMsg: "If you're peeking at the console, you probably love code as much as I do. Let's talk → "
    },
    hero: {
      badge: "Open to new opportunities",
      greeting: "Hi there! I'm",
      roles: ["Backend Developer", "Node.js · Python · SQL", "Co-founder of SimpleBuy", "Applied Data & AI", "Information Systems Analyst"],
      desc: "I build systems that run in production and solve real problems for real businesses: APIs, databases, payments and automations. If something is done by hand and can be automated, count me in. 🧉",
      cta1: "See my projects",
      cta2: "Let's talk",
      location: "Villa Mercedes, San Luis, Argentina 🇦🇷",
      notifs: [
        { icon: "💳", title: "Payment approved", text: "Mercado Pago webhook verified" },
        { icon: "🛒", title: "New order", text: "SimpleBuy · online store" },
        { icon: "⏰", title: "node-cron", text: "Stores opened on schedule" },
        { icon: "📊", title: "Model trained", text: "AUC 0.83 · early warning" },
        { icon: "🚀", title: "Deploy succeeded", text: "Railway + Vercel" },
        { icon: "✅", title: "E2E tests passing", text: "Playwright · GitHub Actions" }
      ]
    },
    terminal: [
      { cmd: "whoami", out: ["Elenio García Bustamante · Backend Dev 🇦🇷"] },
      { cmd: "cat stack.json", json: true, out: [
        "{ \"back\": [\"Node.js\", \"Express\", \"FastAPI\"],",
        "  \"db\":   [\"PostgreSQL\", \"MySQL\", \"MongoDB\"],",
        "  \"ai\":   [\"scikit-learn\", \"RAG\", \"Ollama\"] }"
      ] },
      { cmd: "cat simplebuy/metrics.json", json: true, out: [
        "{ \"stores\": 3, \"orders_per_month\": \"~200\",",
        "  \"lost_payments\": 0 }"
      ] },
      { cmd: "echo $MOOD", out: ["ready for the next challenge 🚀"] }
    ],
    sections: {
      about: { eyebrow: "// about me", title: "Nice to meet you 👋" },
      experience: { eyebrow: "// experience", title: "Where I've been shipping code", sub: "Real systems, with real users, running in production." },
      projects: { eyebrow: "// projects", title: "Things I've built <span class=\"grad-text\">(that actually run)</span>", sub: "From a SaaS with active businesses to an AI model that helps students stay in college." },
      stack: { eyebrow: "// stack", title: "My toolbox", sub: "What I use every day to build, test and ship things to production." },
      education: { eyebrow: "// education", title: "What I've studied" },
      contact: { eyebrow: "// contact", title: "Let's talk 🧉" }
    },
    about: {
      paragraphs: [
        "I'm a <strong>Backend Developer</strong> and <strong>Information Systems Analyst</strong> from Villa Mercedes, San Luis, Argentina. For over a year and a half I've been building and running production systems: I design REST APIs, model SQL and NoSQL databases, integrate Mercado Pago payments and automate everything that can be automated.",
        "I co-founded <strong>SimpleBuy</strong>, a multi-tenant SaaS used by real businesses, and I build custom systems for local businesses. I'm also finishing my <strong>Information Systems Engineering</strong> degree at UNViMe, with a thesis that uses machine learning to spot university dropout early.",
        "I like to understand the problem before writing the first line, working as a team, and shipping things that truly work. And if there's mate involved, even better. 🧉"
      ],
      facts: [
        { icon: "📍", text: "Villa Mercedes, San Luis, Argentina" },
        { icon: "🧳", text: "Open to relocating anywhere in Argentina" },
        { icon: "🎓", text: "Information Systems Engineering · thesis in progress" },
        { icon: "🚀", text: "Co-founder of SimpleBuy" },
        { icon: "🗣️", text: "Spanish (native) · English (basic–intermediate)" }
      ],
      now: {
        title: "Right now",
        items: ["🛒 Building SimpleBuy", "🎓 Wrapping up my AI thesis", "💼 Open to my next challenge as a Backend Developer"]
      },
      cardRole: "Backend Developer",
      status: "Online, mate in hand"
    },
    stats: [
      { value: 1.5, decimals: 1, suffix: "+", label: "years building production systems" },
      { value: 4, label: "systems in real-world use (SaaS, e-commerce, desktop and management)" },
      { value: 200, prefix: "~", label: "orders per month on SimpleBuy" },
      { value: 600, label: "products digitized for Mielissimo" },
      { value: 105, label: "members managed at Club Judicial" },
      { value: 0.83, decimals: 2, label: "AUC on my dropout prediction model" }
    ],
    experience: {
      simplebuy: {
        role: "Co-founder & Backend / Full Stack Developer",
        org: "SimpleBuy",
        period: "2025 – present",
        type: "SaaS · team of 4 · in production",
        summary: "A SaaS for online stores and order management for small businesses. We built it as a team of 4 and it's live in production, with real businesses using it.",
        bullets: [
          "Launched the platform used by <strong>3 businesses</strong>, processing about <strong>200 orders and USD 3,000 per month</strong>. The REST API runs on Node.js, Express and MongoDB.",
          "Designed a <strong>multi-tenant architecture</strong> where each business gets its own subdomain: onboarding a new one takes <strong>3 minutes</strong>.",
          "Integrated <strong>Mercado Pago with webhooks</strong> that verify every transaction: <strong>zero lost payments</strong> since launch.",
          "Automated store opening and notifications to businesses via Telegram and email with node-cron jobs.",
          "Secured access with JWT (access and refresh tokens), login rate limiting and subdomain-restricted CORS.",
          "Stored images for about 200 products in AWS S3 with presigned URLs, without exposing the storage.",
          "Built the frontend with React and Vite, and validated the main flows with end-to-end tests in Playwright."
        ]
      },
      freelance: {
        role: "Freelance Developer",
        org: "Management systems for small businesses",
        period: "2026 – present",
        type: "Freelance · end to end",
        summary: "I build custom systems for local businesses: I gather what they need, quote, build and deliver.",
        bullets: [
          "<strong>Mielissimo</strong> 🍬 Digitized sales for a candy store with <strong>600 products</strong>: I built its online store (mielissimo.com.ar) and a point-of-sale system with barcode scanning, on a REST API with Node.js, Express and PostgreSQL (Supabase), with versioned migrations, deployed on Railway and Vercel.",
          "<strong>Panadería Catalina</strong> 🥐 In <strong>2 months</strong> I delivered a desktop system (Electron and SQLite) that let the bakery calculate <strong>the cost of each recipe for the first time</strong>, with cash register, sales and Mercado Pago QR payments. I gathered the requirements, quoted and delivered the project."
        ]
      },
      club: {
        role: "Database Owner",
        org: "Club Judicial Villa Mercedes",
        period: "2026",
        type: "Professional internship (PPS) · team of 3 · in production",
        summary: "A management system for members, rentals, dues and payments that we built as a team of 3 for my professional internship. It's live in production.",
        bullets: [
          "Put into production the database that manages <strong>105 members</strong> with their rentals, dues and partial payments, with a relational model in <strong>MySQL 8</strong> (InnoDB, normalized to 3NF).",
          "Gathered and analyzed <strong>31 use cases</strong> together with the client and the team.",
          "Sped up reporting queries with B-Tree and FULLTEXT indexes, generated columns and summary tables.",
          "Goodbye manual work: wrote MySQL scheduled events that release unpaid reservations automatically after 1 hour.",
          "Built an Excel spreadsheet import with rollback on any error, so a payment never gets half-loaded.",
          "Evolved the schema with versioned migrations, and we worked with GitFlow, pull requests and CI/CD on GitHub Actions running Playwright E2E tests on every PR."
        ]
      },
      tesis: {
        role: "Final Degree Project",
        org: "AI-based early warning for university dropout · UNViMe",
        period: "2026 – in progress",
        type: "Research · PROIPRO IA0425 · Data & AI",
        summary: "My engineering thesis: using the university's real data to spot students at risk of dropping out early, so tutors can reach them in time.",
        bullets: [
          "Built a predictive model with scikit-learn that outperforms the project's previous model: an <strong>AUC of 0.83</strong>, identifying <strong>4 out of 5 dropouts</strong> by contacting only half of the cohort.",
          "Developed the SQL ETL over the SIU-Guaraní PostgreSQL database: <strong>905 students, 5 cohorts and 38 variables</strong> covering enrollments, logins, courses and census data.",
          "Ensured dataset quality with 14 automated edge-case validations and a data leakage check. When an audit found post-cutoff data, I fixed the extraction and the reported metric.",
          "Helped install and configure a Linux server at the university to increase the project's computing capacity.",
          "Built a <strong>local RAG system</strong> (BGE-M3 embeddings, ChromaDB and an LLM on Ollama) with a web interface so tutors can query the data.",
          "Complied with Argentina's data protection law (Ley 25.326) by anonymizing the data with salted SHA-256 hashing."
        ]
      }
    },
    filters: [
      { id: "all", label: "All" },
      { id: "prod", label: "In production" },
      { id: "ai", label: "Data & AI" },
      { id: "personal", label: "Side projects" }
    ],
    art: { costs: "Costs", cash: "Cash", sub: "what a play!", opportunity: "verified opportunity" },
    projects: {
      simplebuy: {
        title: "SimpleBuy", badge: "In production", role: "Co-founder · Backend / Full Stack",
        tagline: "Your online store in minutes",
        desc: "Multi-tenant SaaS for online stores and orders: every business on its own subdomain, Mercado Pago payments verified via webhooks and automatic Telegram and email notifications.",
        alt: "Screenshot of the SimpleBuy home page"
      },
      mielissimo: {
        title: "Mielissimo", badge: "In production", role: "Freelance",
        tagline: "Online store + point of sale",
        desc: "Digitized sales for a candy store with 600 products: an e-commerce site and a point of sale with barcode scanning on a REST API with PostgreSQL.",
        alt: "Screenshot of the Mielissimo online store"
      },
      club: {
        title: "Club Judicial VM", badge: "In production", role: "Internship · Database",
        tagline: "Members, rentals, dues and payments",
        desc: "The club's management system. I owned the database: MySQL 8 in 3NF, scheduled events, FULLTEXT indexes and an Excel import with rollback.",
        alt: "Screenshot of the Club Judicial Villa Mercedes website"
      },
      panaderia: {
        title: "Panadería Catalina", badge: "Delivered", role: "Freelance",
        tagline: "Costs, cash register and QR payments",
        desc: "Desktop app that let a bakery calculate the cost of each recipe for the first time, with cash register, sales and Mercado Pago QR payments. Delivered in 2 months."
      },
      tesis: {
        title: "Dropout early warning", badge: "Thesis in progress", role: "Final project · UNViMe",
        tagline: "Detect early, reach out in time",
        desc: "Predictive model (AUC 0.83) on real SIU-Guaraní data that catches 4 out of 5 dropouts, plus a local RAG so tutors can query the data."
      },
      arbitraje: {
        title: "ArbitrajeBot", badge: "Side project", role: "Personal",
        tagline: "A 24/7 crypto opportunity hunter",
        desc: "A service that monitors 10 exchanges in parallel and verifies every opportunity against the real API before alerting. Exponential backoff, rate limits, deduplication and Telegram/WhatsApp alerts."
      },
      clips: {
        title: "Clip Factory", badge: "Side project", role: "Personal",
        tagline: "From a 6-hour stream to ready-to-post clips",
        desc: "A pipeline that transcribes 1–6 hour streams with Whisper, scores the best moments and renders vertical clips with subtitles. About 100 clips so far."
      }
    },
    stack: [
      { icon: "🧠", title: "Languages", items: ["JavaScript (Node.js)", "Python", "SQL", "TypeScript", "Java"], note: "TypeScript and Java at an academic level." },
      { icon: "⚙️", title: "Backend", items: ["REST APIs", "Express", "FastAPI", "JWT", "Webhooks", "node-cron", "MySQL events", "Multi-tenant"] },
      { icon: "🗄️", title: "Databases", items: ["PostgreSQL", "MySQL", "MongoDB", "SQLite", "ChromaDB", "Data modeling", "Indexing", "Migrations"] },
      { icon: "📊", title: "Data & AI", items: ["ETL", "Data quality", "pandas", "scikit-learn", "SHAP", "RAG", "LLMs (Ollama)"] },
      { icon: "☁️", title: "DevOps & cloud", items: ["Git", "GitFlow", "GitHub Actions", "Docker", "Linux", "AWS S3", "Railway", "Vercel", "Supabase"] },
      { icon: "🧪", title: "Testing, frontend & more", items: ["pytest", "Playwright (E2E)", "React", "Vite", "Material UI", "Electron", "Scrum"] }
    ],
    education: [
      { icon: "🎓", title: "Information Systems Engineering", inst: "Universidad Nacional de Villa Mercedes (UNViMe)", period: "2022 – present",
        status: [{ done: true, text: "All coursework completed" }, { done: true, text: "Professional internship completed" }, { done: false, text: "Thesis in progress: AI-based dropout early warning" }] },
      { icon: "📜", title: "Information Systems Analyst", inst: "UNViMe · intermediate degree", period: "2022 – 2025",
        status: [{ done: true, text: "Graduated!" }] }
    ],
    languages: {
      icon: "🗣️", title: "Languages",
      items: [{ name: "Spanish", level: "Native", dots: 5 }, { name: "English", level: "Basic–intermediate · comfortable reading technical docs", dots: 3 }]
    },
    contact: {
      text: "I'm open to new opportunities as a <strong>Backend Developer</strong>, and to freelance projects for businesses too. If you have an offer, a question or just want to swap ideas, reach out: I reply fast (and with good vibes).",
      linkedin: "Message me on LinkedIn",
      github: "Check out my GitHub",
      note: "📍 Villa Mercedes, San Luis, Argentina · 🧳 Open to relocating anywhere in Argentina"
    }
  }
};
