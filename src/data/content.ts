/**
 * Todo el contenido de la web, en los tres idiomas.
 * Para cambiar un texto, cámbialo aquí: las páginas y el CV lo leen de este fichero.
 */
export const LANGS = ["en", "es", "fr"] as const;
export type Lang = (typeof LANGS)[number];
export type L = Record<Lang, string>;

export const SITE = "https://www.pablogrius.com";

export const profile = {
  name: "Pablo García Rius",
  handle: "pablogrius",
  email: "pablogrius@gmail.com",
  github: "https://github.com/PabloRius",
  linkedin: "https://www.linkedin.com/in/pablo-rius",
  /** Foto del hero (en /public). Hay también /photo.jpg para OG y JSON-LD */
  photo: "/photo.webp" as string | null,
  role: {
    en: "Data & Automation Engineer",
    es: "Ingeniero de Datos y Automatización",
    fr: "Ingénieur Données & Automatisation",
  } satisfies L,
  headline: {
    en: "I build scrapers and data pipelines that run on their own.",
    es: "Construyo scrapers y pipelines de datos que funcionan solos.",
    fr: "Je construis des scrapers et des pipelines de données qui tournent tout seuls.",
  } satisfies L,
  intro: {
    en: "Software engineer focused on the Python ecosystem. I lead data extraction at ComexSoft, where my scrapers feed automated retail reports across 11 countries. Outside work I ship small products end to end: idea, code, infrastructure and the boring parts that keep them alive.",
    es: "Ingeniero de software centrado en el ecosistema Python. Lidero la extracción de datos en ComexSoft, donde mis scrapers alimentan informes automáticos de retail en 11 países. Fuera del trabajo saco adelante productos pequeños de principio a fin: idea, código, infraestructura y la parte aburrida que los mantiene vivos.",
    fr: "Ingénieur logiciel spécialisé dans l'écosystème Python. Je dirige l'extraction de données chez ComexSoft, où mes scrapers alimentent des rapports retail automatisés dans 11 pays. En dehors du travail, je mène de petits produits de bout en bout : idée, code, infrastructure et tout ce qui les fait tenir dans la durée.",
  } satisfies L,
  now: {
    en: "Data Extraction Lead at ComexSoft",
    es: "Responsable de extracción de datos en ComexSoft",
    fr: "Responsable de l'extraction de données chez ComexSoft",
  } satisfies L,
};

export const stats: Array<{ value: string; label: L }> = [
  { value: "60+", label: { en: "scrapers in production", es: "scrapers en producción", fr: "scrapers en production" } },
  { value: "11", label: { en: "countries covered", es: "países cubiertos", fr: "pays couverts" } },
  { value: "−50%", label: { en: "proxy costs, same reliability", es: "coste en proxies, misma fiabilidad", fr: "coût des proxies, même fiabilité" } },
  { value: "5", label: { en: "side projects shipped", es: "proyectos propios en marcha", fr: "projets personnels lancés" } },
];

// ---------------------------------------------------------------------------
// Proyectos
// ---------------------------------------------------------------------------

export type ProjectStatus = "live" | "personal" | "building";
export const STATUS_LABEL: Record<ProjectStatus, L> = {
  live: { en: "Live", es: "En producción", fr: "En ligne" },
  personal: { en: "Personal use", es: "Uso personal", fr: "Usage personnel" },
  building: { en: "In progress", es: "En desarrollo", fr: "En cours" },
};

export type Project = {
  slug: string;
  name: string;
  status: ProjectStatus;
  year: string;
  url?: string;
  repo?: string;
  image?: string;
  tagline: L;
  description: L;
  highlights: Record<Lang, string[]>;
  stack: string[];
  featured?: boolean;
};

