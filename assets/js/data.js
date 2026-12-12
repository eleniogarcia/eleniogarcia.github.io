/* Todos los textos del portfolio, en español (es) e inglés (en).
   Editá acá y el sitio se arma solo. */
window.CONTENT = {
  links: {
    github: "https://github.com/eleniogarcia",
    linkedin: "https://www.linkedin.com/in/elenio-garcia-bustamante-497587229",
    site: "https://eleniogarcia.github.io/"
  },
  shared: {
    panels: [
      {
        id: "simplebuy",
        url: "https://simplebuy.com.ar",
        domain: "simplebuy.com.ar",
        image: "assets/img/simplebuy.webp",
        w: 1100,
        h: 2956
      },
      {
        id: "mielissimo",
        url: "https://mielissimo.com.ar",
        domain: "mielissimo.com.ar",
        image: "assets/img/mielissimo.webp",
        w: 1100,
        h: 2492
      },
      {
        id: "club",
        url: "https://clubjudicialvm.com.ar",
        domain: "clubjudicialvm.com.ar",
        image: "assets/img/clubjudicial.webp",
        w: 1100,
        h: 683
      }
    ],
    more: ["tesis", "panaderia", "arbitraje", "clips"],
    tags: {
      simplebuy: ["Node.js", "Express", "MongoDB", "React", "Mercado Pago", "AWS S3"],
      mielissimo: ["Node.js", "Express", "PostgreSQL", "Supabase", "Vercel"],
      club: ["MySQL 8", "GitHub Actions", "Playwright"],
      panaderia: ["Electron", "SQLite", "Mercado Pago QR"],
      tesis: ["Python", "scikit-learn", "SHAP", "PostgreSQL", "RAG", "Ollama"],
      arbitraje: ["Python", "asyncio", "FastAPI", "SQLAlchemy", "Docker", "pytest"],
      clips: ["Python", "Whisper", "FFmpeg"]
    },
    experience: ["simplebuy", "freelance", "club", "tesis"],
    icons: {
      "JavaScript (Node.js)": "nodejs",
      Python: "python",
      TypeScript: "typescript",
      Java: "java",
      Express: "express",
      FastAPI: "fastapi",
      PostgreSQL: "postgresql",
      MySQL: "mysql",
      MongoDB: "mongodb",
      SQLite: "sqlite",
      Supabase: "supabase",
      pandas: "pandas",
      "scikit-learn": "scikitlearn",
      "LLMs (Ollama)": "ollama",
      Git: "git",
      "GitHub Actions": "githubactions",
      Docker: "docker",
      Linux: "linux",
      Railway: "railway",
      Vercel: "vercel",
      pytest: "pytest",
      "Playwright (E2E)": "playwright",
      React: "react",
      Vite: "vitejs",
      "Material UI": "materialui",
      Electron: "electron"
    },
    deep: ["mysql", "sqlite", "electron", "githubactions"],
    mono: ["express", "vercel", "railway", "ollama", "pandas", "linux"]
  },
  es: {
    meta: {
      title: "Elenio García Bustamante · Backend Developer",
      description: "Portfolio de Elenio García Bustamante, Backend Developer (Node.js · Python · SQL) de Villa Mercedes, San Luis. Cofundador de SimpleBuy. APIs, bases de datos, pagos y automatización."
    },
    nav: {
      projects: "Proyectos",
      experience: "Experiencia",
      about: "Sobre mí",
      stack: "Stack",
      contact: "Contacto"
    },
    ui: {
      skip: "Saltar al contenido",
      theme: "Cambiar entre modo claro y oscuro",
      lang: "Switch to English",
      visit: "Visitar",
      more: "Ver todo lo que hice",
      repos: "Ver mis repositorios",
      privateNote: "El código de clientes y de equipo es privado. Si querés verlo por dentro, te lo muestro en una llamada.",
      mate: "Cebame un mate",
      rights: "Elenio García Bustamante, Villa Mercedes, San Luis"
    },
    hero: {
      lead: "Hago el backend de sistemas que usan comercios de verdad: APIs, bases de datos y pagos.",
      text: "Soy backend developer de Villa Mercedes, San Luis, y cofundador de SimpleBuy. Estoy buscando mi próximo equipo.",
      cta1: "Ver proyectos",
      cta2: "Escribime por LinkedIn",
      barcode: "Mi último año en GitHub. Cada barra es una semana: más gruesa, más actividad.",
      week: "Semana del"
    },
    sections: {
      projects: "Proyectos",
      more: "También hice",
      experience: "Experiencia",
      about: "Sobre mí",
      stack: "Con qué trabajo",
      education: "Formación",
      languages: "Idiomas"
    },
    about: [
      "Trabajo con Node.js, Python y SQL hace más de un año y medio, siempre en sistemas que terminan en producción. Me ocupo de todo el recorrido: hablar con el cliente, modelar los datos, escribir la API y dejarla andando.",
      "Estoy terminando Ingeniería en Sistemas en la UNViMe. Mi tesis usa machine learning para detectar a tiempo qué estudiantes pueden dejar la carrera.",
      "Me gusta entender el problema antes de escribir la primera línea, y trabajar en equipo. Puedo mudarme a cualquier lugar de Argentina."
    ],
    contact: {
      word: "Charlemos",
      text: "Si tenés una búsqueda de backend, un sistema para tu negocio o una duda sobre algo de lo que viste acá, escribime."
    },
    projects: {
      simplebuy: {
        title: "SimpleBuy",
        role: "Cofundador, Backend / Full Stack",
        desc: "SaaS multi-tenant de tiendas online y pedidos: cada comercio con su subdominio, pagos con Mercado Pago verificados por webhooks y avisos automáticos por Telegram y email.",
        alt: "Captura de la página de inicio de SimpleBuy"
      },
      mielissimo: {
        title: "Mielissimo",
        role: "Freelance",
        desc: "Digitalicé las ventas de una tienda de dulces con 600 productos: e-commerce y un punto de venta con lector de código de barras sobre una API REST con PostgreSQL.",
        alt: "Captura de la tienda online de Mielissimo"
      },
      club: {
        title: "Club Judicial VM",
        role: "PPS, Base de datos",
        desc: "El sistema de gestión del club. Fui responsable de la base de datos: MySQL 8 en 3FN, eventos programados, índices FULLTEXT e importación de Excel con rollback.",
        alt: "Captura del sitio del Club Judicial Villa Mercedes"
      },
      panaderia: {
        title: "Panadería Catalina",
        role: "Freelance",
        desc: "App de escritorio que le permitió a la panadería calcular por primera vez el costo de cada receta, con caja, ventas y cobro por QR de Mercado Pago. Entregada en 2 meses."
      },
      tesis: {
        title: "Alerta temprana de abandono",
        role: "Proyecto final, UNViMe",
        desc: "Modelo predictivo (AUC 0,83) sobre datos reales de SIU-Guaraní que detecta 4 de cada 5 abandonos, más un RAG local para que los tutores consulten la información."
      },
      arbitraje: {
        title: "ArbitrajeBot",
        role: "Side project",
        desc: "Servicio que monitorea 10 exchanges en paralelo y verifica cada oportunidad contra la API real antes de alertar. Backoff exponencial, rate limits, deduplicación y avisos por Telegram y WhatsApp."
      },
      clips: {
        title: "Clip Factory",
        role: "Side project",
        desc: "Pipeline que transcribe transmisiones de 1 a 6 horas con Whisper, puntúa los mejores momentos y genera clips verticales con subtítulos. Ya generó cerca de 100."
      }
    },
    experience: {
      simplebuy: {
        role: "Cofundador y Desarrollador Backend / Full Stack",
        org: "SimpleBuy",
        period: "2025 a hoy",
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
        period: "2026 a hoy",
        summary: "Hago sistemas a medida para negocios de la zona: relevo lo que necesitan, cotizo, desarrollo y entrego.",
        bullets: [
          "<strong>Mielissimo.</strong> Digitalicé las ventas de una tienda de dulces con <strong>600 productos</strong>: le hice la tienda online (mielissimo.com.ar) y un punto de venta con lector de código de barras, sobre una API REST en Node.js, Express y PostgreSQL (Supabase), con migraciones versionadas y deploy en Railway y Vercel.",
          "<strong>Panadería Catalina.</strong> En <strong>2 meses</strong> entregué un sistema de escritorio (Electron y SQLite) que le permitió calcular <strong>por primera vez el costo de cada receta</strong>, con caja, ventas y cobro por QR de Mercado Pago. Relevé los requisitos, coticé y entregué el proyecto."
        ]
      },
      club: {
        role: "Responsable de Base de Datos",
        org: "Club Judicial Villa Mercedes",
        period: "2026",
        summary: "Sistema de gestión de socios, alquileres, cuotas y pagos que hicimos entre 3 para mi Práctica Profesional Supervisada. Hoy está en producción.",
        bullets: [
          "Puse en producción la base de datos que administra <strong>105 socios</strong> con sus alquileres, cuotas y pagos parciales, con un modelo relacional en <strong>MySQL 8</strong> (InnoDB, normalizado a 3FN).",
          "Relevé y analicé <strong>31 casos de uso</strong> junto al cliente y al equipo.",
          "Aceleré los reportes con índices B-Tree y FULLTEXT, columnas generadas y tablas resumen.",
          "Programé eventos de MySQL que liberan solas las reservas sin seña después de 1 hora.",
          "Armé una importación de planillas Excel con rollback ante cualquier error, para que nunca quede un pago cargado a medias.",
          "Evolucioné el esquema con migraciones versionadas, y trabajamos con GitFlow, pull requests y CI/CD en GitHub Actions, con tests E2E en Playwright en cada PR."
        ]
      },
      tesis: {
        role: "Proyecto Final de Carrera",
        org: "Alerta temprana de abandono universitario con IA · UNViMe",
        period: "2026 a hoy",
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
    stack: [
      {
        title: "Lenguajes",
        items: ["JavaScript (Node.js)", "Python", "SQL", "TypeScript", "Java"],
        note: "TypeScript y Java a nivel académico."
      },
      {
        title: "Backend",
        items: ["APIs REST", "Express", "FastAPI", "JWT", "Webhooks", "node-cron", "Eventos de MySQL", "Multi-tenant"]
      },
      {
        title: "Bases de datos",
        items: ["PostgreSQL", "MySQL", "MongoDB", "SQLite", "ChromaDB", "Modelado", "Índices", "Migraciones"]
      },
      {
        title: "Datos e IA",
        items: ["ETL", "Calidad de datos", "pandas", "scikit-learn", "SHAP", "RAG", "LLMs (Ollama)"]
      },
      {
        title: "DevOps y cloud",
        items: ["Git", "GitFlow", "GitHub Actions", "Docker", "Linux", "AWS S3", "Railway", "Vercel", "Supabase"]
      },
      {
        title: "Testing, frontend y más",
        items: ["pytest", "Playwright (E2E)", "React", "Vite", "Material UI", "Electron", "Scrum"]
      }
    ],
    education: [
      {
        title: "Ingeniería en Sistemas de Información",
        inst: "Universidad Nacional de Villa Mercedes (UNViMe)",
        period: "2022 a hoy",
        status: [
          "Cursada completa",
          "Práctica Profesional Supervisada completa",
          "Tesis en curso: alerta temprana de abandono con IA"
        ]
      },
      {
        title: "Analista en Sistemas de Información",
        inst: "UNViMe, título intermedio",
        period: "2022 a 2025",
        status: ["Recibido"]
      }
    ],
    languages: [
      {
        name: "Español",
        level: "Nativo"
      },
      {
        name: "Inglés",
        level: "Básico-intermedio, leo documentación técnica"
      }
    ]
  },
  en: {
    meta: {
      title: "Elenio García Bustamante · Backend Developer",
      description: "Portfolio of Elenio García Bustamante, Backend Developer (Node.js · Python · SQL) from Villa Mercedes, San Luis, Argentina. Co-founder of SimpleBuy. APIs, databases, payments and automation."
    },
    nav: {
      projects: "Projects",
      experience: "Experience",
      about: "About",
      stack: "Stack",
      contact: "Contact"
    },
    ui: {
      skip: "Skip to content",
      theme: "Toggle light and dark mode",
      lang: "Cambiar a español",
      visit: "Visit",
      more: "See everything I did",
      repos: "See my repositories",
      privateNote: "Client and team code is private. If you want to see how it works inside, I can walk you through it on a call.",
      mate: "Pour me a mate",
      rights: "Elenio García Bustamante, Villa Mercedes, Argentina"
    },
    hero: {
      lead: "I build the backend of systems real shops run on: APIs, databases and payments.",
      text: "I'm a backend developer from Villa Mercedes, Argentina, and co-founder of SimpleBuy. I'm looking for my next team.",
      cta1: "See projects",
      cta2: "Message me on LinkedIn",
      barcode: "My last year on GitHub. Each bar is a week: the thicker the bar, the more activity.",
      week: "Week of"
    },
    sections: {
      projects: "Projects",
      more: "I also built",
      experience: "Experience",
      about: "About me",
      stack: "What I work with",
      education: "Education",
      languages: "Languages"
    },
    about: [
      "I've worked with Node.js, Python and SQL for over a year and a half, always on systems that end up in production. I cover the whole path: talking to the client, modelling the data, writing the API and keeping it running.",
      "I'm finishing a degree in Information Systems Engineering at UNViMe. My thesis uses machine learning to spot early which students may drop out.",
      "I like to understand the problem before writing the first line, and I like working in a team. I can relocate anywhere in Argentina."
    ],
    contact: {
      word: "Let's talk",
      text: "If you have a backend role, need a system for your business or want to ask about anything you saw here, write to me."
    },
    projects: {
      simplebuy: {
        title: "SimpleBuy",
        role: "Co-founder, Backend / Full Stack",
        desc: "Multi-tenant SaaS for online stores and orders: every business on its own subdomain, Mercado Pago payments verified via webhooks and automatic Telegram and email notifications.",
        alt: "Screenshot of the SimpleBuy home page"
      },
      mielissimo: {
        title: "Mielissimo",
        role: "Freelance",
        desc: "Digitized sales for a candy store with 600 products: an e-commerce site and a point of sale with barcode scanning on a REST API with PostgreSQL.",
        alt: "Screenshot of the Mielissimo online store"
      },
      club: {
        title: "Club Judicial VM",
        role: "Internship, Database",
        desc: "The club's management system. I owned the database: MySQL 8 in 3NF, scheduled events, FULLTEXT indexes and an Excel import with rollback.",
        alt: "Screenshot of the Club Judicial Villa Mercedes website"
      },
      panaderia: {
        title: "Panadería Catalina",
        role: "Freelance",
        desc: "Desktop app that let a bakery calculate the cost of each recipe for the first time, with cash register, sales and Mercado Pago QR payments. Delivered in 2 months."
      },
      tesis: {
        title: "Dropout early warning",
        role: "Final project, UNViMe",
        desc: "Predictive model (AUC 0.83) on real SIU-Guaraní data that catches 4 out of 5 dropouts, plus a local RAG so tutors can query the data."
      },
      arbitraje: {
        title: "ArbitrajeBot",
        role: "Personal",
        desc: "A service that monitors 10 exchanges in parallel and verifies every opportunity against the real API before alerting. Exponential backoff, rate limits, deduplication and Telegram/WhatsApp alerts."
      },
      clips: {
        title: "Clip Factory",
        role: "Personal",
        desc: "A pipeline that transcribes 1–6 hour streams with Whisper, scores the best moments and renders vertical clips with subtitles. About 100 clips so far."
      }
    },
    experience: {
      simplebuy: {
        role: "Co-founder & Backend / Full Stack Developer",
        org: "SimpleBuy",
        period: "2025 to present",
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
        period: "2026 to present",
        summary: "I build custom systems for local businesses: I gather what they need, quote, build and deliver.",
        bullets: [
          "<strong>Mielissimo.</strong> Digitized sales for a candy store with <strong>600 products</strong>: I built its online store (mielissimo.com.ar) and a point-of-sale system with barcode scanning, on a REST API with Node.js, Express and PostgreSQL (Supabase), with versioned migrations, deployed on Railway and Vercel.",
          "<strong>Panadería Catalina.</strong> In <strong>2 months</strong> I delivered a desktop system (Electron and SQLite) that let the bakery calculate <strong>the cost of each recipe for the first time</strong>, with cash register, sales and Mercado Pago QR payments. I gathered the requirements, quoted and delivered the project."
        ]
      },
      club: {
        role: "Database Owner",
        org: "Club Judicial Villa Mercedes",
        period: "2026",
        summary: "A management system for members, rentals, dues and payments that we built as a team of 3 for my professional internship. It's live in production.",
        bullets: [
          "Put into production the database that manages <strong>105 members</strong> with their rentals, dues and partial payments, with a relational model in <strong>MySQL 8</strong> (InnoDB, normalized to 3NF).",
          "Gathered and analyzed <strong>31 use cases</strong> together with the client and the team.",
          "Sped up reporting queries with B-Tree and FULLTEXT indexes, generated columns and summary tables.",
          "Wrote MySQL scheduled events that release unpaid reservations automatically after 1 hour.",
          "Built an Excel spreadsheet import with rollback on any error, so a payment never gets half-loaded.",
          "Evolved the schema with versioned migrations, and we worked with GitFlow, pull requests and CI/CD on GitHub Actions running Playwright E2E tests on every PR."
        ]
      },
      tesis: {
        role: "Final Degree Project",
        org: "AI-based early warning for university dropout · UNViMe",
        period: "2026 to date",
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
    stack: [
      {
        title: "Languages",
        items: ["JavaScript (Node.js)", "Python", "SQL", "TypeScript", "Java"],
        note: "TypeScript and Java at an academic level."
      },
      {
        title: "Backend",
        items: ["REST APIs", "Express", "FastAPI", "JWT", "Webhooks", "node-cron", "MySQL events", "Multi-tenant"]
      },
      {
        title: "Databases",
        items: ["PostgreSQL", "MySQL", "MongoDB", "SQLite", "ChromaDB", "Data modeling", "Indexing", "Migrations"]
      },
      {
        title: "Data & AI",
        items: ["ETL", "Data quality", "pandas", "scikit-learn", "SHAP", "RAG", "LLMs (Ollama)"]
      },
      {
        title: "DevOps & cloud",
        items: ["Git", "GitFlow", "GitHub Actions", "Docker", "Linux", "AWS S3", "Railway", "Vercel", "Supabase"]
      },
      {
        title: "Testing, frontend & more",
        items: ["pytest", "Playwright (E2E)", "React", "Vite", "Material UI", "Electron", "Scrum"]
      }
    ],
    education: [
      {
        title: "Information Systems Engineering",
        inst: "Universidad Nacional de Villa Mercedes (UNViMe)",
        period: "2022 to present",
        status: [
          "All coursework completed",
          "Professional internship completed",
          "Thesis in progress: AI-based dropout early warning"
        ]
      },
      {
        title: "Information Systems Analyst",
        inst: "UNViMe, intermediate degree",
        period: "2022 to 2025",
        status: ["Graduated"]
      }
    ],
    languages: [
      {
        name: "Spanish",
        level: "Native"
      },
      {
        name: "English",
        level: "Basic–intermediate, comfortable reading technical docs"
      }
    ]
  }
};
