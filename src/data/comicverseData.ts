export interface ThematicZone {
  id: string;
  number: string;
  title: string;
  description: string;
  extendedInfo: string;
  highlights: string[];
  hallLocation: string;
  accentColor: 'yellow' | 'purple' | 'blue' | 'pink';
  image: string;
}

export type GuestCategory =
  | 'Actores'
  | 'Dibujantes'
  | 'Ilustradores'
  | 'Cosplayers'
  | 'Creadores de contenido'
  | 'Invitados especiales';

export interface SpecialGuest {
  id: string;
  demoNotice: string;
  name: string;
  category: GuestCategory;
  specialty: string;
  bio: string;
  attendanceDays: string[];
  activities: string[];
  zone: string;
  image: string;
}

export type ScheduleDay = 'DÍA 1 · VIERNES' | 'DÍA 2 · SÁBADO' | 'DÍA 3 · DOMINGO';
export type ScheduleCategory =
  | 'MAIN STAGE'
  | 'COSPLAY'
  | 'CÓMIC & MANGA'
  | 'GAMING ARENA'
  | 'K-POP & ASIAN'
  | 'SCI-FI & ROL';

export interface ScheduleActivity {
  id: string;
  day: ScheduleDay;
  time: string;
  duration: string;
  title: string;
  stage: string;
  category: ScheduleCategory;
  guests: string[];
  description: string;
}

export interface ExhibitorItem {
  id: string;
  demoTag: string;
  name: string;
  logoInitials: string;
  category: 'Editorial & Cómic' | 'Manga & Anime' | 'Artist Alley' | 'Gaming & Tech' | 'Coleccionismo';
  standNumber: string;
  hallZone: string;
  description: string;
  socialHandle: string;
}

export interface TicketTier {
  id: string;
  name: string;
  badge: string;
  priceDisplay: string;
  validityDate: string;
  availabilityStatus: string;
  isRecommended?: boolean;
  accent: 'yellow' | 'purple' | 'blue' | 'pink';
  conditions: string;
  benefits: string[];
}

export interface FaqItem {
  id: string;
  category: 'General' | 'Entradas' | 'Cosplay' | 'Expositores & Recinto';
  question: string;
  answer: string;
}

