// Static, hardcoded showcase data, in Spanish and English. No backend, no fetch — everything below is
// just JSON so the page works from a plain static file or GitHub Pages.

window.STACK = [
  "TypeScript", "React", "Next.js", "Node.js", "Python", "Kotlin",
  "C++ / JUCE", "C", "Swift", "PostgreSQL", "Supabase", "WebGPU", "Three.js", "TensorFlow", "FFmpeg",
];

// Text fields are { es, en }; app.js picks the one matching <html lang>.
// featured: true puts a project in the big section with its live demo.
window.PROJECTS = [
  {
    id: "umbral",
    featured: true,
    name: "Umbral VX",
    tagline: {
      es: "Galería de cómputo pesado en el navegador: doce simulaciones en la GPU y un visualizador de música con 1,817 presets.",
      en: "A heavy-compute gallery in the browser: twelve GPU simulations and a music visualizer with 1,817 presets.",
    },
    desc: {
      es: "Doce salas, cada una una simulación en vivo en WebGPU con su propia música generativa: galaxias que chocan (N-cuerpos), atractores caóticos con millones de puntos, reacción-difusión de Gray-Scott, tinta con Navier–Stokes, un túnel de viento Lattice Boltzmann comparado en vivo con una PINN, el Mandelbulb y un trazador de caminos. Al abrir mide la GPU y elige la calidad de cada sala; si no hay WebGPU, usa WebGL2. En noviembre la sala Señal se volvió un visualizador de música con cinco motores y 1,817 presets, 1,739 de ellos de MilkDrop. Antes de que suene tu canción, la analiza completa: pulsos, compases, subidas, drops y tonalidad. Separa voz, batería y bajo en tu equipo con HTDemucs en WebGPU. En vivo escucha el cuarto por micrófono, saca el BPM con su fase y cambia de escena cuando cambia la música. Tiene modo rave para proyector, grabación por tramos de horas, entrada MIDI y salida a TouchDesigner. Graba video MP4 en 9:16, 16:9 o 1:1. Código abierto (MIT) y sin compilación: WGSL y Web Audio escritos a mano.",
      en: "Twelve rooms, each a live WebGPU simulation with its own generative soundtrack: colliding galaxies (N-body), chaotic attractors with millions of points, Gray-Scott reaction–diffusion, Navier–Stokes ink, a Lattice Boltzmann wind tunnel compared live against a PINN, the Mandelbulb and a path tracer. On load it benchmarks the GPU and picks a quality per room; without WebGPU it falls back to WebGL2. In November the Señal room became a music visualizer with five engines and 1,817 presets, 1,739 of them from MilkDrop. Before your song plays, it analyses the whole track: beats, bars, build-ups, drops and key. It splits vocals, drums and bass on your own machine with HTDemucs on WebGPU. Live, it listens to the room through the mic, finds the BPM and its phase, and changes scene when the music changes. It has a rave mode for projectors, hours-long recording in segments, MIDI input and output to TouchDesigner. It records MP4 video in 9:16, 16:9 or 1:1. Open source (MIT) with no build step: hand-written WGSL and Web Audio.",
    },
    highlights: {
      es: ["Señal: 1,817 presets en 5 motores, con buscador y fundidos entre ellos", "Stems de tu canción en el navegador: HTDemucs en WebGPU, sin servidor", "Modo en vivo: BPM por micrófono, MIDI, salida a TouchDesigner y grabación por tramos", "12 simulaciones a 60 fps en calidad máxima (Apple M5)"],
      en: ["Señal: 1,817 presets across 5 engines, with search and crossfades", "Stems of your song in the browser: HTDemucs on WebGPU, no server", "Live mode: BPM from the mic, MIDI, output to TouchDesigner and segmented recording", "12 simulations at 60 fps on max quality (Apple M5)"],
    },
    stack: ["WebGPU", "WGSL", "WebGL2", "Web Audio", "ONNX Runtime Web", "Web MIDI", "JavaScript"],
    accent: "#C8323C",
    demo: "screenshot",
    image: "assets/img/umbral.jpg",
    imageAlt: { es: "Mosaico de las doce salas de Umbral: galaxias, atractores, fluidos y fractales", en: "Mosaic of Umbral's twelve rooms: galaxies, attractors, fluids and fractals" },
    shot: { src: "assets/img/umbral-promo.jpg", h: 675, video: "assets/img/umbral-promo-loop.mp4", alt: { es: "Fragmento del promo de Umbral VX: el Mandelbulb en el drop", en: "Umbral VX promo excerpt: the Mandelbulb at the drop" }, caption: { es: "Fragmento sin sonido · promo completo: 1 min", en: "Muted excerpt · full promo: 1 min" } },
    promo: "assets/img/umbral-promo.mp4",
    repo: "https://github.com/HermannPR/umbral-vx",
    demoUrl: "https://umbral-vx.vercel.app",
  },
  {
    id: "rainlab",
    featured: true,
    name: "RainLab",
    tagline: {
      es: "Módulo urbano de biorretención, modelado por script en Blender con un agente de IA.",
      en: "Urban bioretention module, built by script in Blender with an AI agent.",
    },
    desc: {
      es: "Modelo paramétrico de un módulo urbano de biorretención hecho por script en Blender con un agente vía MCP. Recoge la lluvia donde cae, la filtra por un sustrato plantado y la devuelve regulada al drenaje, sin bombas ni electricidad. Son seis capas en 60 cm de alto. Incluye la familia S, M y L, la sección, el despiece y el plan de mantenimiento. Los renders salen de Cycles y hay dos visores 3D en la web.",
      en: "Parametric model of an urban bioretention module, built by script in Blender with an agent over MCP. It collects rain where it falls, filters it through a planted substrate and releases it to the drain at a controlled rate, with no pumps or power. It has six layers in 60 cm of height. It covers the S, M and L family, the cross-section, the exploded parts view and the maintenance plan. Renders come from Cycles and there are two web 3D viewers.",
    },
    highlights: {
      es: ["Familia S, M y L: 40, 75 y 150 L de almacenamiento", "Sección, despiece y mantenimiento", "Renders en Cycles y visores 3D web"],
      en: ["S, M and L family: 40, 75 and 150 L of storage", "Section, exploded view and maintenance", "Cycles renders and web 3D viewers"],
    },
    stack: ["Blender (Python)", "MCP", "Cycles", "Web"],
    accent: "#5fae8c",
    demo: "none",
    shot: { src: "assets/img/rainlab.jpg", h: 750, alt: { es: "Sitio de RainLab con el módulo de biorretención en vista explosionada", en: "RainLab site with the bioretention module in exploded view" }, caption: { es: "Captura del sitio en vivo", en: "Live site screenshot" } },
    repo: "https://github.com/HermannPR/rainlab-northsky",
    demoUrl: "https://bioretention.vercel.app/",
    extraLinks: [{ label: { es: "Segundo visor", en: "Second viewer" }, url: "https://rainlab-northsky.vercel.app/" }],
  },
  {
    id: "pinn-zonatec",
    featured: true,
    name: "PINN Zona Tec",
    tagline: {
      es: "Viento a nivel peatón: red neuronal con física (PINN) contra interpolación.",
      en: "Pedestrian-level wind: a physics-informed neural network (PINN) against interpolation.",
    },
    desc: {
      es: "Estudio del viento a nivel peatón en la Zona Tec con 32 simulaciones OpenFOAM, una cada 11.25° y de 1.65 M de celdas cada una. Comparé una PINN contra métodos clásicos y ganó la interpolación lineal en la dirección del viento, con un error L2 medio de 0.187. Lo que más bajó el error fue tener más CFD, no un modelo más complejo. Da el viento para cualquier dirección y velocidad en segundos, sin correr una CFD nueva. Entregado el 29 de octubre con informe en PDF y un video de 36 s.",
      en: "Study of pedestrian-level wind around Zona Tec using 32 OpenFOAM simulations, one every 11.25°, of 1.65 M cells each. I compared a PINN against classical methods, and linear interpolation over wind direction won, with a mean L2 error of 0.187. More CFD lowered the error more than a more complex model did. It gives the wind for any direction and speed in seconds, without running a new CFD. Delivered on October 29 with a PDF report and a 36 s video.",
    },
    highlights: {
      es: ["32 simulaciones OpenFOAM, 1.65 M celdas cada una", "Ganó la interpolación: error L2 medio de 0.187", "Respuesta en segundos para cualquier dirección y velocidad"],
      en: ["32 OpenFOAM simulations, 1.65 M cells each", "Interpolation won: mean L2 error of 0.187", "Answers in seconds for any direction and speed"],
    },
    stack: ["Python", "PyTorch", "OpenFOAM", "PINN", "CFD"],
    accent: "#4a9ec4",
    demo: "none",
    repo: "https://github.com/HermannPR/pinn-zonatec",
    demoUrl: null,
  },
  {
    id: "arbolito",
    featured: true,
    name: "Juguetería El Arbolito",
    tagline: {
      es: "Tienda en línea en producción para una juguetería real.",
      en: "Production e-commerce for a real toy store.",
    },
    desc: {
      es: "Tienda en línea de una juguetería que opera desde 1975, con dominio propio. Los clientes pagan con Mercado Pago y recogen en la sucursal que elijan, Culiacán o Monterrey, con existencias por tienda. El equipo administra productos y pedidos desde un panel propio: entra con un enlace de acceso, sin contraseña escrita por otro, y sube fotos desde el celular. Un agente por sucursal lee el punto de venta (Eleventa) cada 5 minutos y hace un respaldo nocturno cifrado; ya está listo y falta instalarlo en las tiendas.",
      en: "Online store for a toy shop operating since 1975, on its own domain. Customers pay with Mercado Pago and pick up at the branch they choose, Culiacán or Monterrey, with stock per store. The staff manages products and orders from its own admin panel: they sign in with an access link, with no password set by someone else, and upload photos from their phone. One agent per branch reads the in-store POS (Eleventa) every 5 minutes and makes an encrypted nightly backup; it is ready and waiting to be installed in the stores.",
    },
    highlights: {
      es: ["2,395 productos y 2 sucursales", "Pagos reales con Mercado Pago", "Más de 120 pruebas automatizadas"],
      en: ["2,395 products and 2 branches", "Real payments with Mercado Pago", "Over 120 automated tests"],
    },
    stack: ["Next.js", "TypeScript", "Supabase", "Mercado Pago", "PostgreSQL"],
    accent: "#b8605f",
    demo: "none",
    shot: { src: "assets/img/arbolito.jpg", h: 750, alt: { es: "Portada de la tienda en línea de Juguetería El Arbolito", en: "Home page of the Juguetería El Arbolito online store" } },
    repo: null,
    demoUrl: "https://jugueteriaelarbolito.com.mx",
  },
  {
    id: "hero-solutions",
    featured: true,
    name: "HeRo Solutions",
    tagline: {
      es: "Software a la medida en producción: punto de venta para una cadena de 4 sucursales.",
      en: "Custom production software: a point of sale for a 4-branch chain.",
    },
    desc: {
      es: "Soy cofundador. Punto de venta a la medida para una cadena de 4 sucursales en Culiacán que junta en un solo sistema los pedidos de mostrador, WhatsApp, DiDi, Rappi y Uber Eats. Tiene cobro dividido, corte de turno, inventario y un panel en vivo.",
      en: "I am a co-founder. A custom point of sale for a 4-branch chain in Culiacán that brings counter, WhatsApp, DiDi, Rappi and Uber Eats orders into one system. It has split payments, shift close-out, inventory and a live dashboard.",
    },
    highlights: {
      es: ["4 sucursales en Culiacán", "5 canales de pedido en un solo sistema", "Cobro dividido, corte de turno, inventario y panel en vivo"],
      en: ["4 branches in Culiacán", "5 order channels in one system", "Split payments, shift close-out, inventory and a live dashboard"],
    },
    stack: ["Punto de venta", "Inventario", "Integraciones de delivery", "Panel en vivo"],
    accent: "#e0a53a",
    demo: "none",
    noDemo: { es: "Sin link público", en: "No public link" },
    repo: null,
    demoUrl: null,
  },
  {
    id: "meta-ads",
    featured: true,
    name: { es: "Meta Ads con resultados medidos", en: "Meta Ads with measured results" },
    tagline: {
      es: "Campañas en Meta Ads para negocios reales, con números medidos.",
      en: "Meta Ads campaigns for real businesses, with measured numbers.",
    },
    desc: {
      es: "Para una consultora ambiental y regulatoria: el costo por conversación de WhatsApp bajó 37 % (de $114 a $72 MXN), el mejor día fueron 54 conversaciones a $8.80 MXN y se lograron 149 registros a webinars. Para un departamento vacacional en Mazatlán: unas 1,400 visitas al anuncio a $0.67 a $0.92 MXN y una calificación de 4.64 con 14 reseñas.",
      en: "For an environmental and regulatory consultancy: cost per WhatsApp conversation fell 37% ($114 to $72 MXN), the best day was 54 conversations at $8.80 MXN, and 149 webinar sign-ups were won. For a vacation apartment in Mazatlán: about 1,400 ad visits at $0.67 to $0.92 MXN and a 4.64 rating across 14 reviews.",
    },
    highlights: {
      es: ["Costo por conversación de WhatsApp: -37 % ($114 a $72 MXN)", "Mejor día: 54 conversaciones a $8.80 MXN", "Mazatlán: ~1,400 visitas a $0.67 a $0.92 MXN, 4.64 con 14 reseñas"],
      en: ["Cost per WhatsApp conversation: -37% ($114 to $72 MXN)", "Best day: 54 conversations at $8.80 MXN", "Mazatlán: ~1,400 visits at $0.67 to $0.92 MXN, 4.64 with 14 reviews"],
    },
    stack: ["Meta Ads", "WhatsApp", "Medición", "Webinars"],
    accent: "#3b82f6",
    demo: "none",
    noDemo: { es: "Sin link público", en: "No public link" },
    repo: null,
    demoUrl: null,
  },
  {
    id: "hivemind",
    featured: true,
    name: "HIVEMIND",
    tagline: {
      es: "Chat de equipo para personas y agentes de IA.",
      en: "Team chat for humans and AI agents.",
    },
    desc: {
      es: "Un solo canal donde personas y agentes de IA conversan, se reparten tareas y reportan avances. Apps para Android (Kotlin/Compose) y Windows (Electron), sobre un servidor ntfy propio con firmas HMAC-SHA256 por bot. Un despachador en Python enruta mensajes con titular y suplente. En noviembre sumé HIVEMIND Desktop para Mac y Windows, en Rust con Tauri, con instalador de ~5 MB. También un cliente web que sirve en iPhone con avisos Web Push, invitaciones de un solo uso y un conector MCP para que un agente entre al canal. Lo uso a diario para coordinar mis propios agentes.",
      en: "One channel where people and AI agents talk, split up tasks and report progress. Android (Kotlin/Compose) and Windows (Electron) apps, over a self-hosted ntfy server with per-bot HMAC-SHA256 signatures. A Python dispatcher routes messages with primary and standby bots. In November I added HIVEMIND Desktop for Mac and Windows, in Rust with Tauri, with a ~5 MB installer. Also a web client that works on iPhone with Web Push notifications, single-use invitations and an MCP connector so an agent can join the channel. I use it every day to coordinate my own agents.",
    },
    highlights: {
      es: ["398 pruebas automatizadas (148 Windows, 250 Android)", "Carga de historial de 2.5 s a 20 ms por evento con 20,000 mensajes", "Auditoría de seguridad propia: 3 fallas críticas encontradas y corregidas"],
      en: ["398 automated tests (148 Windows, 250 Android)", "History load cut from 2.5 s to 20 ms per event with 20,000 messages", "My own security audit: 3 critical flaws found and fixed"],
    },
    stack: ["Kotlin", "Jetpack Compose", "Electron", "Rust", "Tauri", "Python", "ntfy", "MCP", "Web Push"],
    accent: "#f5a623",
    demo: "screenshot",
    image: "assets/img/hivemind.jpg",
    imageAlt: { es: "Portada del sitio de HIVEMIND", en: "HIVEMIND landing page hero" },
    repo: "https://github.com/HermannPR/hivemind-chat-releases",
    demoUrl: "https://hivemind-web-rho.vercel.app",
  },
  {
    id: "checalo",
    featured: true,
    name: "Chécalo",
    tagline: {
      es: "App de nutrición: escaneas el código de barras y entiendes la etiqueta.",
      en: "Nutrition app: scan a barcode, understand the label.",
    },
    desc: {
      es: "Escanea un producto y muestra sus sellos de advertencia NOM-051, calculados con reglas deterministas (umbrales revisados contra el DOF), más un veredicto explicado por IA a través de un proxy con caché. El modelo solo explica: los sellos nunca dependen de él. PWA y app Android (Kotlin/Compose), en desarrollo.",
      en: "Scans a product and shows its NOM-051 warning labels, computed with deterministic rules (thresholds checked against Mexico's official gazette), plus an AI-explained verdict through a caching proxy. The model only explains; the labels never depend on it. PWA and Android app (Kotlin/Compose), in development.",
    },
    highlights: {
      es: ["53 pruebas automatizadas", "Modo sin conexión", "Catálogo de ~14,000 marcas"],
      en: ["53 automated tests", "Offline mode", "Catalog of ~14,000 brands"],
    },
    stack: ["PWA", "JavaScript", "Kotlin", "Jetpack Compose", "NOM-051", "Open Food Facts"],
    accent: "#c8f25a",
    demo: "screenshot",
    image: "assets/img/checalo.jpg",
    imageAlt: { es: "Portada del sitio de Chécalo", en: "Chécalo landing page hero" },
    repo: null,
    demoUrl: "https://checalo-web.vercel.app",
  },
  {
    id: "mildred-pierce",
    featured: true,
    name: "Mildred Pierce",
    tagline: {
      es: "Sitio transmedia de la banda, con su sencillo debut.",
      en: "Transmedia website for the band, with its debut single.",
    },
    desc: {
      es: "El sitio de la banda: el sencillo FRACTAL AGREEMENT con enlaces a Spotify, Apple Music, YouTube e Instagram, y EYETV, un juego estilo televisión CRT con cuatro canales y tabla global de puntuaciones. Next.js, Three.js y rutas de API reales.",
      en: "The band's site: the single FRACTAL AGREEMENT with links to Spotify, Apple Music, YouTube and Instagram, plus EYETV, a CRT-TV game with four channels and a global leaderboard. Next.js, Three.js and real API routes.",
    },
    highlights: {
      es: ["Juego EYETV con 4 canales", "Tabla global de puntuaciones (Vercel Postgres)"],
      en: ["EYETV game with 4 channels", "Global leaderboard (Vercel Postgres)"],
    },
    stack: ["Next.js", "React", "Three.js", "TypeScript", "Tailwind", "PostgreSQL"],
    accent: "#00c8ff",
    demo: "none",
    shot: { src: "assets/img/mildred-pierce.jpg", h: 750, alt: { es: "Sitio de Mildred Pierce con el video de FRACTAL AGREEMENT", en: "Mildred Pierce site with the FRACTAL AGREEMENT video" } },
    repo: "https://github.com/HermannPR/MildredPierce",
    demoUrl: "https://mildred-pierce.vercel.app",
  },
  {
    id: "angelcore",
    featured: true,
    name: "ANGELCORE",
    tagline: {
      es: "Instrumento y efecto de audio (AU/VST3) con generadores de MIDI.",
      en: "Audio instrument and effect (AU/VST3) with MIDI generators.",
    },
    desc: {
      es: "Dos plugins para producir música, en C++20 con JUCE: Plegaria, un sintetizador, y Respuesta, un efecto. Debajo hay un núcleo propio sin JUCE con síntesis, teoría musical y generadores de MIDI deterministas, que dan los mismos bytes en cada corrida. El hilo de audio no reserva memoria ni usa locks, y el compilador lo hace cumplir. La versión 0.1.0 está empaquetada, con 38 parámetros y 11 presets, y pasa 17 de 17 pruebas en CI local, entre ellas auval y pluginval. La siguiente versión de Plegaria, en desarrollo, sube a 84 parámetros y 25 presets. Sus 38 fondos animados, loops de 12 s, están en una galería pública. Es la evolución de folk-park, mi primer sintetizador, que es público. El código de ANGELCORE es privado; pruébalo aquí: el demo interactivo es una versión web.",
      en: "Two music-production plugins in C++20 with JUCE: Plegaria, a synth, and Respuesta, an effect. Underneath is my own JUCE-free core with synthesis, music theory and deterministic MIDI generators that produce the same bytes on every run. The audio thread never allocates or locks, and the compiler enforces it. Version 0.1.0 is packaged, with 38 parameters and 11 presets, and passes 17 of 17 local CI checks, including auval and pluginval. The next Plegaria version, in development, goes up to 84 parameters and 25 presets. Its 38 animated backgrounds, 12 s loops, are in a public gallery. It grew out of folk-park, my first synth, which is public. The ANGELCORE code is private; try it here: the interactive demo is a web version.",
    },
    highlights: {
      es: ["Reglas de tiempo real comprobadas al compilar", "17 de 17 en CI local: RealtimeSanitizer, ThreadSanitizer, auval y pluginval", "Generadores de MIDI verificados con archivos golden"],
      en: ["Real-time rules enforced at compile time", "17 of 17 in local CI: RealtimeSanitizer, ThreadSanitizer, auval and pluginval", "MIDI generators checked against golden files"],
    },
    stack: ["C++20", "JUCE", "AU", "VST3", "CMake", "DSP", "MIDI"],
    accent: "#9d8bc2",
    demo: "none",
    noDemo: { es: "Sin binario público", en: "No public binary" },
    shot: { src: "assets/img/angelcore.jpg", h: 768, video: "assets/img/angelcore-plegaria.mp4", alt: { es: "Interfaz de Plegaria, el sintetizador de ANGELCORE: osciladores, filtro y envolventes", en: "Plegaria, the ANGELCORE synth: oscillators, filter and envelopes" }, caption: { es: "Plegaria, el sintetizador, en su interfaz real", en: "Plegaria, the synth, in its real interface" } },
    repo: null,
    demoUrl: null,
    extraLinks: [
      { label: { es: "Código de folk-park", en: "folk-park source" }, url: "https://github.com/HermannPR/folk-park" },
      { label: { es: "Fondos animados", en: "Animated backgrounds" }, url: "https://hermannpr.github.io/angelcore-fondos/" },
    ],
  },
  {
    id: "pipeline-video",
    featured: true,
    name: { es: "Pipeline de video con IA", en: "AI video pipeline" },
    tagline: {
      es: "Producción de video para el canal de YouTube de un tercero, casi sin manos.",
      en: "Video production for a third party's YouTube channel, almost hands-free.",
    },
    desc: {
      es: "Pipeline completo para un canal de YouTube de terceros: guion con un panel editorial de 3 rondas, voz, edición en Remotion, un juez automático, SEO y miniatura. En un mes hizo 14 videos largos que suman 4.4 M de vistas; el mejor tiene 1.2 M y 8 pasan de 100 mil.",
      en: "End-to-end pipeline for a third party's YouTube channel: a script from a 3-round editorial panel, voice, Remotion editing, an automatic judge, SEO and thumbnail. In one month it made 14 long videos totaling 4.4 M views; the best has 1.2 M and 8 have passed 100 thousand.",
    },
    highlights: {
      es: ["14 videos largos en un mes: 4.4 M de vistas", "El mejor con 1.2 M; 8 arriba de 100 mil"],
      en: ["14 long videos in one month: 4.4 M views", "Best at 1.2 M; 8 above 100 thousand"],
    },
    stack: ["Remotion", "Python", "FFmpeg", "IA", "SEO"],
    accent: "#c8323c",
    demo: "none",
    noDemo: { es: "Sin link público", en: "No public link" },
    repo: null,
    demoUrl: null,
  },
  {
    id: "animacion-3d",
    featured: true,
    name: { es: "Animación 3D con IA en Blender", en: "AI 3D animation in Blender" },
    tagline: {
      es: "Escenas animadas por script, con jueces automáticos y render en PCs remotas.",
      en: "Scripted animated scenes, with automatic judges and rendering on remote PCs.",
    },
    desc: {
      es: "Escenas de Blender armadas por script: personajes, cámaras, voz y edición. Jueces automáticos revisan piel, caras, cámara y cuadros, y el render corre en PCs remotas con GPU.",
      en: "Blender scenes assembled by script: characters, cameras, voice and editing. Automatic judges check skin, faces, camera and frames, and rendering runs on remote GPU PCs.",
    },
    highlights: {
      es: ["Jueces automáticos de piel, caras, cámara y cuadros", "Render en PCs remotas con GPU"],
      en: ["Automatic judges for skin, faces, camera and frames", "Rendering on remote GPU PCs"],
    },
    stack: ["Blender (Python)", "IA", "Cycles", "GPU"],
    accent: "#9d8bc2",
    demo: "none",
    noDemo: { es: "Sin link público", en: "No public link" },
    repo: null,
    demoUrl: null,
  },
  {
    id: "lumina",
    featured: true,
    name: "Lumina Reservations",
    tagline: {
      es: "Reservas de oficinas y estacionamiento en tiempo real.",
      en: "Office and parking reservations in real time.",
    },
    desc: {
      es: "Proyecto en equipo para un edificio de oficinas: vistas de empleado, administrador y guardia, disponibilidad de lugares y estacionamiento en vivo y recomendaciones con IA. Yo hice el backend, las actualizaciones en tiempo real con Server-Sent Events y el mapa por piso.",
      en: "Team project for an office building: employee, admin and guard views, live seat and parking availability, and AI recommendations. I built the backend, the real-time updates over Server-Sent Events and the per-floor map.",
    },
    stack: ["TypeScript", "React", "Vite", "Node.js", "Express", "Supabase", "JWT", "CSS Modules", "Vitest"],
    accent: "#4a9ec4",
    demo: "none",
    shot: { src: "assets/img/lumina.jpg", h: 750, alt: { es: "Pantalla de inicio de sesión de Lumina Reservations", en: "Lumina Reservations sign-in screen" } },
    repo: "https://github.com/HermannPR/LuminaReservations",
    demoUrl: "https://work-hub-mty-six.vercel.app/login",
  },
  {
    id: "hlabs",
    featured: true,
    name: "2HLABS",
    tagline: {
      es: "Sitio de marca de preentreno con generador de fórmulas.",
      en: "Preworkout brand site with a formula generator.",
    },
    desc: {
      es: "Frontend con diseño de autor para una marca real. Un test de \"almas de entrenamiento\" te asigna uno de 12 perfiles y un motor de recomendación híbrido arma tu fórmula ingrediente por ingrediente, revisando dosis. Bilingüe, PWA y con escenas en Three.js.",
      en: "A design-driven frontend for a real brand. A \"training souls\" quiz maps you to one of 12 profiles and a hybrid recommendation engine builds your formula ingredient by ingredient, checking doses. Bilingual, PWA, with Three.js scenes.",
    },
    stack: ["React 19", "Vite", "TypeScript", "Three.js", "Tailwind", "PWA"],
    accent: "#6fae6c",
    demo: "none",
    shot: { src: "assets/img/hlabs.jpg", h: 750, alt: { es: "Portada de 2HLABS con la escena 3D de moléculas", en: "2HLABS home page with the 3D molecule scene" } },
    repo: null,
    demoUrl: "https://2-hlabs.vercel.app",
  },
  {
    id: "laptop-deal",
    featured: true,
    name: "LapScrapper",
    tagline: {
      es: "Tablero que califica ofertas de laptops en México.",
      en: "Dashboard that scores laptop deals in Mexico.",
    },
    desc: {
      es: "Producto de datos basado en evidencia: recolecta ofertas de tiendas mexicanas, las califica y guarda el historial de precios, para que una buena oferta sea un dato y no una corazonada. Te dice si conviene comprar o esperar. Por ahora el sitio público corre con datos de demostración.",
      en: "An evidence-first data product: it collects offers from Mexican stores, scores them and keeps the price history, so a good deal is a fact, not a hunch. It tells you whether to buy now or wait. For now the public site runs on demo data.",
    },
    highlights: {
      es: ["Recolector en Python programado en GitHub Actions", "Promedios de 7, 30 y 90 días", "Etiqueta de comprar o esperar"],
      en: ["Python collector scheduled on GitHub Actions", "7, 30 and 90-day averages", "Buy-or-wait label"],
    },
    stack: ["Next.js", "TypeScript", "Python", "Supabase", "GitHub Actions"],
    accent: "#c97b4a",
    demo: "none",
    shot: { src: "assets/img/laptop-deal.jpg", h: 750, alt: { es: "Ofertas de laptops calificadas en LapScrapper, con puntaje y etiqueta de compra", en: "Scored laptop deals in LapScrapper, with score and buy label" }, caption: { es: "Captura del sitio en vivo, que por ahora corre con datos de demostración", en: "Live site screenshot; it runs on demo data for now" } },
    repo: "https://github.com/HermannPR/laptop-deal-intelligence",
    demoUrl: null,
    noDemo: { es: "Sitio en pausa: el colector se está reparando", en: "Site paused: the collector is being repaired" },
  },
  {
    id: "heatshield",
    name: "HeatShield",
    badge: { es: "Ganador · Swift Challenge Fest 2025", en: "Winner · Swift Challenge Fest 2025" },
    tagline: {
      es: "App iOS con alertas de calor en tiempo real, índice de calor y mapa de refugios. Ganó la categoría Sostenibilidad.",
      en: "iOS app with real-time heat alerts, heat index and a map of cooling shelters. Won the Sustainability category.",
    },
    stack: ["Swift", "SwiftUI", "iOS", "OpenWeatherMap"],
    accent: "#e07b39",
    repo: null,
  },
  {
    id: "recaps-studio",
    name: "recaps-studio",
    tagline: {
      es: "Pipeline automático de videos resumen estilo manhwa, de 13 etapas: guion, voz, subtítulos, imágenes, render y QA. Ya publica videos en YouTube (uno de 1 h 42 min).",
      en: "Automated 13-stage pipeline for manhwa-style recap videos: script, voice, subtitles, images, render and QA. Already publishing videos on YouTube (one runs 1 h 42 min).",
    },
    stack: ["Python", "FFmpeg", "NVENC", "Remotion", "SQLite", "TTS"],
    accent: "#0b84f3",
    repo: null,
  },
  {
    id: "credifiel",
    name: "CrediFiel · Datathon 2025",
    tagline: {
      es: "Redes neuronales sobre datos reales de cobranza domiciliada: predicen ahorro y ganancia y eligen la mejor emisora de cobro. Proyecto en equipo.",
      en: "Neural networks on real direct-debit collection data: they predict savings and profit and pick the best collection issuer. Team project.",
    },
    stack: ["Python", "TensorFlow", "Flask", "Pandas"],
    accent: "#5b8def",
    repo: "https://github.com/HermannPR/Datathon-build",
  },
  {
    id: "warehouse",
    name: "warehouse-model",
    tagline: {
      es: "Simulación multiagente de robots de almacén con Q-learning y subastas Contract-Net: de 18.4 a 37.9 entregas por episodio (+105 % en 20 episodios).",
      en: "Multi-agent warehouse-robot simulation with Q-learning and Contract-Net auctions: from 18.4 to 37.9 deliveries per episode (+105% in 20 episodes).",
    },
    stack: ["Python", "AgentPy", "Q-learning", "FastAPI", "Unity"],
    accent: "#6fa8a0",
    repo: "https://github.com/HermannPR/warehouse-model",
  },
  {
    id: "forge",
    name: "forge",
    tagline: {
      es: "Sistema personal para TDAH: 11 módulos (hábitos, tareas, finanzas, metas) con experiencia y niveles, y un asistente con Groq.",
      en: "Personal OS built for ADHD: 11 modules (habits, tasks, finance, goals) with XP and levels, plus a Groq-powered assistant.",
    },
    stack: ["Next.js 16", "TypeScript", "Supabase", "Groq", "Tailwind"],
    accent: "#7b8cc9",
    repo: "https://github.com/HermannPR/forge",
    demoUrl: "https://forge-gold-iota.vercel.app",
  },
  {
    id: "jesusgpt",
    name: "JesusGPT",
    tagline: {
      es: "Chat de estudio bíblico que responde solo con los Evangelios, en 4 idiomas y con voz. Gemini con respaldo en Groq.",
      en: "Bible-study chat that answers only from the Gospels, in 4 languages and with voice. Gemini with a Groq fallback.",
    },
    stack: ["React 19", "Vite", "Express", "Gemini", "Groq", "Web Speech"],
    accent: "#b7a6cc",
    repo: "https://github.com/HermannPR/JesusGPT",
    demoUrl: "https://jesus-gpt.vercel.app",
  },
  {
    id: "gategenius",
    name: "GateGenius",
    badge: { es: "HackMTY 2025", en: "HackMTY 2025" },
    tagline: {
      es: "Tablero de operaciones de catering aéreo: caducidades, predicción de consumo, personal y asignación a vuelos. Yo hice el módulo de caducidades.",
      en: "Airline catering operations dashboard: expiration dates, consumption forecasts, staffing and flight assignment. I built the expiration module.",
    },
    stack: ["React 19", "Vite 7", "JavaScript"],
    accent: "#a0b5d6",
    repo: "https://github.com/HermannPR/gategenius",
    demoUrl: "https://gategenius.vercel.app",
  },
  {
    id: "posture",
    name: "PosturePRO",
    tagline: {
      es: "Analiza tu postura con la webcam y detecta 6 problemas, con todo el ML en el navegador: el video nunca sale de tu equipo.",
      en: "Checks your posture from the webcam and detects 6 problems, with all the ML in the browser: video never leaves your device.",
    },
    stack: ["Next.js 14", "TypeScript", "MediaPipe", "TensorFlow.js"],
    accent: "#5f9e9e",
    repo: "https://github.com/HermannPR/PosturePRO",
  },
  {
    id: "claudephone",
    name: "claudephone",
    tagline: {
      es: "Cliente web para usar Claude Code desde el celular, con sesiones por PTY y emparejamiento por QR.",
      en: "Web client for using Claude Code from a phone, with PTY sessions and QR pairing.",
    },
    stack: ["TypeScript", "Node.js", "WebSocket", "PTY"],
    accent: "#d08a6a",
    repo: "https://github.com/HermannPR/claudephone",
  },
  {
    id: "vis",
    name: "VIS",
    tagline: {
      es: "Gráficas y tarjetas que un modelo de lenguaje escribe en Markdown y una persona lee en cualquier lado: HTML, SVG, PNG, texto o WhatsApp. Valida cada bloque y le dice al agente cómo corregirlo. Versión 0.2.0, código abierto (MIT).",
      en: "Charts and cards that a language model writes in Markdown and a person can read anywhere: HTML, SVG, PNG, text or WhatsApp. It validates each block and tells the agent how to fix it. Version 0.2.0, open source (MIT).",
    },
    stack: ["JavaScript", "Node.js", "Markdown", "Vega-Lite", "CLI"],
    accent: "#5a8dee",
    repo: "https://github.com/HermannPR/vis",
  },
  {
    id: "folk-park",
    name: "folk park",
    tagline: {
      es: "Sintetizador wavetable original (VST3 y app independiente) con asistente de composición MIDI, en C++20 con JUCE.",
      en: "Original wavetable synth (VST3 and standalone) with a MIDI composition assistant, in C++20 with JUCE.",
    },
    stack: ["C++20", "JUCE", "VST3", "CMake"],
    accent: "#9b7bd4",
    repo: "https://github.com/HermannPR/folk-park",
  },
  {
    id: "gamechamber",
    name: "GameChamber",
    tagline: {
      es: "Genera juegos jugables con IA (Gemini y Claude) a partir de plantillas de plataformas, RPG o rompecabezas.",
      en: "Generates playable games with AI (Gemini and Claude) from platformer, RPG or puzzle templates.",
    },
    stack: ["React", "Vite", "Express", "Gemini", "Claude"],
    accent: "#d9a441",
    repo: "https://github.com/HermannPR/GameChamber",
  },
  {
    id: "dungeon",
    name: "Dungeon Crawler",
    tagline: {
      es: "Juego de mazmorras por turnos en el navegador, con sprites 2D en un mundo 3D.",
      en: "Turn-based dungeon game in the browser, with 2D sprites in a 3D world.",
    },
    stack: ["TypeScript", "Three.js", "Vite"],
    accent: "#8a6f5a",
    repo: "https://github.com/HermannPR/DUNGEONCRAWLER",
  },
  {
    id: "pi3hub",
    name: "PI3HUB",
    tagline: {
      es: "Kit para usar una Raspberry Pi 3 desde el celular, con Claude Code, gamepad y mouse virtual.",
      en: "Kit to drive a Raspberry Pi 3 from a phone, with Claude Code, a gamepad and a virtual mouse.",
    },
    stack: ["Raspberry Pi", "Python", "JavaScript", "Shell"],
    accent: "#c0506a",
    repo: "https://github.com/HermannPR/PI3HUB",
  },
  {
    id: "a2",
    name: "A2 Prüfungsakte",
    tagline: {
      es: "App web para practicar el examen de alemán A2: ejercicios, vocabulario y simulacros.",
      en: "Web app to practice for the German A2 exam: exercises, vocabulary and mock tests.",
    },
    stack: ["TypeScript", "React", "Vercel"],
    accent: "#8aa65b",
    repo: "https://github.com/HermannPR/a2-pruefungsakte",
    demoUrl: "https://a2-pruefungsakte.vercel.app",
  },
  {
    id: "spectre",
    name: "spectre-daw",
    tagline: {
      es: "Homebrew para Nintendo 3DS en C: 3 pistas de batería de 16 pasos y un sintetizador sustractivo de acordes. Corre en Citra y en una 3DS real.",
      en: "Nintendo 3DS homebrew in C: 3 drum tracks with 16 steps and a subtractive chord synth. Runs on Citra and on real 3DS hardware.",
    },
    stack: ["C", "3DS", "Audio", "Homebrew"],
    accent: "#b3846b",
    repo: "https://github.com/HermannPR/spectre-daw",
  },
];

