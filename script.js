/**
 * scripts.js
 *
 * Clean Code Implementation for Miguel Garcia Hermida Portfolio
 * Features: OOP architecture, Theme Management, Intersection Observer, i18n, Interactive Hover Effects
 *
 * Language model:
 *  - Default language is Spanish (sales-first, target market = Spain).
 *  - The sales content (Servicios, FAQ, sales hero copy) is Spanish-only and
 *    hardcoded in index.html; elements tagged data-lang-only="es" are shown only
 *    when the active language is Spanish, so EN/FR render a clean technical portfolio.
 */

// Translations Dictionary
const translations = {
  en: {
    "nav.about": "About",
    "nav.work": "Work",
    "nav.cv": "CV",
    "nav.contact": "Contact",
    "hero.role": "Software developer",
    "hero.cv": "View CV",
    "hero.chip1": "Python / FastAPI",
    "hero.chip2": "Applied AI",
    "hero.chip3": "Business mindset",
    "hero.subtitle": "Backend Developer — Python · LLMs in production · Cloud.",
    "hero.desc": "I design and build backends in Python (FastAPI/Django) and take LLMs to production: robust APIs and Docker deployments. I come from six years in retail, where I led teams and ran my own business, so I build with the business — and whoever will use it — in mind. Currently expanding into Cloud/DevOps (AWS SAA, Terraform, Kubernetes).",
    "hero.whatsapp": "Message me on WhatsApp",
    "about.title": "About me<span class=\"dot\">.</span>",
    "cv.subtitle": "Miguel Garcia Hermida · Software Developer",
    "cv.desc": "Career, technical profile and downloadable CV in Spanish, English and French.",
    "cv.profile.title": "Technical profile<span class=\"dot\">.</span>",
    "about.p1": "I'm a backend developer focused on <strong>Python (FastAPI/Django)</strong>. During my internship at <strong>Coinscrap Finance</strong> (fintech) I integrated <strong>LLMs in production</strong> in a real product environment. Before tech, I spent six years in retail, led teams and ran my own business — that experience gives me a read on business and customers that I bring to every system I build.",
    "about.p2": "My technical core is <strong>Python (FastAPI/Django)</strong>, with <strong>Node.js</strong> and <strong>TypeScript</strong> on the JavaScript side. REST APIs, <strong>PostgreSQL / SQLAlchemy</strong>, and <strong>Docker</strong>. I integrate <strong>LLMs into production flows</strong> — not demos — with authentication, automated testing (pytest) and solid engineering practices. I'm currently expanding this profile toward Cloud/DevOps with the <strong>AWS SAA</strong> certification, <strong>Terraform</strong> and <strong>Kubernetes</strong>.",
    "about.p3": "<strong>Communication:</strong> with a background in Modern Languages Philology, I have a professional command of <strong>English</strong> and <strong>French</strong>. I translate technical concepts — backend, AI, DevOps — into business language, which is key when the person across the table isn't technical.",
    "about.stack.languages": "Languages",
    "about.stack.core": "Backend & Data",
    "about.stack.ai": "AI in Production & CI/CD",
    "about.stack.learning": "Expanding · In Progress",
    "nav.training": "Training",
    "training.title": "AI training for companies<span class=\"dot\">.</span>",
    "training.lead": "Hands-on training for non-technical teams (admin and office staff, clinic staff, lab technicians...) so they use AI in their real work, safely and productively, with tools such as ChatGPT, Claude or Microsoft 365 Copilot.",
    "training.langs": "Delivered in English or Spanish.",
    "training.who.title": "Who it's for",
    "training.who.text": "Companies and organisations that already use AI tools, or are about to roll them out, and want their team to get real value from them.",
    "training.format.title": "Format",
    "training.format.f1": "Live video sessions (Teams, Google Meet or whatever tool you use), in 2-hour blocks.",
    "training.format.f2": "Reference programme: 10 hours over 5 sessions.",
    "training.format.f3": "A hands-on exercise in every session, reviewed at the start of the next one.",
    "training.format.f4": "Every participant gets a PDF summary guide at the end.",
    "training.adapt.title": "Tailored to your team",
    "training.adapt.text": "The content is adapted to the team's level and industry, and can step up as the course goes on.",
    "training.syllabus.title": "Typical syllabus",
    "training.m1": "Fundamentals and safe use of AI at work",
    "training.m2": "AI to save time every day: writing, summarising and managing email",
    "training.m3": "AI to analyse data and build reports",
    "training.m4": "AI for meetings, presentations and teamwork",
    "training.m5": "Your own use cases, combining documents and tools, an introduction to AI agents, and governance",
    "training.proof": "Already delivered to an analytical laboratory, healthcare and veterinary clinics, a law firm, a pet crematorium and other businesses. IT consultancies trust me to train their clients.",
    "training.fact.btn": "How much time does AI save?",
    "training.fact.title": "How much time does AI save?",
    "training.fact.text": "Professionals who know how to use AI at work spend up to <strong>40% less time</strong> writing documents, reports and emails, and save <strong>40 minutes to an hour a day</strong> on average.",
    "training.fact.close": "This training shows your team how to get those savings in their real work.",
    "training.cta": "Request a programme for your team",
    "projects.title": "Projects<span class=\"dot\">.</span>",
    "projects.eco.title": "Own ecosystem",
    "projects.eco.intro": "Own projects, built from start to finish.",
    "projects.other.title": "Other projects",
    "projects.p4.overline": "Cloud-Native PWA",
    "projects.p4.line": "Gym routines and habits app, live in the cloud.",
    "projects.p4.desc": "A full-stack fitness & habits PWA: periodized gym routines, daily streaks, body-metrics tracking, and scheduled anti-sedentary notifications. Multi-user with JWT auth, deployed to GCP Cloud Run via Terraform and GitHub Actions CI/CD.",
    "projects.p1.overline": "Enterprise Tooling",
    "projects.p1.line": "Staff management with automatic salary calculation.",
    "projects.p1.desc": "A comprehensive workforce management application emphasizing Clean Architecture. Features dynamic salary calculations based on contract variables.",
    "projects.invoice.overline": "AI Agent · Document Automation",
    "projects.invoice.line": "Reads invoice PDFs and flags anything that does not add up.",
    "projects.invoice.desc": "An AI agent that turns invoice and delivery-note PDFs (text or scanned) into structured, validated data ready for Google Sheets. It doesn't blindly trust the LLM: it cross-checks amounts (lines vs. tax base vs. total) and flags anything that doesn't add up as needs_review instead of letting bad data through.",
    "projects.rehab.overline": "Full-Stack · Healthtech",
    "projects.rehab.line": "Therapy app for people recovering from a brain injury.",
    "projects.rehab.desc": "A therapeutic PWA for patients with acquired brain injury (stroke, TBI). Built under strict clinical-accessibility principles: near-zero cognitive load, oversized hitboxes, error-tolerant \"magnetic\" drag & drop and positive feedback. Production-grade deployment with hardened security (nginx, CSP).",
    "projects.gitedu.overline": "Developer Tool · Desktop",
    "projects.gitedu.line": "Shows what each Git command will do before you run it.",
    "projects.gitedu.desc": "A desktop app that visualizes your local repositories as an interactive commit graph and — unlike most Git GUIs — shows the exact command it's about to run and its effect on the branch tree before running it. It even scripts interactive rebase with no terminal.",
    "experience.title": "Career Trajectory<span class=\"dot\">.</span>",
    "experience.e0.badge": "The Road Ahead",
    "experience.e0.role": "Cloud & DevOps Engineer",
    "experience.e0.date": "Where I'm heading next",
    "experience.e0.desc": "Building on solid backend foundations, my goal is to grow into Cloud & DevOps engineering: deepening Infrastructure as Code (Terraform), container orchestration with Kubernetes, and CI/CD pipelines on AWS and GCP. I want to own the full path from code to resilient, automated production infrastructure.",
    "experience.free.role": "Freelance Developer — AI Automation",
    "experience.free.date": "2026 — Present",
    "experience.free.desc": "I help clinics, real-estate agencies and self-employed professionals automate customer service and lead capture: WhatsApp AI agents, appointment scheduling, custom automations and bespoke development — taken to production, not left as a demo.",
    "experience.e1.role": "Backend Developer — Coinscrap Finance (fintech)",
    "experience.e1.date": "Apr 2026 — Jul 2026 · Internship",
    "experience.e1.desc": "Integrated LLMs into production with Python, inside a real fintech product. REST APIs, PostgreSQL/SQLAlchemy, automated testing (pytest) and containerized environments with Docker.",
    "experience.e2.role": "Higher Degree in Web Application Development (DAW)",
    "experience.e2.date": "2024 — 2026",
    "experience.e2.desc": "Formalized deep technical skills traversing the entire software stack. Engineered complex backend solutions, REST APIs, and gained extensive practice in database administration, server deployments, and modern architectural patterns.",
    "experience.e3.role": "Team & Operations Management (Retail)",
    "experience.e3.date": "6 years · until 2024",
    "experience.e3.desc": "Six years in retail leading teams and end-to-end operations. Direct client contact, high-stakes negotiation and, above all, getting people to actually adopt new tools and processes — the part that decides whether technology delivers or gathers dust.",
    "contact.title": "Let's build something solid<span class=\"dot\">.</span>",
    "contact.desc": "I'm open to backend roles and to freelance AI-integration projects. Tell me what you're working on and we'll see if I can help.",
    "contact.whatsapp": "Message me on WhatsApp",
    "contact.btn": "Email me",
    "footer.copy": "&copy; <span id=\"year\">2026</span> Miguel García Hermida"
  },
  fr: {
    "nav.about": "À Propos",
    "nav.work": "Projets",
    "nav.cv": "CV",
    "nav.contact": "Contact",
    "hero.role": "Développeur logiciel",
    "hero.cv": "Voir le CV",
    "hero.chip1": "Python / FastAPI",
    "hero.chip2": "IA appliquée",
    "hero.chip3": "Sens du business",
    "hero.subtitle": "Développeur Backend — Python · LLM en production · Cloud.",
    "hero.desc": "Je conçois et développe des backends en Python (FastAPI/Django) et je mets des LLM en production : API robustes et déploiements Docker. Je viens de six ans dans le retail, où j'ai dirigé des équipes et géré mon propre business, donc je construis en pensant au business — et à qui va l'utiliser. J'élargis actuellement mon profil vers le Cloud/DevOps (AWS SAA, Terraform, Kubernetes).",
    "hero.whatsapp": "Écrivez-moi sur WhatsApp",
    "about.title": "À propos<span class=\"dot\">.</span>",
    "cv.subtitle": "Miguel Garcia Hermida · Développeur logiciel",
    "cv.desc": "Parcours, profil technique et CV à télécharger en espagnol, anglais et français.",
    "cv.profile.title": "Profil technique<span class=\"dot\">.</span>",
    "about.p1": "Je suis développeur backend spécialisé en <strong>Python (FastAPI/Django)</strong>. Lors de mon stage chez <strong>Coinscrap Finance</strong> (fintech), j'ai intégré des <strong>LLM en production</strong> dans un environnement produit réel. Avant la tech, j'ai travaillé six ans dans le retail, dirigé des équipes et géré mon propre business — une expérience qui me donne une lecture du business et du client que j'applique à chaque système que je construis.",
    "about.p2": "Mon cœur technique, c'est <strong>Python (FastAPI/Django)</strong>, avec <strong>Node.js</strong> et <strong>TypeScript</strong> côté JavaScript. Les API REST, <strong>PostgreSQL / SQLAlchemy</strong>, et <strong>Docker</strong>. J'intègre des <strong>LLM dans des flux de production</strong> — pas des démos — avec authentification, tests automatisés (pytest) et de bonnes pratiques d'ingénierie. J'élargis actuellement ce profil vers le Cloud/DevOps avec la certification <strong>AWS SAA</strong>, <strong>Terraform</strong> et <strong>Kubernetes</strong>.",
    "about.p3": "<strong>Communication :</strong> fort de mes études en Philologie des Langues Modernes, j'ai une maîtrise professionnelle de l'<strong>anglais</strong> et du <strong>français</strong>. Je traduis les concepts techniques — backend, IA, DevOps — en langage métier, ce qui est clé quand l'interlocuteur n'est pas technique.",
    "about.stack.languages": "Langages",
    "about.stack.core": "Backend & Données",
    "about.stack.ai": "IA en production & CI/CD",
    "about.stack.learning": "En cours d'apprentissage",
    "nav.training": "Formation",
    "training.title": "Formation IA pour les entreprises<span class=\"dot\">.</span>",
    "training.lead": "Une formation pratique pour les équipes non techniques (administration, secrétariat, personnel de cabinet médical, techniciens de laboratoire...) afin qu'elles utilisent l'IA dans leur travail quotidien, de manière sûre et efficace, avec des outils comme ChatGPT, Claude ou Microsoft 365 Copilot.",
    "training.langs": "Formation dispensée en anglais ou en espagnol.",
    "training.who.title": "Pour qui&nbsp;?",
    "training.who.text": "Pour les entreprises et organisations qui utilisent déjà des outils d'IA, ou qui s'apprêtent à les déployer, et qui veulent que leurs collaborateurs en tirent vraiment parti.",
    "training.format.title": "Format",
    "training.format.f1": "Sessions en direct par visioconférence (Teams, Google Meet ou l'outil que vous utilisez), par blocs de 2 heures.",
    "training.format.f2": "Programme de référence&nbsp;: 10 heures réparties sur 5 sessions.",
    "training.format.f3": "Un exercice pratique à chaque session, corrigé au début de la suivante.",
    "training.format.f4": "Chaque participant reçoit un guide récapitulatif en PDF à la fin.",
    "training.adapt.title": "Adaptée à votre équipe",
    "training.adapt.text": "Le contenu s'adapte au niveau et au secteur de l'équipe, et peut monter en niveau au fil des sessions.",
    "training.syllabus.title": "Programme type",
    "training.m1": "Fondamentaux et usage sûr de l'IA en entreprise",
    "training.m2": "L'IA pour gagner du temps au quotidien&nbsp;: rédiger, résumer et gérer ses e-mails",
    "training.m3": "L'IA pour analyser des données et préparer des rapports",
    "training.m4": "L'IA pour les réunions, les présentations et le travail en équipe",
    "training.m5": "Vos cas concrets, combinaison de documents et d'outils, introduction aux agents IA et gouvernance",
    "training.proof": "Formation déjà dispensée à un laboratoire d'analyses, à des cliniques médicales et vétérinaires, à une étude d'avocats, à un crématorium pour animaux et à d'autres entreprises. Des sociétés de conseil IT me confient la formation de leurs clients.",
    "training.fact.btn": "Combien de temps l'IA fait-elle gagner&nbsp;?",
    "training.fact.title": "Combien de temps l'IA fait-elle gagner&nbsp;?",
    "training.fact.text": "Les professionnels qui savent utiliser l'IA dans leur travail passent jusqu'à <strong>40&nbsp;% de temps en moins</strong> à rédiger des textes, des rapports et des e-mails, et gagnent en moyenne <strong>entre 40 minutes et 1 heure par jour</strong>.",
    "training.fact.close": "Cette formation apprend à votre équipe à obtenir ce gain dans son travail réel.",
    "training.cta": "Demandez un programme pour votre équipe",
    "projects.title": "Projets<span class=\"dot\">.</span>",
    "projects.eco.title": "Écosystème propre",
    "projects.eco.intro": "Des projets personnels, construits de bout en bout.",
    "projects.other.title": "Autres projets",
    "projects.p4.overline": "PWA Cloud-Native",
    "projects.p4.line": "Appli de routines de gym et d’habitudes, en ligne dans le cloud.",
    "projects.p4.desc": "Une PWA full-stack de fitness & habitudes : routines de gym périodisées, séries quotidiennes, suivi des mesures corporelles et notifications anti-sédentarité programmées. Multi-utilisateur avec authentification JWT, déployée sur GCP Cloud Run via Terraform et des pipelines CI/CD GitHub Actions.",
    "projects.p1.overline": "Outils d'Entreprise",
    "projects.p1.line": "Gestion du personnel avec calcul automatique des salaires.",
    "projects.p1.desc": "Une application de gestion de la main-d'œuvre axée sur la Clean Architecture. Calculs dynamiques de salaires basés sur les variables de contrat.",
    "projects.invoice.overline": "Agent IA · Automatisation documentaire",
    "projects.invoice.line": "Lit les PDF de factures et signale ce qui ne cadre pas.",
    "projects.invoice.desc": "Un agent IA qui transforme les PDF de factures et bons de livraison (texte ou scannés) en données structurées et validées, prêtes pour Google Sheets. Il ne fait pas aveuglément confiance au LLM : il recoupe les montants (lignes vs. base imposable vs. total) et signale tout ce qui ne colle pas comme needs_review au lieu de laisser passer une donnée erronée.",
    "projects.rehab.overline": "Full-Stack · Healthtech",
    "projects.rehab.line": "Appli de rééducation pour personnes ayant subi une lésion cérébrale.",
    "projects.rehab.desc": "Une PWA thérapeutique pour les patients atteints de lésions cérébrales acquises (AVC, TCC). Conçue selon des principes stricts d'accessibilité clinique : charge cognitive quasi nulle, zones de clic surdimensionnées, glisser-déposer « magnétique » tolérant à l'erreur motrice et feedback positif. Déploiement de production avec sécurité renforcée (nginx, CSP).",
    "projects.gitedu.overline": "Outil Développeur · Desktop",
    "projects.gitedu.line": "Montre l’effet de chaque commande Git avant de l’exécuter.",
    "projects.gitedu.desc": "Une application de bureau qui visualise vos dépôts locaux sous forme de graphe de commits interactif et — contrairement à la plupart des GUI Git — montre la commande exacte qu'elle va exécuter et son effet sur l'arbre des branches avant de la lancer. Elle scripte même le rebase interactif sans terminal.",
    "experience.title": "Trajectoire professionnelle<span class=\"dot\">.</span>",
    "experience.e0.badge": "La Suite",
    "experience.e0.role": "Ingénieur Cloud & DevOps",
    "experience.e0.date": "Ma prochaine étape",
    "experience.e0.desc": "En m'appuyant sur des bases backend solides, mon objectif est d'évoluer vers l'ingénierie Cloud & DevOps : approfondir l'Infrastructure as Code (Terraform), l'orchestration de conteneurs avec Kubernetes et les pipelines CI/CD sur AWS et GCP. Je souhaite maîtriser tout le parcours, du code à une infrastructure de production résiliente et automatisée.",
    "experience.free.role": "Développeur Freelance — Automatisation IA",
    "experience.free.date": "2026 — Présent",
    "experience.free.desc": "J'aide les cliniques, agences immobilières et indépendants à automatiser la relation client et la captation de leads : agents d'IA sur WhatsApp, prise de rendez-vous, automatisations et développement sur mesure — mis en production, pas laissés en démo.",
    "experience.e1.role": "Développeur Backend — Coinscrap Finance (fintech)",
    "experience.e1.date": "Avr. 2026 — Juil. 2026 · Stage",
    "experience.e1.desc": "Intégration de LLM en production avec Python, au sein d'un produit fintech réel. API REST, PostgreSQL/SQLAlchemy, tests automatisés (pytest) et environnements conteneurisés avec Docker.",
    "experience.e2.role": "Brevet de Technicien Supérieur (BTS) en Développement d'Applications Web",
    "experience.e2.date": "2024 — 2026",
    "experience.e2.desc": "Acquisition de compétences techniques approfondies couvrant l'ensemble de la stack logicielle. Ingénierie de solutions backend complexes, d'API REST et pratique intensive de l'administration de bases de données, des déploiements de serveurs et des modèles d'architecture modernes.",
    "experience.e3.role": "Gestion d'équipes & d'opérations (Retail)",
    "experience.e3.date": "6 ans · jusqu'en 2024",
    "experience.e3.desc": "Six ans dans le retail à diriger des équipes et des opérations de bout en bout. Contact client direct, négociation à forts enjeux et, surtout, faire adopter réellement de nouveaux outils et processus — ce qui décide si la technologie apporte de la valeur ou prend la poussière.",
    "contact.title": "Construisons quelque chose de solide<span class=\"dot\">.</span>",
    "contact.desc": "Je suis ouvert aux postes backend et aux projets freelance d'intégration d'IA. Dites-moi sur quoi vous travaillez et nous verrons si je peux aider.",
    "contact.whatsapp": "Écrivez-moi sur WhatsApp",
    "contact.btn": "M'écrire un email",
    "footer.copy": "&copy; <span id=\"year\">2026</span> Miguel García Hermida"
  },
  es: {
    "nav.about": "Perfil",
    "nav.work": "Proyectos",
    "nav.cv": "CV",
    "nav.contact": "Contacto",
    "hero.role": "Formación en IA y&nbsp;automatización para empresas",
    "hero.chip1": "Formación en IA",
    "hero.chip2": "Automatizaciones",
    "hero.chip3": "Software a medida",
    "hero.subtitle": "Desarrollador de software · Automatización e IA aplicada a negocios.",
    "hero.desc": "Ayudo a empresas y consultoras a sacar partido a la IA: <strong>formo a sus equipos</strong> y desarrollo <strong>automatizaciones y software a medida</strong>. Soy desarrollador de software y antes dirigí equipos durante seis años, así que hablo el idioma del negocio, no solo el del código.",
    "hero.whatsapp": "Escríbeme por WhatsApp",
    "about.title": "Sobre mí<span class=\"dot\">.</span>",
    "cv.subtitle": "Miguel Garcia Hermida · Desarrollador de software",
    "cv.desc": "Trayectoria, perfil técnico y CV descargable en español, inglés y francés.",
    "cv.profile.title": "Perfil técnico<span class=\"dot\">.</span>",
    "about.p1": "Soy desarrollador de software y, antes de la tecnología, trabajé seis años en retail, lideré equipos y tuve mi propio negocio. Esa mezcla (saber construir de verdad y saber cómo funciona un negocio por dentro) es lo que hace que lo que entrego se use y dé resultados, en vez de quedarse en un cajón. He llevado <strong>IA a producción</strong> en el sector financiero, así que me manejo bien con datos sensibles y procesos que no admiten errores.",
    "about.p2": "En lo técnico, mi núcleo es <strong>Python (FastAPI/Django)</strong>, con <strong>Node.js</strong> y <strong>TypeScript</strong> en el lado JavaScript. APIs REST, <strong>PostgreSQL / SQLAlchemy</strong>, y <strong>Docker</strong>. Integro <strong>LLM en flujos de producción</strong> —no en demos— con autenticación, tests automatizados (pytest) y buenas prácticas. Estoy ampliando perfil hacia Cloud/DevOps con la certificación <strong>AWS SAA</strong>, <strong>Terraform</strong> y <strong>Kubernetes</strong>.",
    "about.p3": "<strong>Comunicación:</strong> vengo de la Filología de Lenguas Modernas y de años liderando equipos. Sé explicar lo técnico en lenguaje de negocio, y por eso mis formaciones se entienden y se aplican. Imparto formación en <strong>español o en inglés</strong>.",
    "about.stack.languages": "Lenguajes",
    "about.stack.core": "Backend y Datos",
    "about.stack.ai": "IA en producción & CI/CD",
    "about.stack.learning": "Ampliando · en curso",
    "nav.training": "Formación",
    "training.title": "Formación en IA para empresas<span class=\"dot\">.</span>",
    "training.lead": "Formación práctica para equipos no técnicos (administración, oficina, personal de clínica, técnicos de laboratorio...) para que usen la IA en su trabajo real, de forma segura y productiva, con herramientas como ChatGPT, Claude o Microsoft 365 Copilot.",
    "training.langs": "Impartida en español o en inglés.",
    "training.who.title": "Para quién",
    "training.who.text": "Empresas y organizaciones que ya usan (o van a usar) herramientas de IA y quieren que su equipo les saque partido de verdad.",
    "training.format.title": "Formato",
    "training.format.f1": "Sesiones en directo por videollamada (Teams, Google Meet o la herramienta que uséis), en bloques de 2 horas.",
    "training.format.f2": "Programa de referencia: 10 horas en 5 sesiones.",
    "training.format.f3": "Un ejercicio práctico en cada sesión, que se corrige al inicio de la siguiente.",
    "training.format.f4": "Cada asistente recibe una guía-resumen en PDF al final.",
    "training.adapt.title": "Adaptada a tu equipo",
    "training.adapt.text": "El contenido se ajusta al nivel y al sector del equipo, y se puede subir de nivel sobre la marcha.",
    "training.syllabus.title": "Temario tipo",
    "training.m1": "Fundamentos y uso seguro de la IA en la empresa",
    "training.m2": "IA para ahorrar tiempo en el día a día: redactar, resumir y gestionar el correo",
    "training.m3": "IA para analizar datos y preparar informes",
    "training.m4": "IA para reuniones, presentaciones y trabajo en equipo",
    "training.m5": "Casos reales de tu empresa, combinación de documentos y herramientas, introducción a los agentes de IA y gobernanza",
    "training.proof": "Formación ya impartida a un laboratorio de análisis, clínicas sanitarias y veterinarias, un despacho de abogados, un crematorio de animales y otros negocios. Consultoras IT confían en mí para formar a sus clientes.",
    "training.fact.btn": "¿Cuánto tiempo ahorra la IA?",
    "training.fact.title": "¿Cuánto tiempo ahorra la IA?",
    "training.fact.text": "Los profesionales que saben usar la IA en su trabajo tardan hasta un <strong>40% menos</strong> en redactar textos, informes y correos, y ahorran de media <strong>entre 40 minutos y 1 hora al día</strong>.",
    "training.fact.close": "Con esta formación, tu equipo aprende a conseguir ese ahorro en su trabajo real.",
    "training.cta": "Pide un programa para tu equipo",
    "projects.title": "Proyectos<span class=\"dot\">.</span>",
    "projects.eco.title": "Ecosistema propio",
    "projects.eco.intro": "Proyectos propios, construidos de principio a fin.",
    "projects.other.title": "Otros proyectos",
    "projects.p4.overline": "PWA Cloud-Native",
    "projects.p4.line": "App de rutinas de gimnasio y hábitos, funcionando en la nube.",
    "projects.p4.desc": "Una PWA full-stack de fitness y hábitos: rutinas de gimnasio periodizadas, rachas diarias, seguimiento de métricas corporales y notificaciones antisedentarismo programadas. Multiusuario con autenticación JWT, desplegada en GCP Cloud Run mediante Terraform y pipelines CI/CD de GitHub Actions.",
    "projects.p1.overline": "Herramientas Empresariales",
    "projects.p1.line": "Gestión de personal con cálculo automático de salarios.",
    "projects.p1.desc": "Una aplicación integral de gestión de personal centrada en Clean Architecture. Cálculos dinámicos de salario basados en las variables del contrato.",
    "projects.invoice.overline": "Agente IA · Automatización documental",
    "projects.invoice.line": "Lee facturas en PDF y avisa de lo que no cuadra.",
    "projects.invoice.desc": "Un agente de IA que convierte PDFs de facturas y albaranes (con texto o escaneados) en datos estructurados y validados, listos para Google Sheets. No se fía ciegamente del LLM: cuadra los importes (líneas vs. base imponible vs. total) y marca como needs_review cualquier cosa que no encaje, en vez de dejar pasar un dato erróneo.",
    "projects.rehab.overline": "Full-Stack · Healthtech",
    "projects.rehab.line": "App de terapia para personas que se recuperan de un daño cerebral.",
    "projects.rehab.desc": "Una PWA terapéutica para pacientes con daño cerebral adquirido (ictus, TCE). Diseñada bajo principios estrictos de accesibilidad clínica: carga cognitiva casi nula, hitboxes enormes, drag & drop \"magnético\" tolerante al error motriz y feedback positivo. Despliegue de producción con seguridad endurecida (nginx, CSP).",
    "projects.gitedu.overline": "Herramienta Dev · Escritorio",
    "projects.gitedu.line": "Muestra qué hará cada comando de Git antes de ejecutarlo.",
    "projects.gitedu.desc": "Una app de escritorio que visualiza tus repositorios locales como un grafo de commits interactivo y —a diferencia de la mayoría de GUIs de Git— muestra el comando exacto que va a ejecutar y su efecto en el árbol de ramas antes de lanzarlo. Incluso hace rebase interactivo sin terminal.",
    "experience.title": "Trayectoria profesional<span class=\"dot\">.</span>",
    "experience.e0.badge": "El Camino a Seguir",
    "experience.e0.role": "Ingeniero Cloud & DevOps",
    "experience.e0.date": "Mi próximo paso",
    "experience.e0.desc": "Partiendo de una base backend sólida, mi objetivo es crecer hacia la ingeniería Cloud & DevOps: profundizar en la Infraestructura como Código (Terraform), la orquestación de contenedores con Kubernetes y los pipelines CI/CD en AWS y GCP. Quiero dominar todo el recorrido, del código a una infraestructura de producción resiliente y automatizada.",
    "experience.free.role": "Desarrollador Freelance — Automatización con IA",
    "experience.free.date": "2026 — Actualidad",
    "experience.free.desc": "Formación en IA para equipos de empresa, también como apoyo de consultoras IT, y automatizaciones y desarrollo a medida para negocios, llevados a producción, no en demo.",
    "experience.e1.role": "Desarrollador Backend — Coinscrap Finance (fintech)",
    "experience.e1.date": "Abr 2026 — Jul 2026 · Prácticas",
    "experience.e1.desc": "Integré LLM en producción con Python, dentro de un producto fintech real. APIs REST, PostgreSQL/SQLAlchemy, testing automatizado (pytest) y entornos en contenedores con Docker.",
    "experience.e2.role": "Grado Superior en Desarrollo de Aplicaciones Web (DAW)",
    "experience.e2.date": "2024 — 2026",
    "experience.e2.desc": "Consolidación de competencias técnicas profundas a lo largo de todo el stack de software. Ingeniería de soluciones backend complejas, APIs REST y práctica intensiva en administración de bases de datos, despliegue de servidores y patrones de arquitectura modernos.",
    "experience.e3.role": "Gestión de equipos y operaciones (Retail)",
    "experience.e3.date": "6 años · hasta 2024",
    "experience.e3.desc": "Seis años en retail liderando equipos y operaciones de principio a fin. Trato directo con cliente, negociación de alto nivel y, sobre todo, conseguir que la gente adopte de verdad nuevas herramientas y procesos — la parte que decide si la tecnología aporta o se queda en un cajón.",
    "contact.title": "¿Hablamos?<span class=\"dot\">.</span>",
    "contact.desc": "Cuéntame qué proceso os está costando tiempo, qué te gustaría automatizar o qué formación necesita tu equipo. Si eres una consultora y buscas a alguien para formar a tus clientes o desarrollar soluciones con IA, también hablamos. Una llamada corta y vemos si tiene sentido, sin compromiso.",
    "contact.whatsapp": "Escríbeme por WhatsApp",
    "contact.btn": "Enviar un email",
    "footer.copy": "&copy; <span id=\"year\">2026</span> Miguel García Hermida"
  }
};