export const THEMATIC_ZONES: ThematicZone[] = [
  {
    id: 'comic-zone',
    number: '01',
    title: 'COMIC ZONE',
    description: 'Cómic nacional e internacional, ilustradores, autores y editoriales.',
    extendedInfo:
      'El corazón editorial de COMICVERSE. Encuentros con guionistas y dibujantes, presentaciones de novedades, sesiones de firmas, revisión de portafolios y exposiciones de originales a tinta.',
    highlights: ['Firmas de Autores y Editoriales', 'Exposición de Páginas Originales', 'Mesas Redondas y Masterclasses'],
    hallLocation: 'PABELLÓN A · SECTOR NORTE',
    accentColor: 'yellow',
    image: 'https://images.unsplash.com/photo-1612036782180-6f0b6cd846fe?auto=format&fit=crop&w=1000&q=85',
  },
  {
    id: 'manga-anime',
    number: '02',
    title: 'MANGA & ANIME',
    description: 'Cultura japonesa, manga, anime y actividades temáticas.',
    extendedInfo:
      'Proyecciones especiales, talleres de dibujo manga tradicional y digital, doblaje en directo, gastronomía japonesa, caligrafía shodo y zonas temáticas inspiradas en la animación nipona.',
    highlights: ['Proyecciones & Doblaje en Vivo', 'Talleres de Manga & Entintado', 'Matsuri & Cultura Tradicional'],
    hallLocation: 'PABELLÓN A · SECTOR ESTE',
    accentColor: 'pink',
    image: 'https://images.unsplash.com/photo-1578632767115-351597cf2477?auto=format&fit=crop&w=1000&q=85',
  },
  {
    id: 'cosplay-world',
    number: '03',
    title: 'COSPLAY WORLD',
    description: 'Concursos, desfiles, exhibiciones y encuentros cosplay.',
    extendedInfo:
      'Pasarela internacional, talleres de armaduras EVA foam, caracterización, peluquería, sets fotográficos profesionales gratuitos y estación de reparación rápida Cosplay Repair Station.',
    highlights: [' Gran Escenario Cosplay Contest', 'Photocalls Escenográficos 360°', 'Cosplay Repair Station & Talleres'],
    hallLocation: 'PABELLÓN CENTRAL · MAIN STAGE',
    accentColor: 'purple',
    image: 'https://images.unsplash.com/photo-1560969184-10fe8719e047?auto=format&fit=crop&w=1000&q=85',
  },
  {
    id: 'gaming-arena',
    number: '04',
    title: 'GAMING ARENA',
    description: 'Videojuegos, torneos, experiencias interactivas y gaming competitivo.',
    extendedInfo:
      'Puestos free-to-play de última generación, zona arcade retro, simuladores de realidad virtual, torneos abiertos a visitantes y área dedicada a estudios de desarrollo indie.',
    highlights: ['Torneos Abiertos & Escenario Esports', 'Indie Dev Showcase', 'Zona Arcade Retro & VR'],
    hallLocation: 'PABELLÓN B · ARENA DIGITAL',
    accentColor: 'blue',
    image: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=1000&q=85',
  },
  {
    id: 'artist-alley',
    number: '05',
    title: 'ARTIST ALLEY',
    description: 'Ilustradores, artistas independientes, creadores y diseñadores.',
    extendedInfo:
      'Más de un centenar de mesas de creadores independientes donde descubrir láminas exclusivas, fanzines, stickers, encargos de dibujo en vivo (commissions) y arte original.',
    highlights: ['Commissions & Dibujo en Directo', 'Fanzines & Autoedición', 'Prints y Merchandising de Autor'],
    hallLocation: 'GALERÍA CENTRAL · PASILLOS AA',
    accentColor: 'yellow',
    image: 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=1000&q=85',
  },
  {
    id: 'collectors-area',
    number: '06',
    title: 'COLLECTORS AREA',
    description: 'Figuras, merchandising, coleccionismo y productos exclusivos.',
    extendedInfo:
      'Vitrinas de estatuas a escala, ediciones limitadas, cómics graduados, cartas coleccionables (TCG), réplicas cinematográficas y tiendas especializadas.',
    highlights: ['Estatuas Resina & Escala 1/4', 'Torneos y Mesas de Cartas TCG', 'Cómics Clásicos & Ediciones Especiales'],
    hallLocation: 'PABELLÓN A · SECTOR SUR',
    accentColor: 'purple',
    image: 'https://images.unsplash.com/photo-1608889175123-8ee362201f81?auto=format&fit=crop&w=1000&q=85',
  },
  {
    id: 'kpop-asian',
    number: '07',
    title: 'K-POP & ASIAN CULTURE',
    description: 'Música, baile, cultura asiática y actividades relacionadas.',
    extendedInfo:
      'Escenario continuo con Random Play Dance, concursos de K-Pop Cover Dance individuales y grupales, encuentros de fans y cultura pop asiática contemporánea.',
    highlights: ['Random Play Dance Masivo', 'Concurso K-Pop Cover Dance', 'Talleres de Coreografía'],
    hallLocation: 'PABELLÓN B · ESCENARIO NEÓN',
    accentColor: 'pink',
    image: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=1000&q=85',
  },
  {
    id: 'scifi-fantasy',
    number: '08',
    title: 'SCI-FI & FANTASY',
    description: 'Universos de ciencia ficción, fantasía, rol y experiencias inmersivas.',
    extendedInfo:
      'Partidas de rol de mesa (D&D y sistemas indie), juegos de tablero, asociaciones de recreación sci-fi, duelos de sables de luz coreografiados y literatura fantástica.',
    highlights: ['Mesas de Rol & Juegos de Tablero', 'Exhibiciones Sci-Fi & Props', 'Encuentros de Literatura Fantástica'],
    hallLocation: 'PABELLÓN B · SECTOR OESTE',
    accentColor: 'blue',
    image: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=1000&q=85',
  },
];