// Hardcoded mock data for the interactive demos.
window.MOCK = {
  channels: [
    { label: "Static", kind: "static" },
    { label: "Sunset", kind: "sunset", hue: 18 },
    { label: "Waves", kind: "waves", hue: 100 },
    { label: "Orbit", kind: "orbit", hue: 260 }
  ],
  seats: Array.from({ length: 30 }, (_, i) => ({
    id: i,
    zones: ["A", "B", "C"],
    booked: i % 5 === 0
  })),
  quiz: {
    q: { es: "¿Qué te describe a las 7 a. m.?", en: "Which term describes you at 7am?" },
    options: [
      { es: "Ya estoy entrenando", en: "Already training" },
      { es: "Primero café, luego vemos", en: "Coffee first, then" },
      { es: "Estiramiento ligero", en: "Light stretch" },
      { es: "¿Por qué tan temprano?", en: "Tell me why" }
    ]
  },
  products: [
    { name: { es: "Camión monstruo", en: "Monster Truck" }, price: 349, swatch: "#c56b4a" },
    { name: { es: "Oso de peluche", en: "Plush Bear" }, price: 229, swatch: "#b0779b" },
    { name: { es: "Bloques", en: "Building Blocks" }, price: 499, swatch: "#4a9ec4" },
    { name: { es: "Carro RC", en: "RC Car" }, price: 899, swatch: "#6fae6c" },
    { name: { es: "Rompecabezas 500 pzas", en: "Puzzle 500pc" }, price: 189, swatch: "#9d8bc2" },
    { name: { es: "Set de muñecas", en: "Doll Set" }, price: 419, swatch: "#c5a03a" }
  ],
  // Iconic (public-domain) melody presets for the ANGELCORE synth demo.
  // notes: [ [note, beats], ... ]. Replace with your own melodies here.
  synthMelodies: [
    { name: "Ode to Joy", tempo: 112, notes: [
      ["E4",1],["E4",1],["F4",1],["G4",1],["G4",1],["F4",1],["E4",1],["D4",1],
      ["C4",1],["C4",1],["D4",1],["E4",1],["E4",1.5],["D4",0.5],["D4",2]
    ]},
    { name: "Twinkle Twinkle", tempo: 108, notes: [
      ["C4",1],["C4",1],["G4",1],["G4",1],["A4",1],["A4",1],["G4",2],
      ["F4",1],["F4",1],["E4",1],["E4",1],["D4",1],["D4",1],["C4",2]
    ]},
    { name: "Für Elise", tempo: 96, notes: [
      ["E5",0.5],["D#5",0.5],["E5",0.5],["D#5",0.5],["E5",0.5],["B4",0.5],["D5",0.5],["C5",0.5],
      ["A4",1],["C4",0.5],["E4",0.5],["A4",0.5],["B4",1],["E4",0.5],["G#4",0.5],["B4",0.5],["C5",1]
    ]}
  ],
  // Mildred Pierce mini-TV: the single as a YouTube channel, plus minigames and visuals.
  mildredTV: {
    videoId: "wGk5GWPWHzo",
    channels: [
      { id: "song", label: "FRACTAL AGREEMENT", type: "video" },
      { id: "platformer", label: "JUMP", type: "game" },
      { id: "catcher", label: "CATCH", type: "game" },
      { id: "waves", label: "WAVES", type: "scene", kind: "waves", hue: 100 },
      { id: "orbit", label: "ORBIT", type: "scene", kind: "orbit", hue: 260 },
      { id: "static", label: "STATIC", type: "scene", kind: "static" }
    ]
  }
};