class Portfolio {
  constructor() {
    this.themeToggleBtn = document.getElementById('themeToggle');
    this.langButtons = document.querySelectorAll('.lang-option');
    this.langScopedEls = document.querySelectorAll('[data-lang-only]');
    this.langNotEls = document.querySelectorAll('[data-lang-not]');
    this.yearSpan = document.getElementById('year');

    // Initialize standard functionalities
    this.init();
  }

  init() {
    this.setupThemeManager();
    this.setupLanguageManager();
    this.setupIntersectionObserver();
    this.setupHoverImages();
    this.setCopyrightYear();
  }

  /**
   * Evaluates system preferences and local storage to set initial theme,
   * then adds the event listener for toggling modes.
   */
  setupThemeManager() {
    const currentTheme = localStorage.getItem('theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

    if (currentTheme === 'dark' || (!currentTheme && prefersDark)) {
      document.documentElement.setAttribute('data-theme', 'dark');
      this.updateThemeIcon(true);
    } else {
      document.documentElement.setAttribute('data-theme', 'light');
      this.updateThemeIcon(false);
    }

    if (this.themeToggleBtn) {
      this.themeToggleBtn.addEventListener('click', () => this.toggleTheme());
    }
  }

  toggleTheme() {
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    const newTheme = isDark ? 'light' : 'dark';

    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    this.updateThemeIcon(!isDark);
  }

  updateThemeIcon(isNowDark) {
    if (!this.themeToggleBtn) return;
    this.themeToggleBtn.innerHTML = isNowDark
      ? '<i class="fas fa-sun" aria-hidden="true"></i>'
      : '<i class="fas fa-moon" aria-hidden="true"></i>';
    this.themeToggleBtn.setAttribute('aria-label', isNowDark ? 'Switch to light mode' : 'Switch to dark mode');
  }

  /**
   * Initializes Language system. Default is Spanish (sales-first).
   */
  setupLanguageManager() {
    const savedLang = localStorage.getItem('lang');
    const currentLang = translations[savedLang] ? savedLang : 'es';
    this.applyLanguage(currentLang);

    this.langButtons.forEach(btn => {
      btn.addEventListener('click', () => {
        this.applyLanguage(btn.getAttribute('data-lang'));
        this.setCopyrightYear(); // Fix year span inside i18n
      });
    });
  }

  applyLanguage(lang) {
    if (!translations[lang]) lang = 'es';
    document.documentElement.setAttribute('lang', lang);
    localStorage.setItem('lang', lang);

    // Update selector UI: highlight the active language
    this.langButtons.forEach(btn => {
      btn.classList.toggle('active', btn.getAttribute('data-lang') === lang);
    });

    // Apply translations
    const elements = document.querySelectorAll('[data-i18n]');
    elements.forEach(el => {
      const key = el.getAttribute('data-i18n');
      if (translations[lang] && translations[lang][key]) {
        el.innerHTML = translations[lang][key];
      }
    });

    // Show sales-only content (Servicios, FAQ, sales hero bits) only in Spanish.
    // Inline display:none beats class rules like .btn { display:inline-flex }.
    this.langScopedEls.forEach(el => {
      el.style.display = (el.getAttribute('data-lang-only') === lang) ? '' : 'none';
    });
    // Contenido que se oculta solo en un idioma (p. ej. botón CV en EN/FR).
    this.langNotEls.forEach(el => {
      el.style.display = (el.getAttribute('data-lang-not') === lang) ? 'none' : '';
    });
  }


  /**
   * Sets up the interactive hover image effect on the project list titles
   */
  setupHoverImages() {
    const container = document.getElementById('hover-image-container');
    const hoverItems = document.querySelectorAll('.cursor-hover-item');
    const projectsSection = document.getElementById('projects');

    if (!container || hoverItems.length === 0 || !projectsSection) return;

    // La imagen se crea al primer hover: no hay <img> vacío en el HTML.
    let hoverImage = null;
    let isHovering = false;

    const moveImage = (e) => {
      if (!isHovering) return;
      const sectionRect = projectsSection.getBoundingClientRect();
      const x = e.clientX - sectionRect.left;
      const y = e.clientY - sectionRect.top;
      container.style.left = `${x}px`;
      container.style.top = `${y}px`;
    };

    hoverItems.forEach(item => {
      item.addEventListener('mouseenter', (e) => {
        const imageUrl = item.getAttribute('data-image');
        if (imageUrl) {
          if (!hoverImage) {
            hoverImage = document.createElement('img');
            hoverImage.alt = '';
            container.appendChild(hoverImage);
          }
          hoverImage.src = imageUrl;
          isHovering = true;
          container.classList.add('show');
          moveImage(e);
        }
      });

      item.addEventListener('mousemove', moveImage);

      item.addEventListener('mouseleave', () => {
        isHovering = false;
        container.classList.remove('show');
      });
    });
  }

  /**
   * Adds efficient scroll animations matching the clean aesthetic
   */
  setupIntersectionObserver() {
    const options = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          obs.unobserve(entry.target);
        }
      });
    }, options);

    const animatedElements = document.querySelectorAll('.fade-in, .slide-up');
    animatedElements.forEach(el => observer.observe(el));
  }

  setCopyrightYear() {
    // The span is dynamically recreated if translation occurs, re-fetch it
    const yearSpan = document.getElementById('year');
    if (yearSpan) {
      yearSpan.textContent = new Date().getFullYear().toString();
    }
  }
}