export const projects: Project[] = [
  {
    slug: "la-necroporra",
    name: "La Necroporra",
    status: "live",
    year: "2025 —",
    url: "https://www.lanecroporra.com",
    repo: "https://github.com/PabloRius/lanecroporra",
    image: "/projects/necroporra.png",
    featured: true,
    tagline: {
      en: "A dead pool for groups of friends. Dark humour, serious engineering.",
      es: "La porra de famosos para grupos de amigos. Humor negro, ingeniería seria.",
      fr: "Le « dead pool » entre amis. Humour noir, ingénierie sérieuse.",
    },
    description: {
      en: "Each player picks a list of celebrities before the season closes; every death on your list scores a point. I built the whole product: game rules, automatic scoring, notifications and the infrastructure behind it. It has 120+ registered players.",
      es: "Cada jugador elige una lista de famosos antes del cierre de la temporada y cada fallecimiento de su lista suma un punto. He construido el producto entero: reglas del juego, puntuación automática, avisos y la infraestructura que lo sostiene. Tiene más de 120 jugadores registrados.",
      fr: "Chaque joueur choisit une liste de célébrités avant la clôture de la saison ; chaque décès de sa liste rapporte un point. J'ai construit tout le produit : règles du jeu, score automatique, notifications et l'infrastructure derrière. Plus de 120 joueurs inscrits.",
    },
    highlights: {
      en: [
        "Deaths are detected daily from Wikidata and only confirmed after 48 hours, so hoaxes and vandalism never score.",
        "Yearly seasons with list windows, per-group age rules and automatic archiving, all enforced by Firestore security rules (56 tests).",
        "Monthly email digests with one-click unsubscribe, an admin digest, and shareable obituary cards.",
        "SEO, blog and Open Graph images to bring in new groups.",
      ],
      es: [
        "Los fallecimientos se detectan a diario en Wikidata y solo se confirman tras 48 horas, así que los bulos y el vandalismo nunca puntúan.",
        "Temporadas anuales con ventanas para las listas, reglas de edad por grupo y archivado automático, todo protegido por reglas de seguridad de Firestore (56 tests).",
        "Resúmenes mensuales por email con baja en un clic, resumen para administración y esquelas para compartir.",
        "SEO, blog e imágenes Open Graph para atraer grupos nuevos.",
      ],
      fr: [
        "Les décès sont détectés chaque jour sur Wikidata et confirmés seulement après 48 heures : les canulars et le vandalisme ne rapportent jamais de points.",
        "Saisons annuelles avec fenêtres de listes, règles d'âge par groupe et archivage automatique, le tout protégé par des règles de sécurité Firestore (56 tests).",
        "Résumés mensuels par e-mail avec désinscription en un clic, résumé d'administration et avis de décès partageables.",
        "SEO, blog et images Open Graph pour attirer de nouveaux groupes.",
      ],
    },
    stack: ["Next.js", "TypeScript", "Firebase", "Vercel Cron", "Resend", "Wikidata"],
  },
  {
    slug: "neigh-app",
    name: "neigh-app",
    status: "building",
    year: "2026 —",
    repo: "https://github.com/PabloRius/neigh-app",
    tagline: {
      en: "My household in one app: finances, pantry, trips and plans.",
      es: "Mi casa en una app: finanzas, despensa, viajes y planes.",
      fr: "Ma maison dans une app : finances, garde-manger, voyages et projets.",
    },
    description: {
      en: "A personal web and mobile app I use every day. It tracks finances and budgets, the pantry, shared trips (including what other people paid) and a diary. It also exposes the finances to AI agents through its own MCP server.",
      es: "Una app web y móvil que uso a diario. Lleva las finanzas y los presupuestos, la despensa, los viajes compartidos (incluido lo que pagan otros) y un diario. Además expone las finanzas a agentes de IA con su propio servidor MCP.",
      fr: "Une application web et mobile que j'utilise tous les jours : finances et budgets, garde-manger, voyages partagés (y compris ce que paient les autres) et un journal. Elle expose aussi les finances à des agents IA via son propre serveur MCP.",
    },
    highlights: {
      en: [
        "pnpm monorepo: Next.js web app and Expo (React Native) mobile app sharing Firebase.",
        "Remote MCP server and a plain HTTP API so Claude or any script can read and update the finances.",
        "Strict TypeScript, lint and formatting on every commit, reproducible dev environment with Nix flakes.",
      ],
      es: [
        "Monorepo con pnpm: web en Next.js y app móvil en Expo (React Native) compartiendo Firebase.",
        "Servidor MCP remoto y API HTTP para que Claude o cualquier script consulte y actualice las finanzas.",
        "TypeScript estricto, lint y formato en cada commit, y entorno reproducible con Nix flakes.",
      ],
      fr: [
        "Monorepo pnpm : application web Next.js et application mobile Expo (React Native) partageant Firebase.",
        "Serveur MCP distant et API HTTP pour que Claude ou n'importe quel script lise et mette à jour les finances.",
        "TypeScript strict, lint et formatage à chaque commit, environnement reproductible avec Nix flakes.",
      ],
    },
    stack: ["Next.js", "React Native", "Expo", "Firebase", "MCP", "Nix"],
  },
  {
    slug: "trackers",
    name: "Trackers",
    status: "personal",
    year: "2025 —",
    repo: "https://github.com/PabloRius/Trackers",
    tagline: {
      en: "Price tracking for the products I care about, with email alerts.",
      es: "Seguimiento de precios de lo que me interesa, con avisos por email.",
      fr: "Suivi des prix des produits qui m'intéressent, avec alertes par e-mail.",
    },
    description: {
      en: "Daily scrapers for several shops, a small web UI to add products by pasting a URL, price history charts, and emails when a price changes or something comes back in stock. It can also follow a whole category and report what entered, left or moved.",
      es: "Scrapers diarios de varias tiendas, una pequeña interfaz web para añadir productos pegando su URL, gráficos de histórico y emails cuando cambia un precio o algo vuelve a estar disponible. También puede vigilar una categoría entera y contar qué entra, sale o cambia de puesto.",
      fr: "Scrapers quotidiens pour plusieurs boutiques, une petite interface web pour ajouter un produit en collant son URL, historique des prix en graphique et e-mails quand un prix change ou qu'un article revient en stock. Peut aussi suivre une catégorie entière.",
    },
    highlights: {
      en: [
        "Zero dependencies: plain Node 22 running TypeScript directly.",
        "One file per shop; adding a store doesn't touch the rest of the system.",
        "Separate channels: price alerts go to whoever follows the product, broken-scraper alerts go to me.",
      ],
      es: [
        "Sin dependencias: Node 22 ejecutando TypeScript directamente.",
        "Un fichero por tienda: añadir una no toca el resto del sistema.",
        "Canales separados: los avisos de precio van a quien sigue el producto; los de scraper roto, a mí.",
      ],
      fr: [
        "Zéro dépendance : Node 22 qui exécute directement du TypeScript.",
        "Un fichier par boutique : en ajouter une ne touche pas au reste.",
        "Canaux séparés : les alertes de prix vont à qui suit le produit, les pannes de scraper à moi.",
      ],
    },
    stack: ["Node.js", "TypeScript", "Supabase", "Postgres", "SMTP"],
  },
  {
    slug: "planvive",
    name: "Plan Vive tracker",
    status: "personal",
    year: "2026",
    repo: "https://github.com/PabloRius/planvive",
    tagline: {
      en: "Daily snapshots of Madrid's public housing waiting list.",
      es: "Fotos diarias de la lista de solicitantes del Plan Vive de Madrid.",
      fr: "Instantanés quotidiens de la liste d'attente du logement public à Madrid.",
    },
    description: {
      en: "The public list loads its data from a paginated API hidden in the site's JavaScript. The scraper pulls more than 200,000 records every day while respecting the server's limits, and a self-contained HTML report shows how the list evolves.",
      es: "La lista pública carga sus datos desde una API paginada escondida en el JavaScript de la web. El scraper descarga más de 200.000 registros cada día respetando los límites del servidor, y un informe HTML autónomo muestra cómo evoluciona la lista.",
      fr: "La liste publique charge ses données depuis une API paginée cachée dans le JavaScript du site. Le scraper récupère plus de 200 000 enregistrements par jour en respectant les limites du serveur, et un rapport HTML autonome montre l'évolution de la liste.",
    },
    highlights: {
      en: [
        "Measured both rate limits (application and edge) and tuned the crawl to stay under them.",
        "Time series built from daily snapshots; one offline HTML file with trends and filterable raw data.",
      ],
      es: [
        "Medí los dos límites de peticiones (aplicación e infraestructura) y ajusté la descarga para no pasarlos.",
        "Serie temporal a partir de las fotos diarias; un único HTML offline con tendencias y datos filtrables.",
      ],
      fr: [
        "Mesure des deux limites de requêtes (application et edge) et réglage de la collecte pour rester en dessous.",
        "Série temporelle à partir des instantanés quotidiens ; un seul fichier HTML hors ligne avec tendances et données filtrables.",
      ],
    },
    stack: ["Python", "REST APIs", "Pandas", "HTML reports"],
  },
  {
    slug: "cita-secreta",
    name: "Cita Secreta",
    status: "personal",
    year: "2026",
    repo: "https://github.com/PabloRius/Plans-App",
    tagline: {
      en: "Surprise dates for couples: each of you draws one of the other's secret plans.",
      es: "Citas sorpresa en pareja: cada uno saca al azar un plan secreto del otro.",
      fr: "Rendez-vous surprise en couple : chacun tire au sort un projet secret de l'autre.",
    },
    description: {
      en: "Each person keeps a list of secret plans. When both are ready, each draws one of the other's plans to prepare as a surprise; nobody knows which of their plans was picked until they live it.",
      es: "Cada persona guarda una lista de planes secretos. Cuando los dos están listos, cada uno saca uno del otro para prepararlo como sorpresa; nadie sabe qué plan suyo ha salido hasta que lo viven.",
      fr: "Chacun garde une liste de projets secrets. Quand les deux sont prêts, chacun tire un projet de l'autre pour le préparer en surprise ; personne ne sait lequel de ses projets a été tiré avant de le vivre.",
    },
    highlights: {
      en: ["The mutual draw runs inside a Firestore transaction, so it's atomic.", "All data access goes through Server Actions with the Admin SDK; clients can't read the database."],
      es: ["El sorteo mutuo corre dentro de una transacción de Firestore, así que es atómico.", "Todo el acceso a datos pasa por Server Actions con el Admin SDK; el cliente no puede leer la base de datos."],
      fr: ["Le tirage mutuel s'exécute dans une transaction Firestore : il est atomique.", "Tout l'accès aux données passe par des Server Actions avec l'Admin SDK ; le client ne lit jamais la base."],
    },
    stack: ["Next.js 16", "React 19", "Firebase", "Server Actions"],
  },
];