// Clearly identified demonstration guest profiles per strict user instruction:
// "No inventar invitados reales. Utilizar perfiles de demostración claramente identificados hasta disponer de información oficial."
export const SPECIAL_GUESTS_DEMO: SpecialGuest[] = [
  {
    id: 'guest-demo-01',
    demoNotice: 'PERFIL DE DEMOSTRACIÓN · CARTEL OFICIAL CONFIGURABLE',
    name: 'Alex Vance [Invitado Demo 01]',
    category: 'Dibujantes',
    specialty: 'Dibujante & Entintador de Cómic Sci-Fi (Ficha Demo)',
    bio: 'Perfil de demostración para autor de cómic internacional. Especializado en narrativa secuencial cyberpunk, diseño de mechas y portadas variantes a tinta.',
    attendanceDays: ['Viernes', 'Sábado', 'Domingo'],
    activities: ['Sesión de Firmas · Stand Editorial', 'Masterclass: Narrativa Dinámica en Viñetas'],
    zone: '01 — COMIC ZONE',
    image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=85',
  },
  {
    id: 'guest-demo-02',
    demoNotice: 'PERFIL DE DEMOSTRACIÓN · CARTEL OFICIAL CONFIGURABLE',
    name: 'Elena Rostova [Invitada Demo 02]',
    category: 'Actores',
    specialty: 'Actriz de Género Fantástico & Doblaje (Ficha Demo)',
    bio: 'Perfil de demostración para estrella invitada de cine, series y doblaje de animación. Participa en paneles Q&A en el escenario principal y sesiones de fotos con fans.',
    attendanceDays: ['Sábado', 'Domingo'],
    activities: ['Q&A Panel en Main Stage', 'Photoshoot & Autógrafos Oficiales'],
    zone: 'MAIN STAGE & MEET AREA',
    image: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=800&q=85',
  },
  {
    id: 'guest-demo-03',
    demoNotice: 'PERFIL DE DEMOSTRACIÓN · CARTEL OFICIAL CONFIGURABLE',
    name: 'Kenji Takahashi [Invitado Demo 03]',
    category: 'Ilustradores',
    specialty: 'Concept Artist & Ilustrador Manga (Ficha Demo)',
    bio: 'Perfil de demostración para artista conceptual de videojuegos y manga. Realiza demostraciones de pintura digital en vivo y revisión de portafolios en Artist Alley.',
    attendanceDays: ['Viernes', 'Sábado'],
    activities: ['Live Digital Painting Showcase', 'Revisión de Portafolios en Artist Alley'],
    zone: '05 — ARTIST ALLEY',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=85',
  },
  {
    id: 'guest-demo-04',
    demoNotice: 'PERFIL DE DEMOSTRACIÓN · CARTEL OFICIAL CONFIGURABLE',
    name: 'Valkyrie Craft [Invitada Demo 04]',
    category: 'Cosplayers',
    specialty: 'Cosmaker Internacional & Jurado Oficial (Ficha Demo)',
    bio: 'Perfil de demostración para cosplayer invitada e integrante del jurado del Gran Concurso Cosplay. Especialista en armaduras con electrónica LED, impresión 3D y caracterización.',
    attendanceDays: ['Viernes', 'Sábado', 'Domingo'],
    activities: ['Jurado Oficial del Cosplay Contest', 'Taller: Electrónica y LEDs en Armaduras'],
    zone: '03 — COSPLAY WORLD',
    image: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=800&q=85',
  },
  {
    id: 'guest-demo-05',
    demoNotice: 'PERFIL DE DEMOSTRACIÓN · CARTEL OFICIAL CONFIGURABLE',
    name: 'PixelNova Studio [Invitado Demo 05]',
    category: 'Creadores de contenido',
    specialty: 'Divulgación de Anime, Gaming & Cultura Pop (Ficha Demo)',
    bio: 'Perfil de demostración para creador de contenido y streamer invitado. Conduce podcasts en directo, retos con el público y torneos de exhibición en Gaming Arena.',
    attendanceDays: ['Sábado', 'Domingo'],
    activities: ['Podcast en Vivo sobre Cultura Anime', 'Showmatch en Gaming Arena'],
    zone: '04 — GAMING ARENA',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=800&q=85',
  },
  {
    id: 'guest-demo-06',
    demoNotice: 'PERFIL DE DEMOSTRACIÓN · CARTEL OFICIAL CONFIGURABLE',
    name: 'Maestro Ren Sato [Invitado Demo 06]',
    category: 'Invitados especiales',
    specialty: 'Compositor de Bandas Sonoras de Anime & RPG (Ficha Demo)',
    bio: 'Perfil de demostración para invitado especial de honor. Ofrece un encuentro musical comentado sobre la creación de bandas sonoras para animación y videojuegos.',
    attendanceDays: ['Domingo'],
    activities: ['Concierto Comentado & Encuentro VIP', 'Firma de Ediciones en Vinilo'],
    zone: '02 — MANGA & ANIME',
    image: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&w=800&q=85',
  },
];