// Bootstrap application once DOM is entirely loaded
document.addEventListener('DOMContentLoaded', () => {
  new Portfolio();
});

/**
 * Sección "No todo se arregla con IA": escena animada de una factura que
 * llega por email y acaba en la hoja de cálculo (correo, carpeta, lectura
 * con IA, comprobación, hoja y aviso). El texto de cada paso sale de la
 * lista #autoSteps del HTML. Sin JS o con prefers-reduced-motion no se
 * activa .is-live y se ve esa lista estática en su lugar.
 */
function initAutoFlow() {
  const list = document.getElementById('autoSteps');
  const replayBtn = document.getElementById('autoReplay');
  if (!list) return;
  const flow = list.closest('.auto-flow');
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    if (replayBtn) replayBtn.hidden = true;
    return;
  }

  const steps = Array.from(list.querySelectorAll('.auto-step')).map((li) => ({
    text: li.querySelector('.auto-step-text').textContent,
    tag: li.querySelector('.auto-tag').textContent,
    ai: li.classList.contains('is-ai')
  }));
  const titles = ['Correo', 'Drive', 'Lectura con IA', 'Lectura con IA', 'Hoja de cálculo', 'Hoja de cálculo'];
  const durations = [2300, 2100, 3300, 2300, 2300, 3200];
  const scenes = Array.from(flow.querySelectorAll('.af-scene'));
  const segs = Array.from(flow.querySelectorAll('#afProgress i'));
  const caption = flow.querySelector('.af-caption');
  const els = {
    title: document.getElementById('afTitle'),
    num: document.getElementById('afNum'),
    text: document.getElementById('afText'),
    tag: document.getElementById('afTag')
  };

  flow.classList.add('is-live');

  function setStep(n, restart) {
    const step = steps[n - 1];
    flow.dataset.step = String(n);
    scenes.forEach((sc) => {
      const on = sc.dataset.scene.split(' ').includes(String(n));
      if (on && restart && sc.classList.contains('is-active')) {
        // Reinicia las animaciones CSS de la escena (al repetir).
        sc.classList.remove('is-active');
        void sc.offsetWidth;
      }
      sc.classList.toggle('is-active', on);
    });
    segs.forEach((seg, i) => {
      seg.classList.toggle('is-done', i < n - 1);
      seg.classList.toggle('is-current', i === n - 1);
    });
    els.title.textContent = titles[n - 1];
    els.num.textContent = String(n);
    els.text.textContent = step.text;
    els.tag.textContent = step.tag;
    els.tag.classList.toggle('is-ai', step.ai);
    caption.classList.remove('is-swap');
    void caption.offsetWidth;
    caption.classList.add('is-swap');
  }

  let runId = 0;
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));

  async function play() {
    const id = ++runId;
    for (let n = 1; n <= steps.length; n++) {
      if (id !== runId) return;
      setStep(n, n === 1);
      await wait(durations[n - 1]);
    }
  }

  setStep(1, false);
  if (replayBtn) replayBtn.addEventListener('click', play);

  const observer = new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting) {
      observer.disconnect();
      play();
    }
  }, { threshold: 0.4 });
  observer.observe(flow);
}

