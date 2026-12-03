import type { Lang } from '../i18n/languages';

/**
 * PROJECTS: edit this file to add, remove or reorder projects.
 *
 * - `featured: true` puts the project on the home page (in this order).
 * - Every project gets its own page at /<lang>/projects/<slug>/.
 * - `text` holds the translated copy. All three languages are required, so a
 *   missing translation is a TypeScript error instead of an empty card.
 * - The descriptions were written from each repository's README.
 */

export type Category = 'web' | 'backend' | 'desktop' | 'fun';
export type Status = 'live' | 'beta' | 'archived' | 'exercise';

export interface ProjectText {
  title: string;
  tagline: string;
  summary: string;
  highlights: string[];
}

export interface Project {
  slug: string;
  repo: string;
  live?: string;
  status?: Status;
  categories: Category[];
  stack: string[];
  /** Year of the last significant update. */
  year: number;
  featured: boolean;
  /** Visual theme of the card cover: one of the cover icons in components/ProjectCover.tsx. */
  icon: 'bike' | 'alert' | 'calendar' | 'chart' | 'cloud' | 'wifi' | 'cube' | 'puzzle';
  text: Record<Lang, ProjectText>;
}

export const projects: Project[] = [
  {
    slug: 'bike-health',
    repo: 'https://github.com/Falupi22/trek-strava',
    live: 'https://trek-strava-ui-production.up.railway.app/',
    status: 'beta',
    categories: ['web', 'backend'],
    stack: ['React 19', 'TypeScript', 'Vite', 'Zustand', 'TanStack Query', 'Fastify', 'Node.js 22', 'PostgreSQL 16', 'Prisma', 'Docker', 'Nginx', 'Railway'],
    year: 2026,
    featured: true,
    icon: 'bike',
    text: {
      he: {
        title: 'CTC Bike Health',
        tagline: 'ניהול בריאות רכיבי האופניים, מבוסס Strava',
        summary:
          'מערכת שמתחברת לחשבון Strava, מנתחת את נתוני הרכיבה וחוזה מתי רכיבי האופניים צריכים טיפול או החלפה. הבלאי מחושב לפי מרחק, טיפוס וירידה, וכל סוג רכיב משקלל אותם אחרת.',
        highlights: [
          'התחברות עם Strava ב-OAuth, וטוקנים מוצפנים ב-AES-256-GCM',
          'חישוב בלאי ל-6 סוגי רכיבים: שרשרת, קראנק, מעביר אחורי, רפידות בלמים ומיסבים',
          'סנכרון אוטומטי עם Webhooks ומשימות מתוזמנות (Cron)',
          'מונו-ריפו עם חבילה משותפת לטיפוסים ולנוסחת הבלאי',
          'ניתוק מוחק את כל נתוני המשתמש (Cascade delete)',
        ],
      },
      en: {
        title: 'CTC Bike Health',
        tagline: 'Bike component health, powered by Strava',
        summary:
          'Connects to your Strava account, analyzes your riding data and predicts when bike components need maintenance or replacement. Wear is based on distance, climbing and descending, and each component type weighs them differently.',
        highlights: [
          'Strava OAuth sign-in, with tokens encrypted using AES-256-GCM',
          'Wear model for 6 component types: chain, crankset, rear derailleur, brake pads and bearings',
          'Automatic sync through webhooks and scheduled (cron) jobs',
          'Monorepo with a shared package for types and the wear formula',
          'Disconnecting deletes all of the user’s data (cascade delete)',
        ],
      },
      es: {
        title: 'CTC Bike Health',
        tagline: 'La salud de los componentes de tu bici, con Strava',
        summary:
          'Se conecta a tu cuenta de Strava, analiza tus datos de ciclismo y predice cuándo los componentes de la bicicleta necesitan mantenimiento o reemplazo. El desgaste se calcula según distancia, ascenso y descenso, y cada tipo de componente los pondera de forma distinta.',
        highlights: [
          'Inicio de sesión con Strava (OAuth) y tokens cifrados con AES-256-GCM',
          'Modelo de desgaste para 6 tipos de componentes: cadena, bielas, cambio trasero, pastillas de freno y rodamientos',
          'Sincronización automática con webhooks y tareas programadas (cron)',
          'Monorepo con un paquete compartido de tipos y la fórmula de desgaste',
          'Al desconectarse se borran todos los datos del usuario (borrado en cascada)',
        ],
      },
    },
  },
  {
    slug: 'alert-system',
    repo: 'https://github.com/Falupi22/alert-system-exercise',
    status: 'exercise',
    categories: ['backend', 'web'],
    stack: ['TypeScript', 'Node.js', 'React', 'RabbitMQ', 'Redis', 'Socket.IO', 'Docker', 'Kubernetes', 'Skaffold'],
    year: 2025,
    featured: true,
    icon: 'alert',
    text: {
      he: {
        title: 'מערכת הפצת התרעות',
        tagline: 'התרעות חירום בזמן אמת, בארכיטקטורת מיקרו-שירותים',
        summary:
          'מערכת שמקבלת התרעות חירום ממקורות שונים בזמן אמת ומפיצה אותן למספר גדול של לקוחות. צד השרת בנוי משלושה מיקרו-שירותים ב-TypeScript, עם RabbitMQ ו-Redis ביניהם, ופריסה מקומית כאשכול Kubernetes.',
        highlights: [
          'Listener שמקבל את הנתונים הגולמיים ומכניס אותם לתור ב-RabbitMQ',
          'Processor שמאגד אירועים ב-Redis ומטפל בכפילויות',
          'Notify שמפיץ את ההתרעות ללקוחות דרך Redis Pub/Sub ו-Socket.IO',
          'פריסת כל צד השרת בפקודה אחת עם Skaffold',
          'מסמך תכנון שמסביר את ההחלטות ואת אפשרויות ההרחבה',
        ],
      },
      en: {
        title: 'Alert Distribution System',
        tagline: 'Real-time emergency alerts on a microservices architecture',
        summary:
          'Receives emergency alerts from several sources in real time and delivers them to a large number of clients. The back end is three TypeScript microservices connected by RabbitMQ and Redis, deployed locally as a Kubernetes cluster.',
        highlights: [
          'Listener service that takes raw data and queues it in RabbitMQ',
          'Processor service that aggregates events in Redis and removes duplicates',
          'Notify service that pushes alerts to clients through Redis Pub/Sub and Socket.IO',
          'One-command deployment of the whole back end with Skaffold',
          'Design document covering the trade-offs and how it scales',
        ],
      },
      es: {
        title: 'Sistema de distribución de alertas',
        tagline: 'Alertas de emergencia en tiempo real con microservicios',
        summary:
          'Recibe alertas de emergencia de varias fuentes en tiempo real y las distribuye a una gran cantidad de clientes. El back end son tres microservicios en TypeScript conectados con RabbitMQ y Redis, desplegados localmente como un clúster de Kubernetes.',
        highlights: [
          'Servicio Listener que recibe los datos y los encola en RabbitMQ',
          'Servicio Processor que agrega eventos en Redis y elimina duplicados',
          'Servicio Notify que envía las alertas a los clientes con Redis Pub/Sub y Socket.IO',
          'Despliegue de todo el back end con un solo comando usando Skaffold',
          'Documento de diseño con las decisiones y la escalabilidad',
        ],
      },
    },
  },
  {
    slug: 'trekanic',
    repo: 'https://github.com/Falupi22/trekanic',
    status: 'archived',
    categories: ['web', 'backend'],
    stack: ['TypeScript', 'React', 'Chakra UI', 'Zustand', 'Node.js', 'Express', 'MongoDB', 'Mongoose', 'Passport', 'Socket.IO', 'Nodemailer'],
    year: 2025,
    featured: true,
    icon: 'calendar',
    text: {
      he: {
        title: 'Trekanic',
        tagline: 'זימון תורים למעבדת אופניים',
        summary:
          'פלטפורמה שבה לקוחות של מעבדת אופניים קובעים, משנים ומבטלים תורים מכל מכשיר. למנהל יש לוח זמנים מלא, וכל שינוי שלו שולח ללקוח מייל אוטומטי. הפרויקט בארכיון כרגע.',
        highlights: [
          'קביעה, עריכה וביטול של תורים בממשק מותאם לנייד',
          'לוח תורים למנהל, עם עריכה ומחיקה',
          'מיילים אוטומטיים ללקוח על כל שינוי או ביטול',
          'כניסה ללקוחות מורשים בלבד, עם Passport ו-Sessions',
          'מונו-ריפו של לקוח ושרת ב-TypeScript',
        ],
      },
      en: {
        title: 'Trekanic',
        tagline: 'Appointment scheduling for a bike workshop',
        summary:
          'A platform where a bike workshop’s clients book, change and cancel appointments from any device. The admin gets a full scheduler, and every change they make emails the client automatically. The project is currently archived.',
        highlights: [
          'Book, edit and cancel appointments in a mobile-friendly UI',
          'Admin scheduler with edit and delete',
          'Automatic emails to the client on every change or cancellation',
          'Access for verified clients only, with Passport and sessions',
          'TypeScript monorepo with client and server packages',
        ],
      },
      es: {
        title: 'Trekanic',
        tagline: 'Agenda de citas para un taller de bicicletas',
        summary:
          'Una plataforma donde los clientes de un taller de bicicletas reservan, modifican y cancelan citas desde cualquier dispositivo. El administrador tiene una agenda completa y cada cambio que hace envía un correo automático al cliente. Actualmente el proyecto está archivado.',
        highlights: [
          'Reservar, editar y cancelar citas en una interfaz adaptada al móvil',
          'Agenda de administración con edición y borrado',
          'Correos automáticos al cliente ante cada cambio o cancelación',
          'Acceso solo para clientes verificados, con Passport y sesiones',
          'Monorepo en TypeScript con paquetes de cliente y servidor',
        ],
      },
    },
  },
  {
    slug: 'job-search-tracker',
    repo: 'https://github.com/Falupi22/job-search-blog-post',
    live: 'https://job-search-blog-post.vercel.app',
    status: 'live',
    categories: ['web'],
    stack: ['React', 'TypeScript', 'Vite', 'MUI', 'Tailwind CSS', 'Firebase', 'Recharts', 'Markdown'],
    year: 2026,
    featured: true,
    icon: 'chart',
    text: {
      he: {
        title: 'מסע חיפוש העבודה',
        tagline: 'חיפוש העבודה שלי, מתועד באתר',
        summary:
          'אתר שמתעד את מסע חיפוש העבודה שלי: פוסטים, נתונים וגרפים על התהליך. בנוי ב-React ו-TypeScript, עם Firebase, גרפים ב-Recharts ותמיכה מלאה בעברית ובכיווניות RTL.',
        highlights: [
          'פוסטים שנכתבים ב-Markdown',
          'גרפים וסטטיסטיקות של התהליך ב-Recharts',
          'Firebase לנתונים',
          'תמיכה ב-RTL עם MUI ו-stylis-plugin-rtl',
          'באוויר ב-Vercel',
        ],
      },
      en: {
        title: 'Job Search Journey',
        tagline: 'My job search, tracked in a website',
        summary:
          'A site that documents my job search: posts, numbers and charts about the process. Built with React and TypeScript, with Firebase, Recharts charts and full Hebrew right-to-left support.',
        highlights: [
          'Posts written in Markdown',
          'Charts and statistics of the process with Recharts',
          'Firebase for data',
          'Right-to-left support with MUI and stylis-plugin-rtl',
          'Live on Vercel',
        ],
      },
      es: {
        title: 'Mi búsqueda de empleo',
        tagline: 'Mi búsqueda de trabajo, documentada en un sitio web',
        summary:
          'Un sitio que documenta mi búsqueda de empleo: publicaciones, cifras y gráficos del proceso. Hecho con React y TypeScript, con Firebase, gráficos con Recharts y soporte completo de hebreo de derecha a izquierda.',
        highlights: [
          'Publicaciones escritas en Markdown',
          'Gráficos y estadísticas del proceso con Recharts',
          'Firebase para los datos',
          'Soporte de derecha a izquierda con MUI y stylis-plugin-rtl',
          'En producción en Vercel',
        ],
      },
    },
  },
  {
    slug: 'kinesis-lambda',
    repo: 'https://github.com/Falupi22/saiflow-assignment',
    status: 'exercise',
    categories: ['backend'],
    stack: ['TypeScript', 'AWS Lambda', 'Amazon Kinesis', 'PostgreSQL', 'AWS SAM', 'Secrets Manager', 'Nx', 'Docker Compose'],
    year: 2024,
    featured: true,
    icon: 'cloud',
    text: {
      he: {
        title: 'Lambda: מ-Kinesis ל-PostgreSQL',
        tagline: 'עיבוד זרם נתונים ב-AWS Lambda',
        summary:
          'פונקציית AWS Lambda ב-TypeScript שקוראת הודעות OCPP (פרוטוקול עמדות טעינה) מ-Amazon Kinesis ושומרת אותן ב-PostgreSQL. הסביבה המקומית רצה עם AWS SAM ו-Docker Compose, כולל Secrets Manager מקומי.',
        highlights: [
          'קוד מחולק לשכבות: הגדרות, מסד נתונים, מודלים וכלים',
          'הרצה מקומית עם AWS SAM ו-Nx',
          'PostgreSQL ו-Secrets Manager מקומיים ב-Docker Compose',
          'קובץ בדיקת עומס עם 365 רשומות לעיבוד בבת אחת',
        ],
      },
      en: {
        title: 'Lambda: Kinesis to PostgreSQL',
        tagline: 'Stream processing on AWS Lambda',
        summary:
          'A TypeScript AWS Lambda function that reads OCPP (EV-charger protocol) messages from Amazon Kinesis and stores them in PostgreSQL. The local environment runs on AWS SAM and Docker Compose, including a local Secrets Manager.',
        highlights: [
          'Layered code: config, database, models and utilities',
          'Local runs with AWS SAM and Nx',
          'Local PostgreSQL and Secrets Manager in Docker Compose',
          'Load-test event with 365 records processed in one go',
        ],
      },
      es: {
        title: 'Lambda: de Kinesis a PostgreSQL',
        tagline: 'Procesamiento de streams en AWS Lambda',
        summary:
          'Una función de AWS Lambda en TypeScript que lee mensajes OCPP (protocolo de cargadores de vehículos eléctricos) desde Amazon Kinesis y los guarda en PostgreSQL. El entorno local funciona con AWS SAM y Docker Compose, incluido un Secrets Manager local.',
        highlights: [
          'Código por capas: configuración, base de datos, modelos y utilidades',
          'Ejecución local con AWS SAM y Nx',
          'PostgreSQL y Secrets Manager locales en Docker Compose',
          'Evento de prueba de carga con 365 registros procesados de una vez',
        ],
      },
    },
  },
  {
    slug: 'wi-bye',
    repo: 'https://github.com/Falupi22/wi-bye',
    categories: ['desktop'],
    stack: ['Python 3.12', 'Windows', 'PyInstaller', 'Plyer'],
    year: 2024,
    featured: true,
    icon: 'wifi',
    text: {
      he: {
        title: 'Wi-Bye',
        tagline: 'האפליקציה שדואגת שתישארו מחוברים',
        summary:
          'אפליקציית Windows ב-Python למקומות עם הרבה רשתות Wi-Fi לא יציבות. שומרים את הרשתות באזור עם הסיסמאות שלהן, והאפליקציה סורקת ומתחברת לרשת אחרת כל עוד אין חיבור לאינטרנט.',
        highlights: [
          'רשימת רשתות וסיסמאות שמוגדרת פעם אחת',
          'סריקה וחיבור אוטומטיים עד שיש אינטרנט',
          'אפליקציית דסקטופ ל-Windows, נארזת עם PyInstaller',
        ],
      },
      en: {
        title: 'Wi-Bye',
        tagline: 'The app that keeps you online',
        summary:
          'A Python app for Windows, made for places with many unstable Wi-Fi networks. Save the networks around you with their passwords, and it scans and connects to another one for as long as you are offline.',
        highlights: [
          'Networks and passwords are set up once',
          'Automatic scanning and reconnecting until you are online',
          'Windows desktop app, packaged with PyInstaller',
        ],
      },
      es: {
        title: 'Wi-Bye',
        tagline: 'La app que te mantiene conectado',
        summary:
          'Una aplicación en Python para Windows, pensada para lugares con muchas redes Wi-Fi inestables. Guardas las redes de la zona con sus contraseñas y la app escanea y se conecta a otra mientras no tengas internet.',
        highlights: [
          'Las redes y contraseñas se configuran una sola vez',
          'Escaneo y reconexión automáticos hasta tener internet',
          'App de escritorio para Windows, empaquetada con PyInstaller',
        ],
      },
    },
  },
  {
    slug: 'ai-pixelart',
    repo: 'https://github.com/Falupi22/ai-pixelart-mc-plugin',
    categories: ['fun'],
    stack: ['Java', 'Maven', 'CraftBukkit', 'OpenAI API'],
    year: 2024,
    featured: true,
    icon: 'cube',
    text: {
      he: {
        title: 'AI PixelArt ל-Minecraft',
        tagline: 'מפרומפט לפיקסל-ארט בתוך העולם',
        summary:
          'פלאגין Minecraft ב-Java שמקבל תיאור טקסטואלי, יוצר ממנו תמונה עם בינה מלאכותית ובונה אותה כפיקסל-ארט בתוך המשחק, בכיוון ובגודל שבוחרים. נכתב כהשראה למפתחי פלאגינים.',
        highlights: [
          'פקודה אחת: /aipa prompt "..." עם כיוון וגודל',
          'שילוב של יצירת תמונות ב-AI עם פיקסל-ארט',
          'שרת CraftBukkit 1.20.1 ומעלה, נבנה עם Maven',
        ],
      },
      en: {
        title: 'AI PixelArt for Minecraft',
        tagline: 'From a prompt to pixel art in your world',
        summary:
          'A Java Minecraft plugin that takes a text prompt, generates an image with AI and builds it as pixel art inside the game, facing the direction and at the size you choose. Written as inspiration for plugin developers.',
        highlights: [
          'One command: /aipa prompt "..." with a direction and a size',
          'Combines AI image generation with pixel art',
          'CraftBukkit 1.20.1+ server, built with Maven',
        ],
      },
      es: {
        title: 'AI PixelArt para Minecraft',
        tagline: 'De un prompt a pixel art dentro de tu mundo',
        summary:
          'Un plugin de Minecraft en Java que toma un texto, genera una imagen con IA y la construye como pixel art dentro del juego, en la dirección y el tamaño que elijas. Escrito como inspiración para desarrolladores de plugins.',
        highlights: [
          'Un solo comando: /aipa prompt "..." con dirección y tamaño',
          'Combina generación de imágenes con IA y pixel art',
          'Servidor CraftBukkit 1.20.1 o superior, compilado con Maven',
        ],
      },
    },
  },
  {
    slug: 'chrome-extensions',
    repo: 'https://github.com/Falupi22/useful-chrome-extensions',
    categories: ['fun'],
    stack: ['JavaScript', 'Chrome Extensions API'],
    year: 2024,
    featured: false,
    icon: 'puzzle',
    text: {
      he: {
        title: 'תוספים שימושיים ל-Chrome',
        tagline: 'תוספים קטנים לעבודה היומיומית',
        summary:
          'אוסף תוספים ל-Chrome למשתמשים ולמפתחים: השתקה של כל הלשוניות שמשמיעות קול, וסגירה של כל לשוניות Stack Overflow בחלון, ישר מתפריט הקליק הימני.',
        highlights: ['voice-control: משתיק את כל הלשוניות שמנגנות', 'close-stackoverflow: סוגר את כל לשוניות Stack Overflow'],
      },
      en: {
        title: 'Useful Chrome Extensions',
        tagline: 'Small extensions for everyday browsing',
        summary:
          'A set of Chrome extensions for users and developers: mute every tab that is playing audio, and close all Stack Overflow tabs in the window, right from the context menu.',
        highlights: ['voice-control: mutes every tab playing audio', 'close-stackoverflow: closes all Stack Overflow tabs'],
      },
      es: {
        title: 'Extensiones útiles para Chrome',
        tagline: 'Pequeñas extensiones para el día a día',
        summary:
          'Un conjunto de extensiones de Chrome para usuarios y desarrolladores: silenciar todas las pestañas que reproducen audio y cerrar todas las pestañas de Stack Overflow de la ventana, desde el menú contextual.',
        highlights: ['voice-control: silencia todas las pestañas con audio', 'close-stackoverflow: cierra todas las pestañas de Stack Overflow'],
      },
    },
  },
];

