/**
 * scripts.js
 *
 * Clean Code Implementation for Miguel Garcia Hermida Portfolio
 * Features: OOP architecture, Theme Management, Intersection Observer, i18n, Interactive Hover Effects
 *
 * Language model (ES / EN, same content in both):
 *  - Spanish is written directly in index.html and is the default. Every
 *    translatable element carries data-i18n="key" (innerHTML) and, for
 *    attributes, data-i18n-attr="href:key;alt:key". The English text lives in
 *    translations.en. If a key is missing in translations.es, the original
 *    Spanish from the HTML is restored, so Spanish is written only once.
 *  - La landing tiene una URL por idioma: / (es, index.html) y /en (en.html).
 *    en.html se GENERA con `python3 tools/build_i18n.py` a partir de index.html
 *    y translations.en: después de cambiar cualquier texto, vuelve a ejecutarlo.
 *    En esas páginas el idioma lo decide la URL (<html data-lang-page>) y el
 *    selector ES/EN son enlaces normales, así Google indexa cada idioma aparte.
 *  - cv.html sigue cambiando de idioma en la propia página (por defecto, español).
 *  - Each language change fires a "langchange" event on document.
 */

// Translations Dictionary
const translations = {
  en: {
    "nav.about": "About",
    "nav.work": "Work",
    "nav.cv": "CV",
    "nav.contact": "Contact",
    "hero.role": "AI training and&nbsp;automation for small businesses",
    "hero.cv": "View CV",
    "hero.chip1": "AI training",
    "hero.chip2": "Automations",
    "hero.chip3": "Custom software",
    "hero.subtitle": "Backend Developer — Python · LLMs in production · Cloud.",
    "hero.desc": "I help companies and consultancies get real value from AI: <strong>I train their teams</strong> and build <strong>automations and custom software</strong>. I'm a software developer and spent six years leading teams before that, so I speak the language of business, not just code.",
    "hero.whatsapp": "Message me on WhatsApp",
    "about.title": "About me<span class=\"dot\">.</span>",
    "cv.subtitle": "Miguel Garcia Hermida · Software Developer",
    "cv.desc": "Career, technical profile and downloadable CV in Spanish, English and French.",
    "cv.profile.title": "Technical profile<span class=\"dot\">.</span>",
    "about.p1": "I'm a software developer and, before tech, I spent six years in retail, led teams and ran my own business. That mix (knowing how to actually build things and how a business works from the inside) is why what I deliver gets used and produces results instead of gathering dust. I've taken <strong>AI to production</strong> in the financial sector, so I'm comfortable with sensitive data and processes that can't afford mistakes.",
    "about.p2": "My technical core is <strong>Python (FastAPI/Django)</strong>, with <strong>Node.js</strong> and <strong>TypeScript</strong> on the JavaScript side. REST APIs, <strong>PostgreSQL / SQLAlchemy</strong>, and <strong>Docker</strong>. I integrate <strong>LLMs into production flows</strong> — not demos — with authentication, automated testing (pytest) and solid engineering practices. I'm currently expanding this profile toward Cloud/DevOps with the <strong>AWS SAA</strong> certification, <strong>Terraform</strong> and <strong>Kubernetes</strong>.",
    "about.p3": "<strong>Communication:</strong> I come from Modern Languages Philology and years of leading teams. I know how to explain technical things in business language, which is why my training sessions are understood and put into practice. I deliver training in <strong>English or Spanish</strong>.",
    "about.stack.languages": "Languages",
    "about.stack.core": "Backend & Data",
    "about.stack.ai": "AI in Production & CI/CD",
    "about.stack.learning": "Expanding · In Progress",
    "nav.training": "Training",
    "training.title": "AI training for your team<span class=\"dot\">.</span>",
    "training.lead": "Hands-on training for non-technical teams (admin and office staff, clinic staff, lab technicians...) so they use AI in their real work, safely and productively, with tools such as ChatGPT, Claude or Microsoft 365 Copilot.",
    "training.langs": "Delivered in English or Spanish.",
    "training.law.title": "Helps you comply with the EU AI Act",
    "training.law.text": "Since February 2025, the EU AI Act requires companies that use AI tools to make sure their team knows how to use them responsibly. Alongside the course, you get an <strong>AI use policy</strong> for your company and an <strong>attendance record</strong>, so you can show you've done it.",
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
    "training.proof": "Already delivered to an analytical laboratory, healthcare and veterinary clinics, a law firm, a clothing brand, a hotel and other businesses. IT consultancies trust me to train their clients.",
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
    "contact.title": "Shall we talk?<span class=\"dot\">.</span>",
    "contact.desc": "Tell me which process is costing you time, what you'd like to automate or what training your team needs. If you're a consultancy looking for someone to train your clients or build AI solutions, let's talk too. A short call and we'll see if it makes sense, no strings attached.",
    "contact.whatsapp": "Message me on WhatsApp",
    "contact.btn": "Email me",
    "meta.title": "Miguel García Hermida · AI training and automation for small businesses",
    "meta.desc": "AI training for your team, automations and custom software for small businesses and consultancies. AI where it adds value: you pay for the result, not the hype.",
    "nav.auto": "Automation",
    "nav.services": "Services",
    "hero.wa.href": "https://wa.me/34626356949?text=Hi%20Miguel%2C%20I%27ve%20seen%20your%20website%20and%20I%27d%20like%20to%20talk%20about%20a%20project%20or%20AI%20training%20for%20my%20team.",
    "hero.more": "Training and services",
    "hero.photo.alt": "Portrait of Miguel García Hermida",
    "trust.title": "Who I've worked with<span class=\"dot\">.</span>",
    "trust.t1": "IT consultancies trust me to deliver AI training to their clients.",
    "trust.t2": "AI training for an analytical laboratory, healthcare and veterinary clinics, a law firm, a clothing brand and a hotel, among other businesses.",
    "trust.t3": "Customer service automation over WhatsApp for clinics, so no patient goes unanswered, even out of hours.",
    "trust.t4": "Website design and development for businesses, such as <a href=\"https://clinicacarmelo.es\" target=\"_blank\" rel=\"noopener noreferrer\">Clínica Carmelo</a>.",
    "training.wa.href": "https://wa.me/34626356949?text=Hi%20Miguel%2C%20I%27m%20interested%20in%20AI%20training%20for%20my%20team.%20Could%20you%20put%20together%20a%20programme%20for%20us%3F",
    "common.close": "Close",
    "auto.eyebrow": "Solutions for your business",
    "auto.title": "Not everything needs AI<span class=\"dot\">.</span>",
    "auto.text": "Many repetitive tasks can be solved with a simple script or an automated workflow: cheaper, faster and with no surprises. I use AI where it really adds value, like reading documents, sorting emails or replying with context.",
    "auto.punch": "You pay for the result, not for the latest tech trend.",
    "auto.p1": "Before building anything, I tell you what makes sense and what doesn't",
    "auto.p2": "I connect the tools you already use: email, spreadsheets, CRM or calendar",
    "auto.p3": "If nothing needs to be built, I'll tell you that too",
    "auto.wa.href": "https://wa.me/34626356949?text=Hi%20Miguel%2C%20we%20have%20a%20process%20that%20eats%20up%20our%20time%20and%20I%27d%20like%20to%20see%20if%20it%20can%20be%20automated.",
    "auto.cta": "Tell me about your process",
    "auto.flow.title": "Example: invoices arriving by email",
    "auto.flow.sub": "Six steps, only one uses AI",
    "auto.mail.s1": "December invoice F-2026-118",
    "auto.mail.s2": "Quarterly summary",
    "auto.mail.s3": "Thursday's meeting",
    "auto.folder": "Invoices",
    "auto.saved": "Saved",
    "auto.f.supplier": "Supplier",
    "auto.f.date": "Date",
    "auto.f.net": "Net",
    "auto.f.vat": "VAT 21%",
    "auto.check": "412,00 + 86,52 = 498,52. It adds up.",
    "auto.toast": "If an invoice doesn't add up, I'll flag it for you to check.",
    "auto.s1": "An email arrives with a PDF invoice",
    "auto.s2": "The PDF is saved in the supplier's folder",
    "auto.s3": "Supplier, date and amounts are read from the PDF",
    "auto.s4": "The amounts are checked to make sure they add up",
    "auto.s5": "A row is added to your spreadsheet",
    "auto.s6": "If something doesn't add up, you get an alert to review it",
    "auto.tag.auto": "Automated",
    "auto.tag.ai": "AI",
    "auto.result": "Invoices in your spreadsheet without typing a thing",
    "auto.replay": "Watch again",
    "auto.note": "Example with fictitious data, based on an invoice-reading agent I've built.",
    "auto.lab.text": "What about your business? Describe a task and see in two minutes how many hours a month you could win back (tool in Spanish).",
    "auto.lab.cta": "Analyse my process for free",
    "svc.eyebrow": "Services",
    "svc.title": "What I can do for your business.",
    "svc.cred": "I work directly with companies and also as support for <strong>consultancies</strong>: AI training for their clients, automations and custom development. I'm a software developer and led teams before that, so I understand business, not just code.",
    "svc.s1.title": "AI training for teams",
    "svc.s1.line": "Your team using AI in their daily work.",
    "svc.s1.body": "Hands-on live sessions for non-technical teams, with tools like ChatGPT, Claude or Copilot, real cases from your company and no jargon. <a href=\"#formacion\">See format and syllabus</a>.",
    "svc.s2.title": "Custom automations",
    "svc.s2.line": "I connect your tools and remove manual work.",
    "svc.s2.body": "I connect your email, calendar, CRM, spreadsheet or WhatsApp and remove the repetitive work that eats up hours every week. With a script or an automated workflow when that is enough, and AI only where it adds value. <a href=\"#automatizacion\">See an example</a>.",
    "svc.s3.title": "AI assessment and solution",
    "svc.s3.line": "Tell me what's not working and I'll tell you how to fix it.",
    "svc.s3.body": "Tell me which task takes up your time or which process isn't working. I analyse it and propose a concrete solution: an automation, an AI integration or an existing tool, if that's the better option. If nothing needs to be built, I'll tell you.",
    "svc.s4.title": "AI document reading",
    "svc.s4.line": "Invoices and delivery notes in PDF, turned into data.",
    "svc.s4.body": "Structured, validated data, ready for your spreadsheet. No more typing by hand.",
    "svc.s5.title": "Custom software",
    "svc.s5.line": "Backend, API or a full application, built for you.",
    "svc.s5.body": "Need something no off-the-shelf tool gives you? I'm a software developer: I build it from scratch and hand it over up and running.",
    "svc.s6.title": "Websites and apps for businesses",
    "svc.s6.line": "Websites that bring in leads, and internal tools.",
    "svc.s6.body": "Corporate websites, landing pages designed to generate leads and custom internal tools for your team. Real case: <a href=\"https://clinicacarmelo.es\" target=\"_blank\" rel=\"noopener noreferrer\">Clínica Carmelo</a>, the website of a veterinary clinic in Ribadumia (Pontevedra, Spain), built with WordPress and Elementor.",
    "svc.inc.title": "What working with me includes",
    "svc.inc1": "<strong>Actually working:</strong> up and running with your data, not a proof of concept.",
    "svc.inc2": "<strong>Monitored:</strong> if something breaks, I find out and fix it.",
    "svc.inc3": "<strong>Sensitive data handled with care:</strong> no private information exposed, and GDPR-compliant.",
    "svc.inc4": "<strong>Everything explained:</strong> I leave documentation and training so your team can use and maintain it.",
    "svc.inc5": "<strong>Optional monthly maintenance:</strong> reviews, tweaks and ongoing support.",
    "svc.inc6": "<strong>The right tool:</strong> AI where it adds value, simple automation where that is enough.",
    "svc.wa.href": "https://wa.me/34626356949?text=Hi%20Miguel%2C%20I%27ve%20seen%20your%20services%20and%20I%27d%20like%20to%20talk%20about%20a%20project%20or%20AI%20training.",
    "svc.note": "Tell me which process is costing you time or what training your team needs. We'll have a short call and see if it makes sense, no strings attached.",
    "proj.clients.title": "Client projects",
    "proj.clients.intro": "Work done for real companies: training delivered and projects in use.",
    "proj.c1.overline": "AI training · Analytical laboratory",
    "proj.c1.title": "Microsoft 365 Copilot course",
    "proj.c1.line": "Course for a laboratory team, through an IT consultancy.",
    "proj.c1.live": "Live training",
    "proj.c1.desc": "Five live sessions over Teams so a laboratory team could use Microsoft 365 Copilot in their daily work: safe use, email and documents, data and reports, meetings and real cases from the lab itself. Each session included a hands-on exercise, and at the end every participant received a PDF summary guide.",
    "proj.c1.stack": "Microsoft 365 Copilot · Teams · Commissioned by an IT consultancy",
    "proj.c3.overline": "AI training · Veterinary clinics and other businesses",
    "proj.c3.title": "Claude course",
    "proj.c3.line": "Hands-on Claude training for teams across different sectors.",
    "proj.c3.desc": "Live training so non-technical teams at veterinary clinics and other businesses can use Claude in their daily work: writing and reviewing texts, summarising documents, drafting replies to clients and handling information safely. The examples come from each business's day-to-day work.",
    "proj.c3.stack": "Claude · Live training · Tailored to each sector",
    "proj.c4.overline": "AI automation · Healthcare clinic",
    "proj.c4.title": "Patient support over WhatsApp",
    "proj.c4.line": "An assistant that answers patients on WhatsApp, even out of hours.",
    "proj.c4.ai": "AI agent",
    "proj.c4.desc": "Customer service automation over WhatsApp for a healthcare clinic: an AI assistant instantly answers patients' common questions, at any hour, and passes anything that needs a person to the clinic's team. No patient goes unanswered, and reception no longer has to keep an eye on the phone.",
    "proj.c4.stack": "WhatsApp Business · AI agent · In use",
    "proj.c2.overline": "Corporate website · Veterinary clinic",
    "proj.c2.line": "Website for a veterinary clinic in Ribadumia (Pontevedra, Spain).",
    "proj.c2.desc": "Corporate website for a veterinary clinic in Ribadumia (Pontevedra, Spain). Developed locally with Docker and published on the clinic's own hosting and domain.",
    "proj.c2.stack": "WordPress · Elementor · Docker (local environment)",
    "proj.c2.link": "Visit the Clínica Carmelo website",
    "proj.c2.linkshort": "Visit website",
    "faq.title": "Frequently asked questions<span class=\"dot\">.</span>",
    "faq.q1": "How much does it cost?",
    "faq.a1": "It depends on the scope. It's usually a one-off payment for the project and, if you like, a monthly maintenance fee. We'll talk it through in a short call and I'll give you a clear figure, with no surprises.",
    "faq.q2": "How long does it take?",
    "faq.a2": "A simple automation can be up and running in 1-2 weeks, and training is organised as soon as we agree on dates and syllabus. Bigger projects take a little longer. I'll give you a specific timeline before we start.",
    "faq.q3": "Is it safe for my data and my patients' or clients' data?",
    "faq.a3": "Yes. I work in line with the GDPR, without exposing sensitive information. I've developed software at a financial-sector company, an environment where data is taken very seriously.",
    "faq.q4": "I know nothing about technology. Is that a problem?",
    "faq.a4": "Not at all. I take care of everything and hand it over working and documented. You just need to tell me how your business works.",
    "faq.q5": "Does it work with the tools I already use?",
    "faq.a5": "Yes. I integrate with what you already have: your email, calendar, CRM, spreadsheet or Microsoft 365. No need to switch systems.",
    "faq.q6": "Do you have clients or references?",
    "faq.a6": "Yes. IT consultancies trust me to train their clients; for example, I delivered a Microsoft 365 Copilot course for an analytical laboratory. I've also given AI training to healthcare and veterinary clinics, a law firm, a clothing brand and a hotel, among other businesses, built the Clínica Carmelo website and automated customer service for a clinic. You can also see my own projects above.",
    "faq.q7": "What happens after delivery?",
    "faq.a7": "It's left working and documented, and your team can maintain it. If you prefer, I can stay on for a monthly fee covering improvements and support.",
    "faq.q8": "Do you work with consultancies?",
    "faq.a8": "Yes. I can deliver AI training to your clients, build automations or custom software for a specific project, or be your technical backup when a client asks for something involving AI. We'll talk about how to fit it into the way you work.",
    "faq.q9": "Do you solve everything with AI?",
    "faq.a9": "No. If a task can be solved with a script or an automated workflow, that's cheaper and more reliable, and that's what I'll suggest. I use AI where it really adds value. And as a software developer, I can also build backends, APIs and full applications.",
    "about.photo.alt": "Miguel García Hermida on a mountain summit with his dog",
    "meta.url": "https://hermidadev.com/en",
    "meta.locale": "en_GB",
    "meta.locale.alt": "es_ES",
    "meta.og.title": "AI training and automation for small businesses · Miguel García Hermida",
    "meta.og.desc": "AI training for your team, automations and custom software for small businesses and consultancies. AI only where it really adds value.",
    "meta.og.alt": "Miguel García Hermida: AI training for your team, automations and custom software for small businesses and consultancies",
    "footer.legal": "Legal notice and privacy",
    "footer.legal.href": "/legal-en",
    "footer.copy": "&copy; <span id=\"year\">2026</span> Miguel García Hermida"
  },
  es: {
    "nav.about": "Perfil",
    "nav.work": "Proyectos",
    "nav.cv": "CV",
    "nav.contact": "Contacto",
    "hero.role": "Formación en IA y&nbsp;automatización para pymes",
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
    "training.title": "Formación en IA para tu equipo<span class=\"dot\">.</span>",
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
    "training.proof": "Formación ya impartida a un laboratorio de análisis, clínicas sanitarias y veterinarias, un despacho de abogados, una marca de ropa, un hotel y otros negocios. Consultoras IT confían en mí para formar a sus clientes.",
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
    // En la landing el idioma lo fija la URL; en cv.html, lo último elegido.
    const pageLang = document.documentElement.getAttribute('data-lang-page');
    const savedLang = localStorage.getItem('lang');
    const currentLang = pageLang || (translations[savedLang] ? savedLang : 'es');
    this.i18nDefaults = new Map();   // elemento -> innerHTML original
    this.i18nAttrDefaults = new Map(); // elemento -> { atributo: valor original }
    this.applyLanguage(currentLang);

    this.langButtons.forEach(btn => {
      btn.addEventListener('click', () => {
        const lang = btn.getAttribute('data-lang');
        // Enlace (landing): se navega a la otra URL; se recuerda para el CV.
        if (btn.tagName === 'A') { localStorage.setItem('lang', lang); return; }
        this.applyLanguage(lang);
        this.setCopyrightYear(); // Fix year span inside i18n
      });
    });
  }

  applyLanguage(lang) {
    if (!translations[lang]) lang = 'es';
    document.documentElement.setAttribute('lang', lang);
    try { localStorage.setItem('lang', lang); } catch (e) { /* modo privado */ }

    // Update selector UI: highlight the active language
    this.langButtons.forEach(btn => {
      btn.classList.toggle('active', btn.getAttribute('data-lang') === lang);
    });

    // Textos. Si falta la clave en español, vuelve el texto original del HTML.
    const dict = translations[lang];
    document.querySelectorAll('[data-i18n]').forEach(el => {
      if (!this.i18nDefaults.has(el)) this.i18nDefaults.set(el, el.innerHTML);
      const key = el.getAttribute('data-i18n');
      const val = dict[key] !== undefined ? dict[key] : (lang === 'es' ? this.i18nDefaults.get(el) : undefined);
      if (val !== undefined && el.innerHTML !== val) el.innerHTML = val;
    });

    // Atributos (href de WhatsApp con el mensaje en cada idioma, alt, aria-label...).
    document.querySelectorAll('[data-i18n-attr]').forEach(el => {
      if (!this.i18nAttrDefaults.has(el)) this.i18nAttrDefaults.set(el, {});
      const orig = this.i18nAttrDefaults.get(el);
      el.getAttribute('data-i18n-attr').split(';').forEach(pair => {
        const cut = pair.indexOf(':');
        if (cut < 0) return;
        const attr = pair.slice(0, cut).trim();
        const key = pair.slice(cut + 1).trim();
        if (!(attr in orig)) orig[attr] = el.getAttribute(attr);
        const val = dict[key] !== undefined ? dict[key] : (lang === 'es' ? orig[attr] : undefined);
        if (val !== undefined && val !== null) el.setAttribute(attr, val);
      });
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

    document.dispatchEvent(new CustomEvent('langchange', { detail: { lang } }));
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

  // Se leen en cada paso: así siguen el idioma activo si se cambia a mitad.
  const steps = Array.from(list.querySelectorAll('.auto-step')).map((li) => ({
    get text() { return li.querySelector('.auto-step-text').textContent; },
    get tag() { return li.querySelector('.auto-tag').textContent; },
    ai: li.classList.contains('is-ai')
  }));
  const titlesByLang = {
    es: ['Correo', 'Drive', 'Lectura con IA', 'Lectura con IA', 'Hoja de cálculo', 'Hoja de cálculo'],
    en: ['Email', 'Drive', 'AI reading', 'AI reading', 'Spreadsheet', 'Spreadsheet']
  };
  const titleFor = (n) => (titlesByLang[document.documentElement.lang] || titlesByLang.es)[n - 1];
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

  let current = 1;
  function setStep(n, restart) {
    current = n;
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
    els.title.textContent = titleFor(n);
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
  // Al cambiar de idioma, el paso visible se reescribe sin reiniciar la animación.
  document.addEventListener('langchange', () => {
    const step = steps[current - 1];
    els.title.textContent = titleFor(current);
    els.text.textContent = step.text;
    els.tag.textContent = step.tag;
  });

  // Se reproduce cada vez que la demo entra en pantalla (tras haber salido),
  // así siempre empieza cuando el visitante llega a ella.
  let visible = false;
  const observer = new IntersectionObserver((entries) => {
    const e = entries[0];
    if (e.isIntersecting && e.intersectionRatio >= 0.4) {
      if (!visible) { visible = true; play(); }
    } else if (!e.isIntersecting) {
      visible = false;
    }
  }, { threshold: [0, 0.4] });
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


/* Carrusel de logos en "Han confiado en mí" (#confianza).
 * 1) Iguala el peso visual: alto = BASE / raíz(ancho/alto), así un logo muy
 *    apaisado no parece enorme ni uno casi cuadrado diminuto.
 * 2) Repite los logos hasta llenar el ancho y duplica ese bloque: la
 *    animación CSS mueve la cinta un 50 % y empalma sin salto.
 * Con prefers-reduced-motion se quedan quietos y centrados. */
function initLogoMarquee() {
  const marquee = document.querySelector('.logo-marquee');
  const track = marquee && marquee.querySelector('.logo-track');
  if (!track) return;
  const BASE = 80; // px; súbelo o bájalo para cambiar el tamaño de todos
  const originals = [...track.children];
  originals.forEach((li) => {
    const img = li.querySelector('img');
    const w = Number(img.getAttribute('width'));
    const h = Number(img.getAttribute('height'));
    if (!w || !h) return;
    const height = Math.round(Math.min(56, Math.max(28, BASE / Math.sqrt(w / h))));
    img.style.height = height + 'px';
    img.style.width = Math.round(height * w / h) + 'px';
  });
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    marquee.classList.add('is-static');
    return;
  }
  const clone = (li) => {
    const c = li.cloneNode(true);
    c.setAttribute('aria-hidden', 'true');
    c.querySelector('img').alt = '';
    return c;
  };
  // Bloque que cubra al menos el ancho del contenedor
  const minWidth = marquee.clientWidth;
  let guard = 0;
  while (track.scrollWidth < minWidth && guard++ < 10) {
    originals.forEach((li) => track.appendChild(clone(li)));
  }
  const blockWidth = track.scrollWidth;
  [...track.children].forEach((li) => track.appendChild(clone(li)));
  track.style.setProperty('--marquee-duration', Math.round(blockWidth / 40) + 's');
  marquee.classList.add('is-running');
}
document.addEventListener('DOMContentLoaded', initLogoMarquee);

/* ---------- MGH Signature: destino del splash ----------
   El logo animado (div.intro-splash, estilos al final de style.css) termina
   acoplándose al logo de la cabecera. Aquí se calcula ese destino
   (--mx/--my desplazamiento, --ms escala) y se recalcula al cargar la fuente
   y al cambiar el tamaño de la ventana. Solo con html.intro-play.
   El centro se mide con clientWidth/clientHeight (sin barra de scroll), que
   es lo que ocupa el splash fijo; con innerWidth el logo llegaba desplazado
   media barra (~7 px) en navegadores con barras de scroll clásicas. */
(()=>{if(!document.documentElement.classList.contains("intro-play"))return;
function mghTarget(){
 const mark=document.querySelector('.navbar .logo'), art=document.querySelector('.mgh-art');
 if(!mark||!art)return;
 const b=mark.getBoundingClientRect(), vp=document.documentElement;
 art.style.setProperty('--mx',b.left+b.width/2-vp.clientWidth/2+'px');
 art.style.setProperty('--my',b.top+b.height/2-vp.clientHeight/2+'px');
 art.style.setProperty('--ms',b.width*364/(270*art.clientWidth||1));
}
mghTarget(); document.fonts.ready.then(mghTarget);window.addEventListener('resize',mghTarget);
})();