// ---------------------------------------------------------------------------
// Experiencia
// ---------------------------------------------------------------------------

export type Job = {
  company: string;
  url?: string;
  title: L;
  dates: L;
  location: L;
  summary: L;
  bullets: Record<Lang, string[]>;
  stack: string[];
};

export const jobs: Job[] = [
  {
    company: "ComexSoft",
    title: {
      en: "Data Extraction Lead · Python Engineer",
      es: "Responsable de extracción de datos · Ingeniero Python",
      fr: "Responsable extraction de données · Ingénieur Python",
    },
    dates: { en: "Jan 2026 — Present", es: "Ene 2026 — Actualidad", fr: "Janv. 2026 — Aujourd'hui" },
    location: {
      en: "Biarritz, France & Santiago, Chile",
      es: "Biarritz (Francia) y Santiago (Chile)",
      fr: "Biarritz (France) et Santiago (Chili)",
    },
    summary: {
      en: "Start-up producing automated market reports for retail and consumer goods. I lead and organise the extraction stage of the data pipeline: everything that turns retailer websites into clean, scheduled data.",
      es: "Start-up que genera informes de mercado automáticos para retail y gran consumo. Lidero y organizo la fase de extracción del pipeline de datos: todo lo que convierte las webs de los retailers en datos limpios y programados.",
      fr: "Start-up qui produit des rapports de marché automatisés pour la grande distribution. Je dirige et organise l'étape d'extraction du pipeline : tout ce qui transforme les sites des distributeurs en données propres et planifiées.",
    },
    bullets: {
      en: [
        "Built and maintain 60+ production scrapers for supermarkets and e-commerce sites in 11 countries, including Spain's largest grocery chains and major international retailers.",
        "Cut proxy costs by 50% without losing reliability, by analysing how each site blocks bots, rotating IPs strategically and benchmarking proxy providers.",
        "Weekly Prefect runs scrape around 15 Spanish retailers week after week without a failed run.",
        "Infrastructure on AWS defined as code with Pulumi; reproducible servers and dev environments with NixOS.",
      ],
      es: [
        "He construido y mantengo más de 60 scrapers en producción para supermercados y e-commerce en 11 países, entre ellos las mayores cadenas de alimentación de España y grandes retailers internacionales.",
        "Reduje un 50% el coste en proxies sin perder fiabilidad, analizando cómo bloquea cada web, rotando IPs de forma estratégica y comparando proveedores.",
        "Ejecuciones semanales con Prefect que recorren unas 15 tiendas españolas semana tras semana sin fallos.",
        "Infraestructura en AWS definida como código con Pulumi; servidores y entornos reproducibles con NixOS.",
      ],
      fr: [
        "Conception et maintenance de plus de 60 scrapers en production pour des supermarchés et sites e-commerce dans 11 pays, dont les plus grandes enseignes alimentaires d'Espagne et de grands distributeurs internationaux.",
        "Coûts de proxies réduits de 50 % sans perte de fiabilité, en analysant les blocages de chaque site, en faisant tourner les IP de façon stratégique et en comparant les fournisseurs.",
        "Des exécutions Prefect hebdomadaires couvrent une quinzaine d'enseignes espagnoles, semaine après semaine, sans échec.",
        "Infrastructure AWS en code avec Pulumi ; serveurs et environnements reproductibles avec NixOS.",
      ],
    },
    stack: ["Python", "Crawlee", "Prefect", "AWS", "Pulumi", "NixOS"],
  },
  {
    company: "TK Elevator",
    title: {
      en: "Business Intelligence Analyst (Intern)",
      es: "Analista de Business Intelligence (prácticas)",
      fr: "Analyste Business Intelligence (stage)",
    },
    dates: { en: "Jun 2024 — Dec 2024", es: "Jun 2024 — Dic 2024", fr: "Juin 2024 — Déc. 2024" },
    location: { en: "Madrid, Spain", es: "Madrid", fr: "Madrid, Espagne" },
    summary: {
      en: "Occupational Safety & Health department: turning incident data into reporting that managers could act on.",
      es: "Departamento de Seguridad y Salud en el Trabajo: convertir los datos de incidentes en informes útiles para la dirección.",
      fr: "Département Santé et Sécurité au travail : transformer les données d'incidents en rapports exploitables par la direction.",
    },
    bullets: {
      en: [
        "Automated data integration for incident reporting using Node.js and APIs, reducing data processing time for managers.",
        "Created performance indicators for the OSH department from large datasets.",
        "Developed Power BI dashboards to visualise incident trends and prioritise preventive measures in high-risk areas.",
      ],
      es: [
        "Automatización de la integración de datos para informes de incidentes con Node.js y APIs, reduciendo tiempos de procesamiento.",
        "Creación de indicadores de rendimiento para el departamento a partir de grandes volúmenes de datos.",
        "Dashboards en Power BI para visualizar tendencias de incidentes y priorizar medidas preventivas en zonas de riesgo.",
      ],
      fr: [
        "Automatisation de l'intégration des données d'incidents avec Node.js et des APIs, réduisant le temps de traitement.",
        "Création d'indicateurs de performance pour le département à partir de grands volumes de données.",
        "Tableaux de bord Power BI pour suivre les tendances d'incidents et prioriser la prévention dans les zones à risque.",
      ],
    },
    stack: ["Node.js", "REST APIs", "Power BI"],
  },
  {
    company: "NTT DATA",
    title: {
      en: "Software Engineer (Intern)",
      es: "Ingeniero de software (prácticas)",
      fr: "Ingénieur logiciel (stage)",
    },
    dates: { en: "Sep 2023 — May 2024", es: "Sep 2023 — May 2024", fr: "Sept. 2023 — Mai 2024" },
    location: { en: "Madrid, Spain", es: "Madrid", fr: "Madrid, Espagne" },
    summary: {
      en: "Enterprise projects for transport and infrastructure clients.",
      es: "Proyectos para grandes clientes del sector transporte e infraestructuras.",
      fr: "Projets pour de grands clients du transport et des infrastructures.",
    },
    bullets: {
      en: [
        "Built and maintained CI/CD pipelines with GitHub Actions, automating deployments and reducing manual effort by 50%.",
        "Developed a full-stack project to stream sensor data using Azure IoT, Node.js and React.",
        "Built the frontend of Renfe's real-time data visualisation app with React and TypeScript.",
      ],
      es: [
        "Pipelines de CI/CD con GitHub Actions que automatizaron los despliegues y redujeron el trabajo manual un 50%.",
        "Proyecto full-stack para gestionar datos de sensores con Azure IoT, Node.js y React.",
        "Frontend de la aplicación de visualización de datos en tiempo real de Renfe con React y TypeScript.",
      ],
      fr: [
        "Pipelines CI/CD avec GitHub Actions automatisant les déploiements et réduisant le travail manuel de 50 %.",
        "Projet full-stack de gestion de données de capteurs avec Azure IoT, Node.js et React.",
        "Frontend de l'application de visualisation de données en temps réel de Renfe avec React et TypeScript.",
      ],
    },
    stack: ["GitHub Actions", "Azure IoT", "React", "TypeScript"],
  },
];

