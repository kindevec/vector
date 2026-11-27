export type RoutePath = '/' | '/la-firma' | '/consultoria' | '/articulos' | '/contacto';

export interface NavRouteItem {
  path: RoutePath;
  label: string;
  shortLabel: string;
}

export interface ImpactMetric {
  id: string;
  prefix: string;
  target: number;
  suffix: string;
  label: string;
}

export interface ConsultingLinePreview {
  id: 'estrategia' | 'operaciones' | 'innovacion';
  title: string;
  description: string;
  deliverables: string[];
  leadPartner: string;
  outcomeMetric: string;
}

export interface FoundingPartner {
  id: string;
  name: string;
  role: string;
  specialty: string;
  badge?: string;
  quoteOrBio: string;
  isQuote?: boolean;
  experience: string;
  experienceYears: number;
  imageUrl: string;
  fullBio: string[];
  credentials: string[];
  keyMandates: string[];
  consultingLine: string;
}

export interface MethodologyPhase {
  id: string;
  phaseLabel: string;
  timeframe: string;
  title: string;
  summary: string;
  deliverables: string[];
  exitCriteria: string;
}

export interface EthicalPillar {
  id: string;
  title: string;
  subtitle: string;
  description: string;
}

export interface ArticlePreview {
  id: string;
  slug: string;
  category: string;
  readTime: string;
  publishedAt: string;
  title: string;
  excerpt: string;
  impactTag: string;
  author: string;
}

export interface ExecutiveTestimonial {
  id: string;
  quote: string;
  authorName: string;
  role: string;
  organization: string;
  sector: string;
  outcome: string;
}

export const CORPORATE_CONTACT = {
  brandName: 'VECTOR',
  managingPartner: 'Gabriela Barragán',
  // Placeholder del número oficial de WhatsApp de VECTOR (reemplazar al publicar en producción)
  whatsappPhone: '593999999999',
  email: 'contacto@vectorconsultoria.com',
  phoneDisplay: '+593 99 999 9999',
  officeAddress: 'Torre Corporativa Financiera, Piso 14 · Oficina Ejecutiva',
  cityAndModality: 'Quito, Ecuador · Modalidad presencial en directorio y remota regional',
  executiveHours: 'Lunes a Viernes · 08:30 – 18:00',
  kindevUrl: 'https://www.kindevsas.com/',
} as const;

export const HERO_MEDIA = {
  skylineBackdrop:
    'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1600&q=85',
  strategySession:
    'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=800&q=80',
  governanceMeeting:
    'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&w=800&q=80',
  gabrielaPortrait: '/assets/aistudio/gabriela-barragan-1280.webp',
  financialDistrict:
    'https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?auto=format&fit=crop&w=900&q=80',
  boardroom:
    'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&w=1200&q=85',
} as const;

export const NAVIGATION_ITEMS: NavRouteItem[] = [
  { path: '/', label: 'Inicio', shortLabel: 'Inicio' },
  { path: '/la-firma', label: 'La Firma', shortLabel: 'La Firma' },
  { path: '/consultoria', label: 'Consultoría', shortLabel: 'Consultoría' },
  { path: '/articulos', label: 'Artículos', shortLabel: 'Artículos' },
  { path: '/contacto', label: 'Contacto', shortLabel: 'Contacto' },
];

export const IMPACT_METRICS: ImpactMetric[] = [
  {
    id: 'companies',
    prefix: '+',
    target: 150,
    suffix: '',
    label: 'Empresas Transformadas',
  },
  {
    id: 'ebitda-value',
    prefix: '+$',
    target: 520,
    suffix: 'M',
    label: 'Valor Generado para Clientes',
  },
  {
    id: 'sectors',
    prefix: '',
    target: 12,
    suffix: '+',
    label: 'Sectores Industriales Clave',
  },
  {
    id: 'retention',
    prefix: '',
    target: 96,
    suffix: '%',
    label: 'Retención de Clientes B2B',
  },
];

