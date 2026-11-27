export type ArticleCategory =
  | 'Estrategia'
  | 'Operaciones'
  | 'Innovación y Tecnología'
  | 'Casos de Éxito';

export const ARTICLE_CATEGORIES: ('Todos' | ArticleCategory)[] = [
  'Todos',
  'Estrategia',
  'Operaciones',
  'Innovación y Tecnología',
  'Casos de Éxito',
];

export interface ArticleSection {
  id: string;
  heading: string;
  paragraphs: string[];
  highlightQuote?: string;
}

export interface ArticleMetric {
  value: string;
  label: string;
}

export interface ArticleFullEntry {
  id: string;
  slug: string;
  featured?: boolean;
  category: ArticleCategory;
  readTime: string;
  publishedAt: string;
  title: string;
  excerpt: string;
  impactTag: string;
  author: string;
  authorRole: string;
  authorImage: string;
  coverImage: string;
  coverAlt: string;
  tags: string[];
  metrics: ArticleMetric[];
  sections: ArticleSection[];
  recommendedLine: string;
}

export const ARTICLES_CATALOG: ArticleFullEntry[] = [
  {
    id: 'art-1',
    slug: 'gobierno-corporativo-empresas-familiares',
    featured: true,
    category: 'Estrategia',
    readTime: '7 min lectura',
    publishedAt: 'Noviembre 2026',
    title: 'Gobierno corporativo en empresas familiares en crecimiento',
    excerpt:
      'Cómo institucionalizar decisiones directivas, separar la propiedad de la gestión ejecutiva y blindar la rentabilidad al escalar más allá de la primera generación.',
    impactTag: 'Caso Industrial · +43% EBITDA en 14 meses',
    author: 'Gabriela Barragán',
    authorRole: 'Socia Directora · Estrategia y Gobierno',
    authorImage: '/assets/aistudio/gabriela-barragan-1280.webp',
    coverImage:
      'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&w=1200&q=85',
    coverAlt: 'Directorio ejecutivo analizando gobierno corporativo en sala de juntas',
    tags: ['Gobierno Corporativo', 'Empresas Familiares', 'Directorio', 'EBITDA'],
    metrics: [
      { value: '+43%', label: 'Expansión de margen EBITDA en 14 meses' },
      { value: '60 días', label: 'Alineación de directorio y comité ejecutivo' },
      { value: '100%', label: 'Trazabilidad de decisiones de inversión CapEx' },
    ],
    sections: [
      {
        id: 'seccion-1',
        heading: 'El punto de inflexión: cuando la intuición fundacional deja de escalar',
        paragraphs: [
          'En la mayoría de empresas familiares exitosas que superan los $15M en ventas anuales, el problema rara vez es comercial: es arquitectónico. Las mismas reglas informales que permitieron agilidad en los primeros diez años comienzan a generar superposición de funciones, decisiones emocionales y lentitud para evaluar nuevos negocios.',
          'Sin un directorio estructurado con reglas claras, los comités gerenciales se convierten en espacios de resolución operativa urgente, desplazando la conversación estratégica sobre rentabilidad de capital, sucesión ejecutiva y expansión territorial.',
        ],
        highlightQuote:
          'Institucionalizar una empresa familiar no significa volverla burocrática; significa proteger el patrimonio y darle velocidad segura a la toma de decisiones.',
      },
      {
        id: 'seccion-2',
        heading: 'Tres pilares de arquitectura societaria y ejecutiva',
        paragraphs: [
          'La transición ordenada exige separar tres conversaciones que suelen mezclarse: la asamblea de accionistas (rentabilidad y riesgo patrimonial), el directorio (estrategia, presupuesto y control al CEO) y el comité ejecutivo (ejecución comercial y operativa).',
          'En los mandatos acompañados por VECTOR implementamos una matriz formal de atribuciones, calendarios trimestrales de rendición de cuentas y criterios objetivos de evaluación para directivos familiares y externos.',
        ],
      },
      {
        id: 'seccion-3',
        heading: 'Impacto verificable en flujo de caja y valoración',
        paragraphs: [
          'Cuando el directorio recibe reportes estandarizados de margen por unidad de negocio y retorno sobre capital invertido, cesa la dispersión de proyectos personales. En nuestro mandato industrial más reciente, reordenar las líneas de negocio bajo comité permitió elevar el EBITDA en un 43% en 14 meses.',
        ],
      },
    ],
    recommendedLine: 'Estrategia & Gobierno',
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
      'Estudio de intervención real en centro de distribución multi-bodega: rediseño de ventanas de despacho, ruteo dinámico y disciplina de piso.',
    impactTag: 'Caso Distribución · -22% tiempos muertos',
    author: 'Carlos Mendoza',
    authorRole: 'Socio · Eficiencia Operacional',
    authorImage:
      'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=800&q=85',
    coverImage:
      'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1200&q=80',
    coverAlt: 'Centro de distribución logístico optimizado de alta rotación',
    tags: ['Distribución', 'Logística', 'KPIs', 'Tiempos Muertos'],
    metrics: [
      { value: '-22%', label: 'Reducción en tiempos muertos de carga y despacho' },
      { value: '97.4%', label: 'Cumplimiento de entregas a tiempo (OTIF)' },
      { value: '90 días', label: 'Plazo desde diagnóstico hasta estabilización' },
    ],
    sections: [
      {
        id: 'seccion-1',
        heading: 'Diagnóstico en piso: dónde se perdía la capacidad instalada',
        paragraphs: [
          'El cliente —una distribuidora B2B con cuatro centros regionales y más de 4.200 SKUs activos— enfrentaba sobrecostos crónicos en horas extra de bodega y demoras en salida de flota. La percepción inicial atribuía el problema a falta de camiones.',
          'Al cronometrar la cadena completa durante dos semanas, descubrimos que el 68% de la demora ocurría antes de encender los motores: pedidos comerciales cerrados fuera de ventana, picking desordenado por falta de slotting ABC y cuellos de botella en facturación previa al despacho.',
        ],
        highlightQuote:
          'Antes de invertir un dólar en ampliar flota o bodega, el mayor retorno suele estar oculto en la sincronización entre ventas, picking y despacho.',
      },
      {
        id: 'seccion-2',
        heading: 'Intervención: ventanas de corte y slotting por rotación',
        paragraphs: [
          'Rediseñamos las reglas de corte comercial por zona geográfica, reubicamos el 20% de SKUs de mayor rotación junto a los andenes principales e implantamos una pizarra de control por turno con revisión cada cuatro horas.',
          'El cambio no requirió reemplazar el ERP existente, sino disciplinar la secuencia operativa y vincular los bonos de supervisión al índice OTIF y costo por bulto despachado.',
        ],
      },
      {
        id: 'seccion-3',
        heading: 'Resultados auditados al cierre del trimestre',
        paragraphs: [
          'En 90 días, los tiempos muertos bajaron un 22%, la flota redujo kilometraje improductivo y la empresa absorbió un crecimiento del 18% en volumen sin contratar vehículos adicionales.',
        ],
      },
    ],
    recommendedLine: 'Eficiencia Operacional',
  },
  {
    id: 'art-3',
    slug: 'del-excel-aislado-telemetria-gerencial-tiempo-real',
    category: 'Innovación y Tecnología',
    readTime: '6 min lectura',
    publishedAt: 'Octubre 2026',
    title: 'Del Excel aislado a la telemetría gerencial en tiempo real',
    excerpt:
      'Por qué los comités ejecutivos pierden velocidad al depender de cierres manuales el día 15 del mes y cómo construir un tablero único de verdad.',
    impactTag: 'Caso Retail B2B · Cierres -62% más rápidos',
    author: 'Elena Valenzuela',
    authorRole: 'Socia · Innovación, Tecnología y Datos',
    authorImage:
      'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=800&q=85',
    coverImage:
      'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80',
    coverAlt: 'Tablero ejecutivo de analítica financiera y telemetría gerencial',
    tags: ['Telemetría', 'BI Gerencial', 'Automatización', 'Datos'],
    metrics: [
      { value: '-62%', label: 'Reducción en tiempo de consolidación mensual' },
      { value: '1', label: 'Fuente única de verdad entre Finanzas y Ventas' },
      { value: '3.4x', label: 'Retorno verificado sobre inversión digital' },
    ],
    sections: [
      {
        id: 'seccion-1',
        heading: 'El costo oculto de debatir cifras en lugar de decisiones',
        paragraphs: [
          'En demasiadas juntas directivas se invierten los primeros cuarenta minutos discutiendo por qué el reporte de margen de Comercial no coincide con el cierre de Contabilidad. Esa fricción destruye la confianza en el dato y retrasa ajustes de precios o control de cartera.',
          'El problema no es la herramienta Excel como hoja de cálculo personal, sino usarla como base de datos corporativa y motor de consolidación multi-área.',
        ],
      },
      {
        id: 'seccion-2',
        heading: 'Arquitectura pragmática en cuatro capas',
        paragraphs: [
          'Nuestra metodología conecta las bases transaccionales actuales (ERP, CRM y extractos bancarios) hacia un modelo semántico único donde cada KPI tiene una fórmula auditada y aprobada por Gerencia Financiera.',
          'Así, el comité ejecutivo cuenta con visibilidad diaria de caja, rotación de inventarios, cartera vencida y margen neto por canal sin esperar al cierre contable tradicional.',
        ],
        highlightQuote:
          'La mejor inversión en analítica no es la más sofisticada visualmente, sino la que elimina tres versiones distintas del mismo número.',
      },
    ],
    recommendedLine: 'Transformación & Tecnología',
  },
  {
    id: 'art-4',
    slug: 'arquitectura-de-margenes-cadena-de-valor',
    category: 'Operaciones',
    readTime: '5 min lectura',
    publishedAt: 'Octubre 2026',
    title:
      'Dónde se fuga el margen operativo en empresas que superan los $20M en facturación',
    excerpt:
      'Análisis de los cinco cuellos de botella silenciosos en compras, inventarios y planificación financiera que erosionan el flujo de caja libre.',
    impactTag: 'Caso Logístico · -28% costo operativo unitario',
    author: 'Carlos Mendoza',
    authorRole: 'Socio · Eficiencia Operacional',
    authorImage:
      'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=800&q=85',
    coverImage:
      'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&w=1200&q=80',
    coverAlt: 'Equipo directivo revisando arquitectura de costos y márgenes',
    tags: ['Márgenes', 'Costos Ocultos', 'Cadena de Valor', 'Flujo de Caja'],
    metrics: [
      { value: '-28%', label: 'Reducción en costo operativo unitario' },
      { value: '$14M', label: 'Capital de trabajo liberado en inventario y cartera' },
      { value: '+5.8 pts', label: 'Mejora directa en margen operativo neto' },
    ],
    sections: [
      {
        id: 'seccion-1',
        heading: 'Facturar más no siempre significa generar más caja',
        paragraphs: [
          'Al escalar ventas por encima de los $20M, las empresas suelen absorber complejidad sin rediseñar su estructura de costos. Descuentos comerciales sin autorización escalonada, compras reactivas fuera de contrato y stock de baja rotación terminan consumiendo la utilidad generada por el crecimiento.',
        ],
      },
      {
        id: 'seccion-2',
        heading: 'Cinco fugas recurrentes que auditamos en cada diagnóstico',
        paragraphs: [
          '1) Compras fragmentadas sin consolidación trimestral; 2) Pricing estático frente a inflación logística; 3) Desviaciones de merma no costeadas; 4) Inventarios obsoletos reteniendo liquidez; y 5) Retrabajos administrativos entre servicio al cliente y facturación.',
          'Atacar estas cinco fugas bajo un tablero semanal de control permite recuperar entre 4 y 7 puntos de margen EBITDA sin despedir talento clave ni frenar la expansión comercial.',
        ],
      },
    ],
    recommendedLine: 'Eficiencia Operacional',
  },
  {
    id: 'art-5',
    slug: 'expansion-comercial-b2b-nuevos-mercados',
    category: 'Estrategia',
    readTime: '6 min lectura',
    publishedAt: 'Septiembre 2026',
    title: 'Expansión comercial B2B a nuevos mercados: matriz de entrada y control de capital',
    excerpt:
      'Criterios de directorio para evaluar alianzas, apertura de filiales o adquisición de cartera regional sin diluir la rentabilidad del negocio base.',
    impactTag: 'Caso Exportador · 3 mercados nuevos rentables',
    author: 'Gabriela Barragán',
    authorRole: 'Socia Directora · Estrategia y Gobierno',
    authorImage: '/assets/aistudio/gabriela-barragan-1280.webp',
    coverImage:
      'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80',
    coverAlt: 'Torre financiera simbolizando expansión regional corporativa',
    tags: ['Expansión Regional', 'B2B', 'Capital', 'Estrategia Comercial'],
    metrics: [
      { value: '3', label: 'Mercados andinos abiertos con punto de equilibrio < 11 meses' },
      { value: '+31%', label: 'Crecimiento de facturación B2B interanual' },
      { value: '100%', label: 'Disciplina de retorno sobre capital asignado' },
    ],
    sections: [
      {
        id: 'seccion-1',
        heading: 'Por qué fracasan las expansiones impulsadas solo por volumen',
        paragraphs: [
          'Entrar a una nueva geografía replicando exactamente el modelo operativo del país de origen suele disparar los costos fijos antes de validar la tracción comercial real. La disciplina ejecutiva exige probar la economía unitaria por etapas mediante hitos de liberación de capital.',
        ],
      },
      {
        id: 'seccion-2',
        heading: 'Gobierno por hitos y modelo de entrada ligero en activos',
        paragraphs: [
          'Estructuramos juntas de expansión con métricas claras de payback por plaza, socios distribuidores certificados y contratos B2B con niveles de servicio garantizados antes de comprometer infraestructura propia.',
        ],
      },
    ],
    recommendedLine: 'Estrategia & Gobierno',
  },
  {
    id: 'art-6',
    slug: 'automatizacion-orden-a-cobro-distribuidora-multisede',
    category: 'Casos de Éxito',
    readTime: '5 min lectura',
    publishedAt: 'Septiembre 2026',
    title:
      'Automatización del ciclo orden-a-cobro en distribuidora multisede: 3.4x ROI en 9 meses',
    excerpt:
      'Cómo integramos toma de pedidos B2B, validación crediticia automática y conciliación de cartera sin fricción para el equipo de ventas.',
    impactTag: 'Caso Multisede · -48% días de cartera vencida',
    author: 'Elena Valenzuela',
    authorRole: 'Socia · Innovación, Tecnología y Datos',
    authorImage:
      'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=800&q=85',
    coverImage:
      'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1200&q=80',
    coverAlt: 'Sesión ejecutiva de automatización tecnológica de procesos comerciales',
    tags: ['Automatización', 'Orden a Cobro', 'ROI Digital', 'Cartera'],
    metrics: [
      { value: '-48%', label: 'Reducción en días promedio de cartera vencida' },
      { value: '18h/sem', label: 'Ahorro operativo liberado por sede comercial' },
      { value: '3.4x', label: 'Retorno financiero verificado a 9 meses' },
    ],
    sections: [
      {
        id: 'seccion-1',
        heading: 'El cuello de botella oculto entre el pedido y la cobranza',
        paragraphs: [
          'En la operación analizada, cada vendedor enviaba órdenes por correo o mensajería, que luego eran digitadas manualmente por facturación y revisadas días después por crédito. Los errores de precio y notas de crédito superaban el 9% de las facturas emitidas.',
        ],
      },
      {
        id: 'seccion-2',
        heading: 'Flujo automatizado con reglas de negocio claras',
        paragraphs: [
          'En diez semanas desplegamos reglas automáticas de límite de crédito, validación de listas de precios B2B y conciliación bancaria asistida, reduciendo casi a cero las notas de crédito por error de digitación y acelerando el recaudo efectivo.',
        ],
      },
    ],
    recommendedLine: 'Transformación & Tecnología',
  },
];