export const SCHEDULE_ACTIVITIES: ScheduleActivity[] = [
  // DÍA 1 · VIERNES
  {
    id: 'act-fri-01',
    day: 'DÍA 1 · VIERNES',
    time: '11:00 - 12:15',
    duration: '75 MIN',
    title: 'Ceremonia de Apertura COMICVERSE & Desfile Inaugural',
    stage: 'MAIN STAGE · PABELLÓN CENTRAL',
    category: 'MAIN STAGE',
    guests: ['Presentadores Oficiales (Demo)', 'Invitados de Honor (Demo)'],
    description: 'Apertura oficial de puertas con presentación de todas las zonas temáticas, avances exclusivos y exhibición audiovisual.',
  },
  {
    id: 'act-fri-02',
    day: 'DÍA 1 · VIERNES',
    time: '13:00 - 14:30',
    duration: '90 MIN',
    title: 'Masterclass: Del Guion al Entintado en el Cómic Sci-Fi',
    stage: 'AUDITORIO COMIC ZONE · PABELLÓN A',
    category: 'CÓMIC & MANGA',
    guests: ['Alex Vance [Invitado Demo 01]'],
    description: 'Sesión práctica en pantalla gigante sobre composición de página, ritmo narrativo y entintado digital.',
  },
  {
    id: 'act-fri-03',
    day: 'DÍA 1 · VIERNES',
    time: '16:00 - 17:30',
    duration: '90 MIN',
    title: 'Torneo Abierto Fighting Games & Clasificatorios',
    stage: 'GAMING ARENA · PABELLÓN B',
    category: 'GAMING ARENA',
    guests: ['PixelNova Studio [Invitado Demo 05]'],
    description: 'Competición abierta para asistentes con retransmisión comentada en directo.',
  },
  {
    id: 'act-fri-04',
    day: 'DÍA 1 · VIERNES',
    time: '18:00 - 19:30',
    duration: '90 MIN',
    title: 'Taller de Armaduras EVA Foam & Electrónica LED',
    stage: 'COSPLAY WORKSHOP · PABELLÓN CENTRAL',
    category: 'COSPLAY',
    guests: ['Valkyrie Craft [Invitada Demo 04]'],
    description: 'Aprende técnicas de sellado, pintura metalizada e integración de circuitos LED ligeros para competición.',
  },

  // DÍA 2 · SÁBADO
  {
    id: 'act-sat-01',
    day: 'DÍA 2 · SÁBADO',
    time: '11:30 - 13:00',
    duration: '90 MIN',
    title: 'Panel Q&A: Detrás de las Cámaras en el Cine Fantástico',
    stage: 'MAIN STAGE · PABELLÓN CENTRAL',
    category: 'MAIN STAGE',
    guests: ['Elena Rostova [Invitada Demo 02]'],
    description: 'Charla abierta con preguntas del público sobre rodajes de ciencia ficción, efectos especiales y actuación de voz.',
  },
  {
    id: 'act-sat-02',
    day: 'DÍA 2 · SÁBADO',
    time: '15:00 - 16:30',
    duration: '90 MIN',
    title: 'Random Play Dance Masivo & Exhibición K-Pop',
    stage: 'ESCENARIO NEÓN · PABELLÓN B',
    category: 'K-POP & ASIAN',
    guests: ['Grupos Invitados K-Pop (Demo)'],
    description: 'Pista abierta con los mayores éxitos del K-Pop actual y clásico para bailar en comunidad.',
  },
  {
    id: 'act-sat-03',
    day: 'DÍA 2 · SÁBADO',
    time: '17:30 - 20:00',
    duration: '150 MIN',
    title: 'GRAN FINAL: International Cosplay Championship',
    stage: 'MAIN STAGE · PABELLÓN CENTRAL',
    category: 'COSPLAY',
    guests: ['Valkyrie Craft [Invitada Demo 04]', 'Jurado Oficial (Demo)'],
    description: 'El evento central del sábado: actuaciones escénicas, desfile de confección y armaduras con entrega de premios.',
  },
  {
    id: 'act-sat-04',
    day: 'DÍA 2 · SÁBADO',
    time: '18:30 - 20:00',
    duration: '90 MIN',
    title: 'Partida Especial de Rol en Vivo: Crónicas del Multiverso',
    stage: 'ZONA SCI-FI & FANTASY · PABELLÓN B',
    category: 'SCI-FI & ROL',
    guests: ['Game Masters Invitados (Demo)'],
    description: 'Aventura interactiva donde el público decide el destino del grupo mediante votación en sala.',
  },

  // DÍA 3 · DOMINGO
  {
    id: 'act-sun-01',
    day: 'DÍA 3 · DOMINGO',
    time: '11:30 - 13:00',
    duration: '90 MIN',
    title: 'Live Digital Painting & Revisión de Portafolios',
    stage: 'ESCENARIO ARTIST ALLEY · GALERÍA CENTRAL',
    category: 'CÓMIC & MANGA',
    guests: ['Kenji Takahashi [Invitado Demo 03]'],
    description: 'Creación de un personaje original desde cero y consejos profesionales para entrar en la industria.',
  },
  {
    id: 'act-sun-02',
    day: 'DÍA 3 · DOMINGO',
    time: '14:00 - 15:30',
    duration: '90 MIN',
    title: 'Pasarela Cosplay Familiar & Categoría Junior',
    stage: 'MAIN STAGE · PABELLÓN CENTRAL',
    category: 'COSPLAY',
    guests: ['Presentadores Cosplay World (Demo)'],
    description: 'Un desfile participativo pensado para familias, jóvenes cosplayers y grupos temáticos.',
  },
  {
    id: 'act-sun-03',
    day: 'DÍA 3 · DOMINGO',
    time: '16:30 - 18:00',
    duration: '90 MIN',
    title: 'Encuentro Musical: El Sonido del Anime y los JRPG',
    stage: 'MAIN STAGE · PABELLÓN CENTRAL',
    category: 'MAIN STAGE',
    guests: ['Maestro Ren Sato [Invitado Demo 06]'],
    description: 'Recorrido por la composición musical para animación japonesa y clausura especial del festival.',
  },
];