export const CONSULTING_LINES: ConsultingLinePreview[] = [
  {
    id: 'estrategia',
    title: 'Estrategia & Gobierno',
    description:
      'Modelos de negocio, expansión corporativa, asesoría estratégica y gobernanza para directivos y juntas directivas.',
    deliverables: [
      'Plan Estratégico 3–5 años con modelado financiero de escenarios.',
      'Protocolos de Gobierno Corporativo y Comités de Directorio.',
      'Estructuración de expansión comercial y alianzas estratégicas B2B.',
    ],
    leadPartner: 'Gabriela Barragán',
    outcomeMetric: '+35% Claridad y Velocidad Decisoria',
  },
  {
    id: 'operaciones',
    title: 'Eficiencia Operacional',
    description:
      'Reingeniería de procesos críticos, optimización de costos, tableros de KPIs ejecutivos y excelencia en la cadena de valor.',
    deliverables: [
      'Diagnóstico integral de procesos críticos y fugas de rentabilidad.',
      'Reingeniería de cadena de valor, compras y productividad.',
      'Tablero Ejecutivo (KPIs y OKRs) con gobernanza semanal.',
    ],
    leadPartner: 'Carlos Mendoza',
    outcomeMetric: '+42% Eficiencia Operativa Promedio',
  },
  {
    id: 'innovacion',
    title: 'Transformación & Tecnología',
    description:
      'Automatización inteligente, analítica avanzada de datos, innovación corporativa y adopción tecnológica orientada a rentabilidad.',
    deliverables: [
      'Hoja de ruta de transformación digital priorizada por ROI.',
      'Automatización de flujos administrativos y financieros.',
      'Arquitectura de inteligencia de negocios (BI) en tiempo real.',
    ],
    leadPartner: 'Elena Valenzuela',
    outcomeMetric: '3.4x Retorno sobre Inversión Digital',
  },
];

export const FOUNDING_PARTNERS: FoundingPartner[] = [
  {
    id: 'gabriela',
    name: 'Gabriela Barragán',
    role: 'Socia Directora · Estrategia Corporativa y Gobierno Empresarial',
    specialty: 'Liderazgo Ejecutivo, Visión Comercial y Transformación Organizacional',
    badge: 'Socia Directora',
    quoteOrBio:
      '“Guiamos el rumbo de organizaciones líderes integrando rigor corporativo, visión estratégica y gobierno sostenible.”',
    isQuote: true,
    experience: '+18 años trayectoria',
    experienceYears: 18,
    imageUrl: '/assets/aistudio/gabriela-barragan-1280.webp',
    consultingLine: 'Estrategia & Gobierno',
    fullBio: [
      'Gabriela Barragán lidera la práctica de Estrategia Corporativa y Gobierno Empresarial de VECTOR. Durante casi dos décadas ha asesorado directamente a presidentes ejecutivos, directorios y grupos empresariales familiares en procesos de expansión regional, reestructuración societaria y aceleración comercial.',
      'Su enfoque combina criterio financiero y claridad jurídica-corporativa con una ejecución pragmática en mesa directiva, logrando que las decisiones estratégicas se traduzcan en alineación gerencial y crecimiento rentable.',
    ],
    credentials: [
      'MBA en Dirección Estratégica Corporativa y Alta Gerencia',
      'Miembro independiente y asesora de juntas directivas en grupos industriales',
      'Especialista en protocolos familiares, sucesión directiva y gobierno B2B',
    ],
    keyMandates: [
      'Reestructuración de gobierno corporativo y crecimiento +43% EBITDA en grupo industrial regional',
      'Diseño de estrategia de expansión comercial a tres mercados andinos para holding exportador',
      'Alineación de comité ejecutivo y plan quinquenal en corporación de servicios B2B',
    ],
  },
  {
    id: 'carlos',
    name: 'Carlos Mendoza',
    role: 'Socio de Eficiencia Operacional y Cadena de Valor',
    specialty: 'Procesos Críticos, Productividad, KPIs y Control Financiero',
    quoteOrBio:
      'Especialista en reingeniería de procesos, arquitectura de costos y escalamiento de márgenes EBITDA en grupos industriales y de servicios.',
    experience: '+16 años trayectoria',
    experienceYears: 16,
    imageUrl:
      'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=800&q=85',
    consultingLine: 'Eficiencia Operacional',
    fullBio: [
      'Carlos Mendoza dirige la práctica de Eficiencia Operacional y Cadena de Valor. Cuenta con amplia trayectoria liderando reingenierías de procesos, optimización de capital de trabajo y programas de reducción de costos estructurales en manufactura, logística y distribución.',
      'Su sello de trabajo radica en bajar los acuerdos del directorio al piso operativo mediante rutinas de control financiero, indicadores semanales y disciplina de ejecución con las gerencias de área.',
    ],
    credentials: [
      'Ingeniero Industrial con Maestría en Finanzas Corporativas y Operaciones',
      'Certificación internacional en Lean Six Sigma Black Belt & Supply Chain',
      'Ex Director Regional de Operaciones en consorcio logístico multinacional',
    ],
    keyMandates: [
      'Reducción del 28% en costos operativos unitarios en red logística nacional',
      'Liberación de $14M en capital de trabajo mediante rediseño de compras e inventarios',
      'Implantación de sistema de control presupuestario y KPIs de planta en 90 días',
    ],
  },
  {
    id: 'elena',
    name: 'Elena Valenzuela',
    role: 'Socia de Innovación, Tecnología y Datos',
    specialty: 'Transformación Digital, Automatización e Inteligencia de Negocio',
    quoteOrBio:
      'Líder en transformación digital B2B, analítica ejecutiva de datos y modernización tecnológica orientada a ventaja competitiva.',
    experience: '+15 años trayectoria',
    experienceYears: 15,
    imageUrl:
      'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=800&q=85',
    consultingLine: 'Transformación & Tecnología',
    fullBio: [
      'Elena Valenzuela encabeza el área de Innovación, Tecnología y Datos en VECTOR. Su foco es asegurar que cada inversión tecnológica responda a un caso de negocio claro, eliminando fricciones operativas y dotando a la alta dirección de visibilidad en tiempo real.',
      'Ha conducido proyectos de arquitectura de inteligencia de negocios (BI), automatización de flujos financieros-comerciales y adopción de analítica avanzada en organizaciones medianas y grandes.',
    ],
    credentials: [
      'M.Sc. en Sistemas de Información Gerencial y Analítica de Negocios',
      'Especialización ejecutiva en Arquitectura Digital y Automatización Empresarial',
      'Directora de programas de modernización ERP y gobierno del dato en Latam',
    ],
    keyMandates: [
      'Reducción del 62% en tiempos de cierre contable y reportería de directorio vía BI unificado',
      'Automatización integral de ciclo orden-a-cobro en distribuidora B2B multisede',
      'Hoja de ruta tecnológica con retorno verificado de 3.4x en primer año operativo',
    ],
  },
];