document.addEventListener('DOMContentLoaded', initAutoFlow);


/**
 * Hero: rejilla de puntos irregular que reacciona al puntero.
 * Los puntos cercanos se apartan, crecen y se unen con líneas finas
 * (red de nodos). Sin puntero (táctil / quieto) una onda lenta recorre
 * el campo. Con prefers-reduced-motion se pinta estático.
 */
function initHero() {
  const hero = document.getElementById('hero');
  const canvas = document.getElementById('heroDots');
  if (!hero || !canvas) return;

  const ctx = canvas.getContext('2d');
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const GAP = 34, RADIUS = 170, LINK = GAP * 1.55;
  let w = 0, h = 0, dpr = 1, cols = 0, rows = 0, visible = true;
  let dotRgb = '37,99,235', hiRgb = '14,52,160';
  let jit = new Float32Array(0);
  const ptr = { x: -9999, y: -9999, active: false };
  let px = new Float32Array(0), py = new Float32Array(0), pk = new Float32Array(0);

  const readTheme = () => {
    const cs = getComputedStyle(document.documentElement);
    dotRgb = cs.getPropertyValue('--dot-rgb').trim() || dotRgb;
    hiRgb = cs.getPropertyValue('--dot-hi-rgb').trim() || hiRgb;
  };

  const resize = () => {
    const r = hero.getBoundingClientRect();
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = r.width; h = r.height;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    cols = Math.ceil(w / GAP) + 2; rows = Math.ceil(h / GAP) + 2;
    const n = cols * rows;
    jit = new Float32Array(n * 2);
    for (let i = 0; i < jit.length; i++) jit[i] = (Math.random() - 0.5) * GAP * 0.6;
    px = new Float32Array(n); py = new Float32Array(n); pk = new Float32Array(n);
  };

  hero.addEventListener('pointermove', (e) => {
    const r = hero.getBoundingClientRect();
    ptr.x = e.clientX - r.left; ptr.y = e.clientY - r.top; ptr.active = true;
  });
  hero.addEventListener('pointerleave', () => { ptr.active = false; ptr.x = ptr.y = -9999; });

  const draw = (time) => {
    ctx.clearRect(0, 0, w, h);
    const idle = !ptr.active;
    const fx = idle ? (Math.sin(time * 0.3) * 0.5 + 0.5) * w : ptr.x;
    const fy = idle ? h * (0.4 + Math.sin(time * 0.21) * 0.2) : ptr.y;
    const amp = idle ? 0.75 : 1;
    for (let i = 0; i < cols; i++) {
      for (let j = 0; j < rows; j++) {
        const n = i * rows + j;
        const bx = i * GAP - GAP / 2 + jit[n * 2], by = j * GAP - GAP / 2 + jit[n * 2 + 1];
        const dx = bx - fx, dy = by - fy, d = Math.hypot(dx, dy);
        let k = d < RADIUS ? 1 - d / RADIUS : 0;
        k = k * k * amp;
        const a = Math.atan2(dy, dx);
        px[n] = bx + Math.cos(a) * k * 18;
        py[n] = by + Math.sin(a) * k * 18;
        pk[n] = k;
      }
    }
    // Líneas entre vecinos activos.
    ctx.lineWidth = 0.9;
    for (let i = 0; i < cols - 1; i++) {
      for (let j = 0; j < rows - 1; j++) {
        const n = i * rows + j;
        if (pk[n] < 0.04) continue;
        const nb = [n + rows, n + 1, n + rows + 1];
        for (const m of nb) {
          const q = (pk[n] + pk[m]) * 0.5;
          if (q < 0.04) continue;
          if (Math.hypot(px[n] - px[m], py[n] - py[m]) > LINK) continue;
          ctx.strokeStyle = 'rgba(' + hiRgb + ',' + Math.min(0.7, q * 1.1).toFixed(3) + ')';
          ctx.beginPath(); ctx.moveTo(px[n], py[n]); ctx.lineTo(px[m], py[m]); ctx.stroke();
        }
      }
    }
    for (let n = 0; n < px.length; n++) {
      const k = pk[n];
      ctx.fillStyle = k > 0.1
        ? 'rgba(' + hiRgb + ',' + (0.4 + k * 0.6).toFixed(3) + ')'
        : 'rgba(' + dotRgb + ',0.34)';
      ctx.beginPath(); ctx.arc(px[n], py[n], 1.1 + k * 2.6, 0, 6.2832); ctx.fill();
    }
  };

  const frame = (t) => {
    if (visible) draw(t / 1000);
    requestAnimationFrame(frame);
  };

  readTheme(); resize();
  new MutationObserver(readTheme).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
  let rt;
  window.addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(resize, 200); });
  new IntersectionObserver((en) => { visible = en[0].isIntersecting; }).observe(hero);
  if (reduce) { ptr.active = false; draw(0); return; }
  requestAnimationFrame(frame);
}
document.addEventListener('DOMContentLoaded', initHero);


/* Globo "¿Cuánto tiempo ahorra la IA?" en la sección de Formación */
function initTrainingFact() {
  const btn = document.getElementById('trainingFactBtn');
  const bubble = document.getElementById('trainingFact');
  if (!btn || !bubble) return;
  const SEEN_KEY = 'trainingFactSeen';
  try { if (localStorage.getItem(SEEN_KEY)) btn.classList.add('is-seen'); } catch (e) { /* sin storage: sigue parpadeando */ }
  const setOpen = (open) => {
    btn.setAttribute('aria-expanded', String(open));
    bubble.hidden = !open;
    if (open) {
      btn.classList.add('is-seen');
      try { localStorage.setItem(SEEN_KEY, '1'); } catch (e) { /* ignorar */ }
    }
  };
  btn.addEventListener('click', (e) => {
    e.stopPropagation();
    setOpen(bubble.hidden);
  });
  bubble.querySelector('.fact-close').addEventListener('click', () => { setOpen(false); btn.focus(); });
  document.addEventListener('click', (e) => {
    if (!bubble.hidden && !bubble.contains(e.target)) setOpen(false);
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !bubble.hidden) { setOpen(false); btn.focus(); }
  });
}
document.addEventListener('DOMContentLoaded', initTrainingFact);