export const EXHIBITORS_DIRECTORY: ExhibitorItem[] = [
  {
    id: 'ex-01',
    demoTag: 'STAND DEMO',
    name: 'Nebula Comics Press [Demo]',
    logoInitials: 'NC',
    category: 'Editorial & Cómic',
    standNumber: 'STAND A-12',
    hallZone: '01 — COMIC ZONE',
    description: 'Editorial de novela gráfica, ciencia ficción europea y ediciones integrales de coleccionista.',
    socialHandle: '@nebulacomics.demo',
  },
  {
    id: 'ex-02',
    demoTag: 'STAND DEMO',
    name: 'Akihabara Imports [Demo]',
    logoInitials: 'AK',
    category: 'Manga & Anime',
    standNumber: 'STAND A-24',
    hallZone: '02 — MANGA & ANIME',
    description: 'Artbooks originales, ediciones japonesas, tomos manga y bandas sonoras en vinilo.',
    socialHandle: '@akihabara.demo',
  },
  {
    id: 'ex-03',
    demoTag: 'STAND DEMO',
    name: 'Studio Kitsune Illustration [Demo]',
    logoInitials: 'SK',
    category: 'Artist Alley',
    standNumber: 'MESA AA-08',
    hallZone: '05 — ARTIST ALLEY',
    description: 'Ilustración original, láminas risográficas, fanzines de fantasía oscura y commissions a acuarela.',
    socialHandle: '@studiokitsune.demo',
  },
  {
    id: 'ex-04',
    demoTag: 'STAND DEMO',
    name: 'MechaForge Collectibles [Demo]',
    logoInitials: 'MF',
    category: 'Coleccionismo',
    standNumber: 'STAND C-04',
    hallZone: '06 — COLLECTORS AREA',
    description: 'Estatuas de resina numeradas, maquetas articuladas y vitrinas de iluminación LED.',
    socialHandle: '@mechaforge.demo',
  },
  {
    id: 'ex-05',
    demoTag: 'STAND DEMO',
    name: 'HyperFrame Indie Devs [Demo]',
    logoInitials: 'HF',
    category: 'Gaming & Tech',
    standNumber: 'STAND B-19',
    hallZone: '04 — GAMING ARENA',
    description: 'Estudio independiente presentando demos jugables de su nuevo RPG táctico cyberpunk.',
    socialHandle: '@hyperframe.demo',
  },
  {
    id: 'ex-06',
    demoTag: 'STAND DEMO',
    name: 'Chroma Ink Collective [Demo]',
    logoInitials: 'CI',
    category: 'Artist Alley',
    standNumber: 'MESA AA-15',
    hallZone: '05 — ARTIST ALLEY',
    description: 'Colectivo de autores de webcómic, stickers holográficos, llaveros acrílicos y prints firmados.',
    socialHandle: '@chromaink.demo',
  },
];