export const VECTOR_METHODOLOGY_PHASES: MethodologyPhase[] = [
  {
    id: 'fase-1',
    phaseLabel: 'Fase 1',
    timeframe: 'Semanas 1 – 3',
    title: 'Diagnóstico Ejecutivo y Levantamiento de Línea Base',
    summary:
      'Radiografía objetiva de rentabilidad, flujo operativo, arquitectura tecnológica y gobernanza para identificar dónde se crea y dónde se fuga valor.',
    deliverables: [
      'Entrevistas confidenciales con socios, gerencia general y líderes clave',
      'Auditoría de márgenes por línea de negocio y mapa de fricciones operativas',
      'Informe de Línea Base con brechas cuantificadas frente a estándares del sector',
    ],
    exitCriteria: 'Validación ejecutiva con el directorio sobre el diagnóstico integral.',
  },
  {
    id: 'fase-2',
    phaseLabel: 'Fase 2',
    timeframe: 'Semanas 4 – 6',
    title: 'Diseño de Arquitectura Estratégica y Plan de Choque',
    summary:
      'Definición del mapa estratégico, iniciativas de captura rápida de caja (Quick Wins) y rediseño de estructura para sostener la rentabilidad.',
    deliverables: [
      'Plan de Choque 90 días enfocado en liquidez, costos y productividad',
      'Arquitectura de comités directivos, roles críticos y matriz de decisiones',
      'Caso financiero proyectado con hitos, responsables y presupuesto asignado',
    ],
    exitCriteria: 'Aprobación de hoja de ruta priorizada por impacto en EBITDA.',
  },
  {
    id: 'fase-3',
    phaseLabel: 'Fase 3',
    timeframe: 'Meses 2 – 6',
    title: 'Implementación Acompañada y Transferencia al Equipo',
    summary:
      'Ejecución hombro a hombro con la organización para desplegar procesos, automatizaciones y rutinas gerenciales asegurando adopción real.',
    deliverables: [
      'Puesta en marcha de procesos rediseñados y flujos digitales automatizados',
      'Sesiones semanales de desbloqueo con gerencias comerciales, financieras y operativas',
      'Capacitación práctica y transferencia documental al talento interno',
    ],
    exitCriteria: 'Procesos críticos operando bajo nueva disciplina sin fricción.',
  },
  {
    id: 'fase-4',
    phaseLabel: 'Fase 4',
    timeframe: 'Meses 6 – 12',
    title: 'Gobierno por KPIs, Calibración y Escalamiento',
    summary:
      'Consolidación de tableros de dirección, auditoría trimestral de resultados y autonomía completa de la empresa para escalar.',
    deliverables: [
      'Tablero único de dirección (KPIs y OKRs) conectado a fuentes financieras reales',
      'Rituales de comité ejecutivo y tablero de alertas tempranas de desviación',
      'Cierre de mandato con balance de ROI capturado y hoja de escala autónoma',
    ],
    exitCriteria: 'Autonomía directiva validada con resultados financieros auditados.',
  },
];