/** Smaller repositories, listed (not given their own page) under "More on GitHub". */
export const moreRepos: { name: string; repo: string; lang: string; text: Record<Lang, string> }[] = [
  {
    name: 'The Ultimate TicTacToe',
    repo: 'https://github.com/Falupi22/theultimatetictactoe',
    lang: 'C#',
    text: { he: 'איקס-עיגול גמיש', en: 'Flexible tic-tac-toe', es: 'Tres en raya flexible' },
  },
  {
    name: 'Simple Online Bingo',
    repo: 'https://github.com/Falupi22/simpleonlinebingo',
    lang: 'C#',
    text: {
      he: 'משחק בינגו מקוון על TCP, כולל השרת (2018)',
      en: 'Online bingo game over TCP, with its server (2018)',
      es: 'Bingo en línea sobre TCP, con su servidor (2018)',
    },
  },
  {
    name: 'Version Notifier',
    repo: 'https://github.com/Falupi22/version-notifier',
    lang: '—',
    text: {
      he: 'חיפוש אוטומטי של גרסאות חדשות לספריות שלך',
      en: 'Automatic search for new versions of your libraries',
      es: 'Búsqueda automática de nuevas versiones de tus librerías',
    },
  },
  {
    name: 'Backstage × Komodor',
    repo: 'https://github.com/Falupi22/backstage-komodor',
    lang: '—',
    text: {
      he: 'פלאגין אינטגרציה של Komodor ל-Backstage',
      en: 'Komodor integration plugin for Backstage',
      es: 'Plugin de integración de Komodor para Backstage',
    },
  },
];

export const findProject = (slug: string | undefined) => projects.find((p) => p.slug === slug);