// ---------------------------------------------------------------------------
// Formación y habilidades
// ---------------------------------------------------------------------------

export const education: Array<{ school: string; degree: L; dates: string; location: L }> = [
  {
    school: "Kingston University",
    degree: {
      en: "MEng, Software Engineering and Management",
      es: "Máster (MEng) en Ingeniería del Software y Gestión",
      fr: "MEng, Génie logiciel et management",
    },
    dates: "2025 — 2026",
    location: { en: "London, UK", es: "Londres, Reino Unido", fr: "Londres, Royaume-Uni" },
  },
  {
    school: "Universidad Carlos III de Madrid",
    degree: {
      en: "BSc, Computer Science and Engineering",
      es: "Grado en Ingeniería Informática",
      fr: "Licence, Ingénierie informatique",
    },
    dates: "2019 — 2024",
    location: { en: "Madrid, Spain", es: "Madrid", fr: "Madrid, Espagne" },
  },
  {
    school: "UNSW Sydney",
    degree: {
      en: "Exchange semester, Computer Science",
      es: "Semestre de intercambio, Informática",
      fr: "Semestre d'échange, Informatique",
    },
    dates: "2023",
    location: { en: "Sydney, Australia", es: "Sídney, Australia", fr: "Sydney, Australie" },
  },
];