export const ETHICAL_PILLARS: EthicalPillar[] = [
  {
    id: 'nda',
    title: 'Confidencialidad NDA',
    subtitle: 'Reserva absoluta desde el día cero',
    description:
      'Toda conversación, estado financiero, estructura societaria o hallazgo operativo queda protegido bajo estrictos acuerdos de confidencialidad y protocolos seguros de manejo documental.',
  },
  {
    id: 'roi',
    title: 'Enfoque en ROI Medible',
    subtitle: 'Disciplina financiera por encima del discurso',
    description:
      'No entregamos diagnósticos encuadernados sin ejecución. Cada recomendación se vincula a métricas concretas de margen EBITDA, flujo de caja libre, costos o velocidad de ciclo.',
  },
  {
    id: 'transferencia',
    title: 'Transferencia de Capacidades Internas',
    subtitle: 'Autonomía para su equipo directivo',
    description:
      'Formamos a sus gerentes y mandos medios durante la implementación para que la metodología, los procesos y los tableros permanezcan vivos dentro de la empresa tras nuestra salida.',
  },
  {
    id: 'socios',
    title: 'Acompañamiento Directo de Socios',
    subtitle: 'Criterio sénior sin delegación',
    description:
      'Los tres socios fundadores lideran personalmente los comités estratégicos, las sesiones con directorio y la supervisión crítica de cada mandato de transformación.',
  },
];

export const FEATURED_ARTICLES: ArticlePreview[] = [
  {
    id: 'art-1',
    slug: 'gobierno-corporativo-empresas-familiares',
    category: 'Estrategia',
    readTime: '7 min lectura',
    publishedAt: 'Noviembre 2026',
    title: 'Gobierno corporativo en empresas familiares en crecimiento',
    excerpt:
      'Cómo institucionalizar decisiones directivas, separar la propiedad de la gestión ejecutiva y blindar la rentabilidad al escalar.',
    impactTag: 'Caso Industrial · +43% EBITDA en 14 meses',
    author: 'Gabriela Barragán',
  },
  {
    id: 'art-2',
    slug: 'reducir-tiempos-muertos-empresas-distribucion',
    category: 'Casos de Éxito',
    readTime: '6 min lectura',
    publishedAt: 'Noviembre 2026',
    title:
      'Cómo reducir un 22% los tiempos muertos operativos en empresas de distribución',
    excerpt:
      'Intervención real en centro multi-bodega: rediseño de ventanas de despacho, ruteo dinámico y disciplina de piso.',
    impactTag: 'Caso Distribución · -22% tiempos muertos',
    author: 'Carlos Mendoza',
  },
  {
    id: 'art-3',
    slug: 'del-excel-aislado-telemetria-gerencial-tiempo-real',
    category: 'Innovación y Tecnología',
    readTime: '6 min lectura',
    publishedAt: 'Octubre 2026',
    title: 'Del Excel aislado a la telemetría gerencial en tiempo real',
    excerpt:
      'Cómo integrar datos comerciales, financieros y operativos en un tablero único de verdad para comités semanales.',
    impactTag: 'Caso Retail B2B · Cierres -62% más rápidos',
    author: 'Elena Valenzuela',
  },
];

export const EXECUTIVE_TESTIMONIALS: ExecutiveTestimonial[] = [
  {
    id: 'test-1',
    quote:
      'La intervención de VECTOR redefinió nuestra gobernanza y estructura operativa, acelerando el EBITDA en un 43%.',
    authorName: 'Director General',
    role: 'Dirección General',
    organization: 'Grupo Industrial Continental',
    sector: 'Manufactura & Distribución',
    outcome: '+43% EBITDA',
  },
  {
    id: 'test-2',
    quote:
      'Gabriela Barragán y su equipo lograron alinear a nuestro directorio en 60 días y estructurar nuestra expansión a tres nuevos mercados.',
    authorName: 'Presidente Ejecutivo',
    role: 'Presidencia',
    organization: 'Holding Agroexportador del Pacífico',
    sector: 'Agroindustria B2B',
    outcome: '3 nuevos mercados',
  },
  {
    id: 'test-3',
    quote:
      'Combinan visión estratégica de alto nivel con ejecución impecable en piso. Redujimos costos operativos un 28% sin frenar el crecimiento.',
    authorName: 'CFO Corporativo',
    role: 'Dirección Financiera',
    organization: 'Consorcio Logístico Andino',
    sector: 'Logística & Cadena de Suministro',
    outcome: '-28% costos operativos',
  },
];