// Ticket structure adhering strictly to:
// "No inventar precios, descuentos, disponibilidad ni beneficios. Los botones de compra deben conectarse al proveedor real de ticketing cuando esté disponible."
export const TICKET_TIERS: TicketTier[] = [
  {
    id: 'tier-general',
    name: 'ENTRADA GENERAL (1 DÍA)',
    badge: 'PASE DIARIO · CONFIGURABLE',
    priceDisplay: 'Tarifa Oficial [Configurable]',
    validityDate: 'Válida para 1 día seleccionado (Viernes, Sábado o Domingo)',
    availabilityStatus: 'Estado conectado a proveedor oficial de ticketing',
    accent: 'blue',
    conditions: 'Acceso general para la jornada seleccionada según condiciones oficiales del organizador.',
    benefits: [
      'Acceso a todas las zonas temáticas y exposiciones del recinto',
      'Acceso a paneles y actividades de entrada libre hasta completar aforo',
      'Acceso a Artist Alley, Collectors Area y Gaming Arena',
    ],
  },
  {
    id: 'tier-weekend',
    name: 'ABONO FIN DE SEMANA (3 DÍAS)',
    badge: 'OPCIÓN RECOMENDADA · 3 JORNADAS',
    priceDisplay: 'Tarifa Abono [Configurable]',
    validityDate: 'Válida para Viernes, Sábado y Domingo',
    availabilityStatus: 'Estado conectado a proveedor oficial de ticketing',
    isRecommended: true,
    accent: 'yellow',
    conditions: 'Pulsera o acreditación personal e intransferible para las tres jornadas completas del evento.',
    benefits: [
      'Acceso completo durante los 3 días del festival (Viernes, Sábado y Domingo)',
      'Libertad para organizar tu agenda completa de paneles, torneos y concursos',
      'Acceso a todas las áreas expositivas, escenarios y Artist Alley',
      'Condiciones y ventajas oficiales configurables según el proveedor de ticketing',
    ],
  },
  {
    id: 'tier-vip',
    name: 'ENTRADA VIP MULTIVERSE',
    badge: 'CUPOS LIMITADOS · CONFIGURABLE',
    priceDisplay: 'Tarifa VIP [Configurable]',
    validityDate: 'Validez según modalidad VIP oficial del evento',
    availabilityStatus: 'Aforo sujeto a disponibilidad en ticketera oficial',
    accent: 'purple',
    conditions: 'Modalidad sujeta a los términos y beneficios oficiales publicados por la organización.',
    benefits: [
      'Acceso al evento según las condiciones de la modalidad VIP oficial',
      'Carril de acceso o acreditación específica (configurable según recinto)',
      'Beneficios adicionales o pack de bienvenida definidos oficialmente por el organizador',
    ],
  },
  {
    id: 'tier-pack',
    name: 'PACK ESPECIAL / GRUPOS & FAMILIAS',
    badge: 'MODALIDAD ESPECIAL · CONFIGURABLE',
    priceDisplay: 'Tarifa Pack [Configurable]',
    validityDate: 'Según modalidad familiar o grupal oficial',
    availabilityStatus: 'Consultar condiciones en plataforma de entradas',
    accent: 'pink',
    conditions: 'Aplicable conforme a las bases de edad y número de asistentes del proveedor oficial.',
    benefits: [
      'Diseñado para grupos de amigos o familias que asisten juntos al evento',
      'Acceso completo a zonas generales y actividades familiares',
      'Condiciones específicas configurables en la pasarela oficial de ticketing',
    ],
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-1',
    category: 'General',
    question: '¿Dónde se celebra el evento?',
    answer:
      '[Respuesta oficial editable]: El evento se celebra en el recinto ferial oficial configurado por la organización. En la sección "Cómo llegar" encontrarás la dirección exacta, accesos por transporte público y plano del recinto una vez confirmados por el organizador.',
  },
  {
    id: 'faq-2',
    category: 'Entradas',
    question: '¿Qué incluye la entrada?',
    answer:
      '[Respuesta oficial editable]: La entrada general permite el acceso al recinto, zonas temáticas (Comic Zone, Manga & Anime, Gaming Arena, Artist Alley, Collectors Area), exposiciones y actividades de acceso libre hasta completar el aforo de cada sala.',
  },
  {
    id: 'faq-3',
    category: 'Entradas',
    question: '¿Hay entradas para un solo día?',
    answer:
      '[Respuesta oficial editable]: Sí, el sistema de ticketing contempla tanto entradas de día individual (Viernes, Sábado o Domingo) como abonos para todo el fin de semana.',
  },
  {
    id: 'faq-4',
    category: 'General',
    question: '¿Pueden asistir menores?',
    answer:
      '[Respuesta oficial editable]: Sí, es un evento abierto a todos los públicos. Las condiciones de acceso y acompañamiento para menores de edad se rigen por la normativa oficial del recinto y las bases publicadas en la ticketera oficial.',
  },
  {
    id: 'faq-5',
    category: 'Cosplay',
    question: '¿Cómo puedo participar en cosplay?',
    answer:
      '[Respuesta oficial editable]: Puedes inscribirte en las distintas categorías del Cosplay Contest a través del formulario oficial de la sección Cosplay Experience, adjuntando tus referencias de personaje y audio o vídeo según las bases.',
  },
  {
    id: 'faq-6',
    category: 'Cosplay',
    question: '¿Puedo acudir disfrazado?',
    answer:
      '[Respuesta oficial editable]: ¡Por supuesto! Todos los asistentes pueden acudir con su cosplay. Por motivos de seguridad del recinto, únicamente se revisarán las réplicas o props en el control de acceso conforme a la normativa de seguridad vigente.',
  },
  {
    id: 'faq-7',
    category: 'Expositores & Recinto',
    question: '¿Cómo puedo ser expositor?',
    answer:
      '[Respuesta oficial editable]: Las editoriales, tiendas, marcas y creadores de Artist Alley pueden enviar su solicitud mediante el botón "Solicitar Stand / Mesa" en la sección de Expositores para recibir el dossier técnico oficial.',
  },
  {
    id: 'faq-8',
    category: 'Expositores & Recinto',
    question: '¿Hay aparcamiento?',
    answer:
      '[Respuesta oficial editable]: Las indicaciones sobre plazas de aparcamiento del recinto ferial, tarifas y zonas de estacionamiento cercanas se actualizan en la ficha oficial de Ubicación y Movilidad.',
  },
  {
    id: 'faq-9',
    category: 'Expositores & Recinto',
    question: '¿El recinto es accesible?',
    answer:
      '[Respuesta oficial editable]: El diseño del evento contempla accesos adaptados para personas con movilidad reducida (PMR), pasillos amplios y espacios reservados en los escenarios principales conforme a las características oficiales del recinto.',
  },
];