export const skills: Array<{ group: L; items: string[] }> = [
  {
    group: { en: "Data extraction", es: "Extracción de datos", fr: "Extraction de données" },
    items: ["Python", "Crawlee", "Browser automation", "Anti-bot & proxies", "REST APIs"],
  },
  {
    group: { en: "Pipelines & cloud", es: "Pipelines y cloud", fr: "Pipelines & cloud" },
    items: ["Prefect", "AWS", "Pulumi", "NixOS", "GitHub Actions", "Postgres"],
  },
  {
    group: { en: "Product & web", es: "Producto y web", fr: "Produit & web" },
    items: ["TypeScript", "Node.js", "Next.js", "React", "Firebase", "Vercel"],
  },
];

export const languages: Array<{ name: L; level: L }> = [
  { name: { en: "Spanish", es: "Español", fr: "Espagnol" }, level: { en: "Native", es: "Nativo", fr: "Langue maternelle" } },
  { name: { en: "English", es: "Inglés", fr: "Anglais" }, level: { en: "Professional", es: "Profesional", fr: "Professionnel" } },
];

// ---------------------------------------------------------------------------
// Textos de la interfaz
// ---------------------------------------------------------------------------

export const ui = {
  navWork: { en: "Work", es: "Experiencia", fr: "Expérience" },
  navProjects: { en: "Projects", es: "Proyectos", fr: "Projets" },
  navContact: { en: "Contact", es: "Contacto", fr: "Contact" },
  now: { en: "Now", es: "Ahora", fr: "Actuellement" },
  ctaContact: { en: "Get in touch", es: "Escríbeme", fr: "Me contacter" },
  ctaCv: { en: "Download CV", es: "Descargar CV", fr: "Télécharger le CV" },
  projectsTitle: { en: "Things I've built", es: "Cosas que he construido", fr: "Ce que j'ai construit" },
  projectsIntro: {
    en: "Side projects I run or use every day. Each one solves a real problem for me or the people around me.",
    es: "Proyectos propios que mantengo o uso a diario. Cada uno resuelve un problema real, mío o de la gente de mi alrededor.",
    fr: "Des projets personnels que je fais tourner ou utilise au quotidien. Chacun résout un vrai problème, le mien ou celui de mon entourage.",
  },
  visit: { en: "Visit", es: "Visitar", fr: "Visiter" },
  code: { en: "Code", es: "Código", fr: "Code" },
  workTitle: { en: "Experience", es: "Experiencia", fr: "Expérience" },
  educationTitle: { en: "Education", es: "Formación", fr: "Formation" },
  skillsTitle: { en: "Toolbox", es: "Herramientas", fr: "Outils" },
  languagesTitle: { en: "Languages", es: "Idiomas", fr: "Langues" },
  contactTitle: { en: "Say hello", es: "Hablemos", fr: "Parlons-en" },
  contactIntro: {
    en: "A project, a question or just a hello: write to me and I'll reply by email.",
    es: "Un proyecto, una duda o simplemente saludar: escríbeme y te contesto por email.",
    fr: "Un projet, une question ou juste un bonjour : écrivez-moi et je réponds par e-mail.",
  },
  formName: { en: "Name", es: "Nombre", fr: "Nom" },
  formEmail: { en: "Email", es: "Email", fr: "E-mail" },
  formMessage: { en: "Message", es: "Mensaje", fr: "Message" },
  formSend: { en: "Send message", es: "Enviar mensaje", fr: "Envoyer" },
  formSending: { en: "Sending…", es: "Enviando…", fr: "Envoi…" },
  formOk: {
    en: "Thanks! Your message is on its way. I'll get back to you soon.",
    es: "¡Gracias! Tu mensaje ya está en camino. Te contesto pronto.",
    fr: "Merci ! Votre message est parti. Je vous réponds vite.",
  },
  formError: {
    en: "Something went wrong. You can also write directly to",
    es: "Algo ha fallado. También puedes escribirme directamente a",
    fr: "Une erreur est survenue. Vous pouvez aussi écrire directement à",
  },
  orEmail: { en: "or email me at", es: "o escríbeme a", fr: "ou écrivez-moi à" },
  cvProfile: { en: "Profile", es: "Perfil", fr: "Profil" },
  cvExperience: { en: "Experience", es: "Experiencia", fr: "Expérience" },
  cvProjects: { en: "Selected projects", es: "Proyectos destacados", fr: "Projets choisis" },
  cvSkills: { en: "Skills", es: "Habilidades", fr: "Compétences" },
  cvPrint: { en: "Print / save as PDF", es: "Imprimir / guardar como PDF", fr: "Imprimer / enregistrer en PDF" },
  cvTitle: { en: "CV · Pablo García Rius", es: "CV · Pablo García Rius", fr: "CV · Pablo García Rius" },
  readStory: { en: "Read the story", es: "Leer la historia", fr: "Lire l'histoire" },
  backToProjects: { en: "All projects", es: "Todos los proyectos", fr: "Tous les projets" },
  stackTitle: { en: "Stack", es: "Tecnologías", fr: "Technologies" },
  linksTitle: { en: "Links", es: "Enlaces", fr: "Liens" },
  moreProjects: { en: "More projects", es: "Más proyectos", fr: "Autres projets" },
  projectCta: {
    en: "Want to talk about this project or something similar?",
    es: "¿Quieres hablar de este proyecto o de algo parecido?",
    fr: "Envie de parler de ce projet ou d'un projet similaire ?",
  },
  footer: { en: "Built with Astro. Hosted on Vercel.", es: "Hecho con Astro. Alojado en Vercel.", fr: "Fait avec Astro. Hébergé sur Vercel." },
  metaTitle: {
    en: "Pablo García Rius · Data & Automation Engineer",
    es: "Pablo García Rius · Ingeniero de Datos y Automatización",
    fr: "Pablo García Rius · Ingénieur Données & Automatisation",
  },
  metaDescription: {
    en: "Software engineer building scrapers, data pipelines and small products. Data Extraction Lead at ComexSoft: 60+ scrapers in production across 11 countries.",
    es: "Ingeniero de software que construye scrapers, pipelines de datos y productos pequeños. Responsable de extracción de datos en ComexSoft: más de 60 scrapers en producción en 11 países.",
    fr: "Ingénieur logiciel qui construit des scrapers, des pipelines de données et de petits produits. Responsable de l'extraction de données chez ComexSoft : plus de 60 scrapers en production dans 11 pays.",
  },
} satisfies Record<string, L>;

export const cvFile = (lang: Lang) => `/cv/pablo-garcia-rius-cv-${lang}.pdf`;
export const projectPath = (lang: Lang, slug: string) => pathFor(lang, `/projects/${slug}/`);
export const pathFor = (lang: Lang, path = "/") => (lang === "en" ? path : `/${lang}${path === "/" ? "/" : path}`);
