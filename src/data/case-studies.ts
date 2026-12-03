/**
 * Páginas de proyecto (/projects/<slug>): la historia de cada uno.
 * El resumen, stack y enlaces salen de `projects` en content.ts.
 */
import type { L, Lang } from "./content";

export type CaseSection = { title: L; body: Record<Lang, string[]> };
export type CaseStudy = { seoTitle: L; seoDescription: L; sections: CaseSection[] };

export const caseStudies: Record<string, CaseStudy> = {
  // -------------------------------------------------------------------------
  "la-necroporra": {
    seoTitle: {
      en: "La Necroporra: building a celebrity dead pool with Wikidata, Next.js and Firebase",
      es: "La Necroporra: cómo construí una porra de famosos con Wikidata, Next.js y Firebase",
      fr: "La Necroporra : un « dead pool » de célébrités avec Wikidata, Next.js et Firebase",
    },
    seoDescription: {
      en: "How La Necroporra detects deaths from Wikidata without scoring hoaxes, runs yearly seasons on its own and keeps group data safe with tested Firestore rules.",
      es: "Cómo La Necroporra detecta fallecimientos en Wikidata sin puntuar bulos, gestiona temporadas anuales sola y protege los datos con reglas de Firestore testeadas.",
      fr: "Comment La Necroporra détecte les décès sur Wikidata sans compter les canulars, gère seule des saisons annuelles et protège les données avec des règles Firestore testées.",
    },
    sections: [
      {
        title: { en: "The idea", es: "La idea", fr: "L'idée" },
        body: {
          en: [
            "Every year my friends and I played a dead pool on a shared spreadsheet: each of us picked a list of celebrities and scored a point whenever one of them died. Someone had to check the news, update the sheet by hand and settle arguments about who had picked whom first.",
            "La Necroporra turns that into a web app. Anyone can create a group, invite friends with a link, build their list before the deadline and forget about it: the app keeps the score, tells you when something happens and archives each season when it ends.",
          ],
          es: [
            "Cada año jugábamos con mis amigos a una porra de famosos en una hoja de cálculo compartida: cada uno elegía una lista y sumaba un punto cuando alguno fallecía. Alguien tenía que mirar las noticias, actualizar la hoja a mano y resolver discusiones sobre quién había elegido a quién.",
            "La Necroporra convierte eso en una web. Cualquiera crea un grupo, invita a sus amigos con un enlace, hace su lista antes del cierre y se olvida: la app lleva la cuenta, avisa cuando pasa algo y archiva cada temporada al terminar.",
          ],
          fr: [
            "Chaque année, avec mes amis, on jouait à un « dead pool » sur un tableur partagé : chacun choisissait une liste de célébrités et marquait un point à chaque décès. Il fallait suivre l'actualité, mettre à jour le tableur à la main et trancher les disputes.",
            "La Necroporra en fait une application web. N'importe qui crée un groupe, invite ses amis avec un lien, prépare sa liste avant la clôture et n'y pense plus : l'application tient le score, prévient quand il se passe quelque chose et archive chaque saison.",
          ],
        },
      },
      {
        title: { en: "Detecting deaths without scoring hoaxes", es: "Detectar fallecimientos sin puntuar bulos", fr: "Détecter les décès sans compter les canulars" },
        body: {
          en: [
            "Every person on a list is a Wikidata entity. A daily job on Vercel Cron asks Wikidata for the date of death of everyone currently picked, in batches, and compares it with what we already know.",
            "The catch is that Wikidata is edited by anyone, and celebrity deaths are a classic target for vandalism and premature edits. So a new date of death is never applied straight away: it is stored as pending and only confirmed if it is still there 48 hours later. If someone reverts it in the meantime, nothing happens and nobody gets a point for a hoax.",
          ],
          es: [
            "Cada persona de una lista es una entidad de Wikidata. Un proceso diario en Vercel Cron pide a Wikidata, por lotes, la fecha de defunción de todos los elegidos y la compara con lo que ya sabemos.",
            "El problema es que Wikidata la edita cualquiera, y la muerte de un famoso es un blanco clásico de vandalismo y de ediciones precipitadas. Por eso una fecha de defunción nueva nunca se aplica al momento: queda pendiente y solo se confirma si sigue ahí 48 horas después. Si alguien la revierte entretanto, no pasa nada y nadie suma un punto por un bulo.",
          ],
          fr: [
            "Chaque personne d'une liste est une entité Wikidata. Une tâche quotidienne sur Vercel Cron demande à Wikidata, par lots, la date de décès de toutes les personnes choisies et la compare avec ce que l'on sait déjà.",
            "Le problème : Wikidata est modifiable par tous, et le décès d'une célébrité est une cible classique de vandalisme et de modifications hâtives. Une nouvelle date de décès n'est donc jamais appliquée tout de suite : elle reste en attente et n'est confirmée que si elle est toujours là 48 heures plus tard.",
          ],
        },
      },
      {
        title: { en: "Seasons that run on their own", es: "Temporadas que funcionan solas", fr: "Des saisons qui tournent toutes seules" },
        body: {
          en: [
            "A season follows the calendar: lists open on 1 December, each group chooses a closing date between 1 January and 1 February, and the season ends on 31 December. The same daily job closes lists, archives the final standings and opens the next season, so nobody has to remember to do it.",
            "Groups can add age rules, such as “at most two people aged 90 or over”. Rules are turned into slots inside each list; when they change, the entries that no longer fit become “ghosts” you can still see and restore. When lists close, birth dates are fetched again from Wikidata, so nobody can game the rules by editing ages.",
          ],
          es: [
            "La temporada sigue el calendario: las listas abren el 1 de diciembre, cada grupo elige su cierre entre el 1 de enero y el 1 de febrero y la temporada acaba el 31 de diciembre. El mismo proceso diario cierra listas, archiva la clasificación final y abre la temporada siguiente, sin que nadie tenga que acordarse.",
            "Los grupos pueden añadir reglas de edad, como «máximo dos personas de 90 años o más». Las reglas se convierten en huecos dentro de cada lista; si cambian, quien ya no cabe pasa a ser un «fantasma» que se puede ver y recuperar. Al cerrar las listas se vuelven a pedir las fechas de nacimiento a Wikidata, así que nadie puede hacer trampa editando edades.",
          ],
          fr: [
            "La saison suit le calendrier : les listes ouvrent le 1er décembre, chaque groupe choisit sa clôture entre le 1er janvier et le 1er février, et la saison se termine le 31 décembre. La même tâche quotidienne clôt les listes, archive le classement final et ouvre la saison suivante.",
            "Les groupes peuvent ajouter des règles d'âge, comme « deux personnes de 90 ans ou plus au maximum ». Les règles deviennent des cases dans chaque liste ; si elles changent, ceux qui ne rentrent plus deviennent des « fantômes » visibles et récupérables. À la clôture, les dates de naissance sont redemandées à Wikidata pour empêcher toute triche.",
          ],
        },
      },
      {
        title: { en: "Security and infrastructure", es: "Seguridad e infraestructura", fr: "Sécurité et infrastructure" },
        body: {
          en: [
            "The client talks to Firestore directly, so the security rules are the real backend: they decide who can join a group, who can edit which list and what each member can see at each moment. They are covered by 56 tests that run against the Firebase emulator, plus unit tests for the game logic and the scheduled jobs.",
            "Anything that must not be trusted to the browser, such as changing a group's rules or trimming lists, goes through server routes with the Admin SDK. Emails (monthly digests, admin summaries, one-click unsubscribe) are sent with Resend. A blog, a how-to-play page and Open Graph images help new groups find it.",
          ],
          es: [
            "El cliente habla directamente con Firestore, así que las reglas de seguridad son el verdadero backend: deciden quién entra en un grupo, quién edita qué lista y qué puede ver cada miembro en cada momento. Las cubren 56 tests que corren contra el emulador de Firebase, además de tests unitarios de la lógica del juego y de los procesos programados.",
            "Lo que no se puede dejar en manos del navegador, como cambiar las reglas de un grupo o recortar listas, pasa por rutas del servidor con el Admin SDK. Los emails (resúmenes mensuales, resumen de administración, baja en un clic) se envían con Resend. Un blog, una página de cómo se juega e imágenes Open Graph ayudan a que lleguen grupos nuevos.",
          ],
          fr: [
            "Le client parle directement à Firestore : les règles de sécurité sont donc le vrai backend. Elles décident qui rejoint un groupe, qui modifie quelle liste et ce que chaque membre peut voir à chaque moment. 56 tests les vérifient sur l'émulateur Firebase, en plus de tests unitaires de la logique du jeu et des tâches planifiées.",
            "Ce qui ne peut pas être confié au navigateur, comme changer les règles d'un groupe ou réduire des listes, passe par des routes serveur avec l'Admin SDK. Les e-mails (résumés mensuels, résumé d'administration, désinscription en un clic) partent avec Resend. Un blog, une page « comment jouer » et des images Open Graph attirent de nouveaux groupes.",
          ],
        },
      },
    ],
  },

  // -------------------------------------------------------------------------
  "neigh-app": {
    seoTitle: {
      en: "neigh-app: a personal finance and household app with its own MCP server",
      es: "neigh-app: una app de finanzas y casa con su propio servidor MCP",
      fr: "neigh-app : une app de finances et de maison avec son propre serveur MCP",
    },
    seoDescription: {
      en: "A Next.js and Expo monorepo for finances, pantry and shared trips, which exposes the same tools to AI agents through a remote MCP server and a plain HTTP API.",
      es: "Un monorepo con Next.js y Expo para finanzas, despensa y viajes compartidos, que expone las mismas herramientas a agentes de IA con un servidor MCP remoto y una API HTTP.",
      fr: "Un monorepo Next.js et Expo pour les finances, le garde-manger et les voyages partagés, qui expose les mêmes outils aux agents IA via un serveur MCP distant et une API HTTP.",
    },
    sections: [
      {
        title: { en: "Why build it", es: "Por qué", fr: "Pourquoi" },
        body: {
          en: [
            "I was juggling a budgeting app, a notes app for the pantry and a spreadsheet for trips with friends. None of them talked to each other, and none of them worked the way I wanted. neigh-app puts all of that in one place: monthly finances with categories, budgets and recurring payments, the pantry, a diary, games, and trips and plans where several people pay and the app works out who owes what.",
          ],
          es: [
            "Usaba una app de presupuestos, otra de notas para la despensa y una hoja de cálculo para los viajes con amigos. Ninguna hablaba con las demás y ninguna funcionaba como yo quería. neigh-app lo junta todo: finanzas mensuales con categorías, presupuestos y pagos recurrentes, la despensa, un diario, juegos, y viajes y planes donde pagan varias personas y la app calcula quién debe qué.",
          ],
          fr: [
            "J'utilisais une app de budget, une app de notes pour le garde-manger et un tableur pour les voyages entre amis. Aucune ne communiquait avec les autres. neigh-app réunit tout : finances mensuelles avec catégories, budgets et paiements récurrents, garde-manger, journal, jeux, et voyages où plusieurs personnes paient et l'app calcule qui doit quoi.",
          ],
        },
      },
      {
        title: { en: "One codebase, web and mobile", es: "Un solo código, web y móvil", fr: "Un seul code, web et mobile" },
        body: {
          en: [
            "It is a pnpm monorepo with a Next.js web app and an Expo (React Native) mobile app, both using Firebase. TypeScript is strict everywhere, lint and formatting run on every commit through husky, and the development environment is pinned with a Nix flake, so a fresh machine is one command away from running everything.",
          ],
          es: [
            "Es un monorepo con pnpm: una web en Next.js y una app móvil en Expo (React Native), las dos con Firebase. TypeScript estricto en todas partes, lint y formato en cada commit con husky, y el entorno de desarrollo fijado con un flake de Nix, así que en una máquina nueva basta un comando para tenerlo todo funcionando.",
          ],
          fr: [
            "C'est un monorepo pnpm avec une application web Next.js et une application mobile Expo (React Native), toutes deux sur Firebase. TypeScript strict partout, lint et formatage à chaque commit via husky, et un environnement figé avec un flake Nix : une seule commande suffit sur une nouvelle machine.",
          ],
        },
      },
      {
        title: { en: "Letting AI agents use my finances", es: "Que un agente de IA use mis finanzas", fr: "Laisser un agent IA gérer mes finances" },
        body: {
          en: [
            "The most interesting part is the agent API. The app exposes around twenty tools (monthly summary, list or create movements, manage categories, budgets and recurring payments, read trips and plans) in two ways: a remote MCP server for Claude and other MCP clients, and a plain HTTP API where any script can list the tools with their JSON Schema and call them.",
            "Both surfaces share the same tool definitions and the same validation, so there is one source of truth. Access is protected with a long secret token, and every call runs on the server with the Admin SDK. In practice it means I can ask Claude “how much did I spend on food this month?” or “add yesterday's dinner” and it just works.",
          ],
          es: [
            "Lo más interesante es la API para agentes. La app expone unas veinte herramientas (resumen del mes, listar o crear movimientos, gestionar categorías, presupuestos y recurrentes, consultar viajes y planes) de dos formas: un servidor MCP remoto para Claude y otros clientes MCP, y una API HTTP sencilla donde cualquier script puede listar las herramientas con su JSON Schema y llamarlas.",
            "Las dos comparten las mismas definiciones y la misma validación, así que hay una única fuente de verdad. El acceso se protege con un token secreto largo y cada llamada se ejecuta en el servidor con el Admin SDK. En la práctica puedo preguntarle a Claude «¿cuánto he gastado en comida este mes?» o «apunta la cena de ayer» y funciona.",
          ],
          fr: [
            "La partie la plus intéressante est l'API pour agents. L'app expose une vingtaine d'outils (résumé du mois, lister ou créer des mouvements, gérer catégories, budgets et paiements récurrents, consulter voyages et projets) de deux façons : un serveur MCP distant pour Claude et d'autres clients MCP, et une API HTTP simple où n'importe quel script peut lister les outils avec leur JSON Schema et les appeler.",
            "Les deux partagent les mêmes définitions et la même validation. L'accès est protégé par un long jeton secret et chaque appel s'exécute côté serveur avec l'Admin SDK. Concrètement, je peux demander à Claude « combien ai-je dépensé en courses ce mois-ci ? » ou « ajoute le dîner d'hier ».",
          ],
        },
      },
    ],
  },

  // -------------------------------------------------------------------------
  trackers: {
    seoTitle: {
      en: "Trackers: a zero-dependency price tracker with email alerts",
      es: "Trackers: un rastreador de precios sin dependencias y con avisos por email",
      fr: "Trackers : un suivi de prix sans dépendances avec alertes e-mail",
    },
    seoDescription: {
      en: "Daily price scrapers in plain Node 22, Postgres on Supabase, price history charts and email alerts — and why the scraping moved from GitHub Actions to a laptop at home.",
      es: "Scrapers de precios diarios en Node 22 puro, Postgres en Supabase, gráficos de histórico y avisos por email, y por qué el scraping pasó de GitHub Actions a un portátil en casa.",
      fr: "Scrapers de prix quotidiens en Node 22 pur, Postgres sur Supabase, historique des prix et alertes e-mail — et pourquoi le scraping est passé de GitHub Actions à un portable à la maison.",
    },
    sections: [
      {
        title: { en: "What it does", es: "Qué hace", fr: "Ce qu'il fait" },
        body: {
          en: [
            "Trackers follows the price and availability of products I (and a few friends) care about across several shops. You add a product by pasting its URL; the shop is detected from the domain and you choose who should get the alerts. Every day it checks every product, stores the observation and sends an email when a price changes or something comes back in stock.",
            "It can also follow a whole category: it watches the top N results and reports what entered, what left, what came back and what moved position. The web UI shows each product with its current price, variation, minimum, maximum and a full history chart.",
          ],
          es: [
            "Trackers sigue el precio y la disponibilidad de productos que me interesan a mí (y a algunos amigos) en varias tiendas. Se añade un producto pegando su URL; la tienda se detecta por el dominio y eliges a quién avisar. Cada día revisa todos los productos, guarda la observación y manda un email cuando cambia un precio o algo vuelve a estar disponible.",
            "También puede seguir una categoría entera: vigila los N primeros resultados y cuenta qué entra, qué sale, qué vuelve y qué cambia de puesto. La interfaz web muestra cada producto con su precio actual, variación, mínimo, máximo y un gráfico con todo el histórico.",
          ],
          fr: [
            "Trackers suit le prix et la disponibilité de produits qui m'intéressent (moi et quelques amis) dans plusieurs boutiques. On ajoute un produit en collant son URL ; la boutique est détectée par le domaine et on choisit qui prévenir. Chaque jour, il vérifie tous les produits, enregistre l'observation et envoie un e-mail si un prix change ou si un article revient en stock.",
            "Il peut aussi suivre une catégorie entière : les N premiers résultats, avec ce qui entre, sort, revient ou change de place. L'interface web montre pour chaque produit le prix actuel, la variation, le minimum, le maximum et l'historique complet.",
          ],
        },
      },
      {
        title: { en: "Zero dependencies, one file per shop", es: "Sin dependencias, un fichero por tienda", fr: "Zéro dépendance, un fichier par boutique" },
        body: {
          en: [
            "There is no npm install. Node 22 runs TypeScript directly and ships fetch, a test runner and everything else the project needs, so nothing breaks because a package changed. Each shop is a single module that knows how to read a product page or a listing; adding a shop does not touch the rest of the system.",
            "Alerts are split on purpose: price alerts go to whoever follows the product, while “this scraper is broken” alerts go only to me. To avoid flooding my inbox when a shop changes its HTML, the developer alert is sent on the first failure and then every third consecutive failure.",
          ],
          es: [
            "No hay npm install. Node 22 ejecuta TypeScript directamente y trae fetch, un runner de tests y todo lo demás que hace falta, así que nada se rompe porque cambie un paquete. Cada tienda es un único módulo que sabe leer una ficha o un listado; añadir una tienda no toca el resto del sistema.",
            "Los avisos están separados a propósito: los de precio van a quien sigue el producto y los de «este scraper se ha roto» solo me llegan a mí. Para no llenar el buzón cuando una tienda cambia su HTML, la alerta de desarrollador se envía al primer fallo y después cada tres fallos seguidos.",
          ],
          fr: [
            "Pas de npm install. Node 22 exécute directement le TypeScript et fournit fetch, un lanceur de tests et tout le reste : rien ne casse parce qu'un paquet a changé. Chaque boutique est un seul module qui sait lire une fiche ou une liste ; en ajouter une ne touche pas au reste.",
            "Les alertes sont séparées exprès : celles de prix vont à qui suit le produit, celles de « scraper cassé » seulement à moi. Pour ne pas inonder ma boîte quand une boutique change son HTML, l'alerte part au premier échec puis tous les trois échecs consécutifs.",
          ],
        },
      },
      {
        title: { en: "Moving from git to Postgres, and from the cloud to home", es: "De git a Postgres, y de la nube a casa", fr: "De git à Postgres, et du cloud à la maison" },
        body: {
          en: [
            "The first version stored everything as JSON files in the repository and scraped from a GitHub Actions cron. It worked until it didn't: git had two writers (the cron and me from the UI) and I had to resolve merge conflicts by hand three times. Moving to Postgres on Supabase removed the conflicts and shrank a year of data from about 268 MB of JSON to about 29 MB of rows.",
            "Scraping moved to a laptop at home, and not for CPU: 78% of a run is deliberate waiting between pages. The reason is the IP. Data-centre IPs from CI runners get blocked by several big shops, while a residential connection does not.",
          ],
          es: [
            "La primera versión guardaba todo como JSON en el repositorio y scrapeaba desde un cron de GitHub Actions. Funcionó hasta que dejó de hacerlo: git tenía dos escritores (el cron y yo desde la interfaz) y tuve que resolver conflictos a mano tres veces. Pasar a Postgres en Supabase acabó con los conflictos y redujo un año de datos de unos 268 MB de JSON a unos 29 MB en filas.",
            "El scraping se mudó a un portátil en casa, y no por potencia: el 78% de una ejecución son esperas deliberadas entre páginas. El motivo es la IP. Varias tiendas grandes bloquean las IP de centro de datos de los runners de CI, y una conexión doméstica no.",
          ],
          fr: [
            "La première version stockait tout en JSON dans le dépôt et scrapait depuis un cron GitHub Actions. Jusqu'au jour où git a eu deux écrivains (le cron et moi depuis l'interface) : trois conflits à résoudre à la main. Passer à Postgres sur Supabase a supprimé les conflits et réduit une année de données d'environ 268 Mo de JSON à environ 29 Mo.",
            "Le scraping a déménagé sur un portable à la maison, et pas pour la puissance : 78 % d'une exécution est de l'attente volontaire entre les pages. La raison, c'est l'IP : plusieurs grandes boutiques bloquent les IP de data center des runners CI, pas une connexion résidentielle.",
          ],
        },
      },
    ],
  },

  // -------------------------------------------------------------------------
  planvive: {
    seoTitle: {
      en: "Scraping Madrid's Plan Vive applicants list: hidden APIs and rate limits",
      es: "Scraping del listado de solicitantes del Plan Vive: APIs ocultas y límites de peticiones",
      fr: "Scraper la liste des demandeurs du Plan Vive à Madrid : API cachées et limites de débit",
    },
    seoDescription: {
      en: "How a small Python scraper downloads 200,000+ Plan Vive records a day from a paginated API found in the site's JavaScript, while staying under two different rate limits.",
      es: "Cómo un pequeño scraper en Python descarga cada día más de 200.000 registros del Plan Vive desde una API paginada escondida en el JavaScript de la web, sin pasar dos límites de peticiones distintos.",
      fr: "Comment un petit scraper Python télécharge chaque jour plus de 200 000 enregistrements du Plan Vive depuis une API paginée cachée dans le JavaScript du site, sous deux limites de débit.",
    },
    sections: [
      {
        title: { en: "The question", es: "La pregunta", fr: "La question" },
        body: {
          en: [
            "Plan Vive is a public rental housing programme of the Community of Madrid. The applicants list is public, but the website only shows it page by page, so it's impossible to answer simple questions: how many applications are there per municipality, how fast is the list moving, how many have been rejected this week?",
            "This project downloads the full list every day, keeps a dated snapshot and builds a report that shows how the list changes over time.",
          ],
          es: [
            "El Plan Vive es el programa de vivienda pública en alquiler de la Comunidad de Madrid. El listado de solicitantes es público, pero la web solo lo enseña página a página, así que no hay forma de responder preguntas sencillas: ¿cuántas solicitudes hay por municipio?, ¿a qué ritmo avanza la lista?, ¿cuántas se han desestimado esta semana?",
            "Este proyecto descarga el listado completo cada día, guarda una foto con fecha y genera un informe que muestra cómo cambia la lista con el tiempo.",
          ],
          fr: [
            "Le Plan Vive est le programme de logement locatif public de la Communauté de Madrid. La liste des demandeurs est publique, mais le site ne la montre que page par page : impossible de répondre à des questions simples comme le nombre de demandes par commune ou la vitesse à laquelle la liste avance.",
            "Ce projet télécharge la liste complète chaque jour, garde un instantané daté et génère un rapport qui montre son évolution.",
          ],
        },
      },
      {
        title: { en: "Finding the real data source", es: "Encontrar la fuente real de los datos", fr: "Trouver la vraie source des données" },
        body: {
          en: [
            "The HTML doesn't contain the data: the table is filled in the browser from a paginated JSON API, which I found by reading the site's JavaScript bundle. Calling that API directly is far lighter for the server than rendering pages, and every record already comes with its municipality, lot, priority and status.",
            "The API returns a fixed 20 records per page and ignores page-size parameters, so a full download of both lots (about 97,000 and 129,000 records) means around 11,300 requests.",
          ],
          es: [
            "El HTML no contiene los datos: la tabla se rellena en el navegador desde una API JSON paginada que encontré leyendo el JavaScript de la web. Llamar a esa API directamente es mucho más ligero para el servidor que pedir páginas, y cada registro ya trae municipio, lote, prioridad y estado.",
            "La API devuelve siempre 20 registros por página e ignora los parámetros de tamaño, así que descargar los dos lotes (unos 97.000 y 129.000 registros) supone unas 11.300 peticiones.",
          ],
          fr: [
            "Le HTML ne contient pas les données : le tableau est rempli dans le navigateur à partir d'une API JSON paginée, trouvée en lisant le JavaScript du site. Appeler cette API directement est bien plus léger pour le serveur, et chaque enregistrement contient déjà commune, lot, priorité et statut.",
            "L'API renvoie toujours 20 enregistrements par page et ignore les paramètres de taille : télécharger les deux lots (environ 97 000 et 129 000 enregistrements) représente quelque 11 300 requêtes.",
          ],
        },
      },
      {
        title: { en: "Two rate limits, measured", es: "Dos límites de peticiones, medidos", fr: "Deux limites de débit, mesurées" },
        body: {
          en: [
            "Instead of guessing, I measured how the server behaves. There are two limits per IP: the application answers with a JSON “throttled” message, and the cloud edge in front of it answers with an HTML 429 page and bans the IP for about three minutes. A single IP holds about one request per second; starting faster seems fine for a few hundred requests and then collapses, which is typical of a sliding window.",
            "The scraper paces itself per IP, backs off when either limit fires and can resume where it stopped. With one IP a full run takes a few hours, which is fine for a daily job. The result is a dated CSV per day and a single offline HTML report with trends, aggregates and filterable raw data.",
          ],
          es: [
            "En lugar de adivinar, medí cómo se comporta el servidor. Hay dos límites por IP: la aplicación responde con un mensaje JSON de «throttled» y la infraestructura que tiene delante responde con una página HTML 429 y banea la IP unos tres minutos. Una sola IP aguanta en torno a una petición por segundo; empezar más rápido parece ir bien unos cientos de peticiones y luego colapsa, lo típico de una ventana deslizante.",
            "El scraper regula su ritmo por IP, se frena cuando salta cualquiera de los dos límites y puede reanudar donde lo dejó. Con una sola IP una descarga completa tarda unas horas, que para un proceso diario es suficiente. El resultado es un CSV con fecha cada día y un único informe HTML offline con tendencias, agregados y datos filtrables.",
          ],
          fr: [
            "Plutôt que de deviner, j'ai mesuré le comportement du serveur. Il y a deux limites par IP : l'application répond par un message JSON « throttled », et l'infrastructure devant elle par une page HTML 429 qui bannit l'IP environ trois minutes. Une IP tient environ une requête par seconde ; démarrer plus vite marche quelques centaines de requêtes puis s'effondre, typique d'une fenêtre glissante.",
            "Le scraper règle son rythme par IP, ralentit quand l'une des limites se déclenche et peut reprendre là où il s'est arrêté. Avec une seule IP, un téléchargement complet prend quelques heures, suffisant pour une tâche quotidienne. Le résultat : un CSV daté par jour et un rapport HTML hors ligne avec tendances, agrégats et données filtrables.",
          ],
        },
      },
    ],
  },

  // -------------------------------------------------------------------------
  "cita-secreta": {
    seoTitle: {
      en: "Cita Secreta: surprise dates for couples, built with Next.js 16 and Firestore",
      es: "Cita Secreta: citas sorpresa en pareja con Next.js 16 y Firestore",
      fr: "Cita Secreta : des rendez-vous surprise en couple avec Next.js 16 et Firestore",
    },
    seoDescription: {
      en: "A small app where each partner keeps secret date ideas and draws one of the other's at random. The mutual draw is an atomic Firestore transaction behind Server Actions.",
      es: "Una pequeña app en la que cada miembro de la pareja guarda planes secretos y saca uno del otro al azar. El sorteo mutuo es una transacción atómica de Firestore detrás de Server Actions.",
      fr: "Une petite app où chaque partenaire garde des idées de sorties secrètes et tire au sort celles de l'autre. Le tirage mutuel est une transaction Firestore atomique derrière des Server Actions.",
    },
    sections: [
      {
        title: { en: "How it works", es: "Cómo funciona", fr: "Comment ça marche" },
        body: {
          en: [
            "My partner and I wanted a way to surprise each other without always falling back on the same plans. In Cita Secreta, each person writes a list of secret plans that only they can see. When both press “I'm ready”, each draws one plan from the other's list at random: it becomes their secret mission to prepare. The author doesn't know which of their plans was picked until they live it.",
            "When the surprise is done, it is revealed to its author and leaves their pool; they write a new one to refill it. While a surprise is pending, nobody can draw another, so the game keeps a gentle rhythm.",
          ],
          es: [
            "Mi pareja y yo queríamos una forma de sorprendernos sin caer siempre en los mismos planes. En Cita Secreta cada persona escribe una lista de planes secretos que solo ve ella. Cuando los dos pulsan «Estoy listo/a», cada uno saca un plan del otro al azar: es su misión secreta para preparar. El autor no sabe cuál de sus planes ha salido hasta que lo viven.",
            "Cuando la sorpresa se completa, se revela a quien la escribió y sale de su lista; entonces escribe otra para rellenarla. Mientras haya una sorpresa pendiente no se puede sacar otra, así que el juego mantiene un ritmo tranquilo.",
          ],
          fr: [
            "En couple, nous voulions nous surprendre sans retomber toujours sur les mêmes idées. Dans Cita Secreta, chacun écrit une liste de projets secrets que lui seul voit. Quand les deux appuient sur « Je suis prêt·e », chacun tire au sort un projet de l'autre : c'est sa mission secrète à préparer. L'auteur ne sait pas lequel a été tiré avant de le vivre.",
            "Une fois la surprise vécue, elle est révélée à son auteur et quitte sa liste ; il en écrit une nouvelle. Tant qu'une surprise est en cours, on ne peut pas en tirer une autre.",
          ],
        },
      },
      {
        title: { en: "Keeping secrets on the server", es: "Los secretos, en el servidor", fr: "Garder les secrets côté serveur" },
        body: {
          en: [
            "Since the whole point is that plans stay secret, the browser never reads the database. Every read and write goes through Next.js Server Actions using the Firebase Admin SDK, which check who is asking and return only what that person is allowed to see. The Firestore rules simply deny all direct client access.",
            "The mutual draw has to be all-or-nothing: either both people get a plan or neither does. It runs inside a Firestore transaction that checks both are ready, picks one plan from each pool and stores both missions atomically, so double clicks or two people pressing at the same time can't leave the pair in a half-drawn state.",
          ],
          es: [
            "Como la gracia es que los planes sean secretos, el navegador nunca lee la base de datos. Todas las lecturas y escrituras pasan por Server Actions de Next.js con el Admin SDK de Firebase, que comprueban quién pregunta y devuelven solo lo que esa persona puede ver. Las reglas de Firestore simplemente deniegan todo acceso directo desde el cliente.",
            "El sorteo mutuo tiene que ser todo o nada: o los dos reciben un plan o ninguno. Corre dentro de una transacción de Firestore que comprueba que los dos están listos, elige un plan de cada lista y guarda las dos misiones a la vez, así que un doble clic o que los dos pulsen al mismo tiempo no puede dejar el sorteo a medias.",
          ],
          fr: [
            "Puisque tout l'intérêt est que les projets restent secrets, le navigateur ne lit jamais la base. Toutes les lectures et écritures passent par des Server Actions Next.js avec l'Admin SDK Firebase, qui vérifient qui demande et ne renvoient que ce que cette personne peut voir. Les règles Firestore refusent tout accès direct.",
            "Le tirage mutuel doit être tout ou rien. Il s'exécute dans une transaction Firestore qui vérifie que les deux sont prêts, choisit un projet dans chaque liste et enregistre les deux missions d'un coup : un double clic ou deux appuis simultanés ne peuvent pas laisser le tirage à moitié fait.",
          ],
        },
      },
    ],
  },
};
