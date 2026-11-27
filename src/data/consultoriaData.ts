export type ConsultingLineId = 'estrategia' | 'operaciones' | 'innovacion';

export interface ConsultingLineDetail {
  id: ConsultingLineId;
  tabLabel: string;
  numberLabel: string;
  title: string;
  tagline: string;
  summary: string;
  leadPartner: string;
  leadPartnerRole: string;
  estimatedDuration: string;
  engagementModel: string;
  primaryMetric: string;
  primaryMetricLabel: string;
  challenges: {
    title: string;
    description: string;
  }[];
  deliverables: {
    name: string;
    detail: string;
  }[];
  whatsappServiceLabel: string;
}

export interface ExecutiveFaqItem {
  id: string;
  topic: string;
  question: string;
  answer: string;
}

export const CONSULTING_LINES_DETAIL: ConsultingLineDetail[] = [
  {
    id: 'estrategia',
    tabLabel: 'Estrategia Corporativa',
    numberLabel: 'Línea 01',
    title: 'Estrategia Corporativa y Gobierno Empresarial',
    tagline:
      'Planeación estratégica 360°, modelos de rentabilidad, gobierno corporativo y expansión comercial.',
    summary:
      'Acompañamos a juntas directivas, accionistas y gerencias generales a definir el rumbo competitivo de 3 a 5 años, ordenando la toma de decisiones directivas y alineando estructura financiera, comercial y societaria.',
    leadPartner: 'Gabriela Barragán',
    leadPartnerRole: 'Socia Directora · Estrategia y Gobierno',
    estimatedDuration: '10 a 16 semanas',
    engagementModel: 'Mandato de Directorio y Comité Ejecutivo',
    primaryMetric: '+35%',
    primaryMetricLabel: 'Velocidad decisoria y claridad estratégica',
    challenges: [
      {
        title: 'Crecimiento sin institucionalización',
        description:
          'Empresas que superaron su etapa fundacional pero siguen dependiendo de decisiones centralizadas sin comités ni reglas claras.',
      },
      {
        title: 'Pérdida de foco en líneas rentables',
        description:
          'Portafolios comerciales dispersos donde unidades deficitarias consumen capital de trabajo de los negocios núcleo.',
      },
      {
        title: 'Expansión comercial con riesgo desmedido',
        description:
          'Apertura de nuevos mercados, canales B2B o unidades de negocio sin modelado financiero de escenarios ni gobernanza.',
      },
      {
        title: 'Desalineación entre directorio y gerencia',
        description:
          'Brechas entre la visión de los socios propietarios y las prioridades operativas de los gerentes de primera línea.',
      },
    ],
    deliverables: [
      {
        name: 'Plan Estratégico 360° (3–5 Años)',
        detail:
          'Definición de ventajas competitivas, apuestas de crecimiento, metas financieras y hoja de ruta trimestral.',
      },
      {
        name: 'Modelo de Rentabilidad por Unidad y Cliente',
        detail:
          'Arquitectura de márgenes de contribución, pricing B2B y asignación disciplinada de capital.',
      },
      {
        name: 'Estatuto y Protocolo de Gobierno Corporativo',
        detail:
          'Reglas de directorio, matriz de atribuciones directivas, calendario de comités y protocolo familiar cuando aplica.',
      },
      {
        name: 'Plan de Expansión Comercial B2B',
        detail:
          'Estrategia de captura de cuentas clave, estructura de incentivos comerciales y cobertura territorial.',
      },
    ],
    whatsappServiceLabel: 'Estrategia Corporativa y Gobierno Empresarial',
  },
  {
    id: 'operaciones',
    tabLabel: 'Eficiencia Operacional',
    numberLabel: 'Línea 02',
    title: 'Eficiencia Operacional y Cadena de Valor',
    tagline:
      'Mapeo y rediseño de procesos críticos, reducción de costos ocultos, tableros de KPIs y optimización productiva.',
    summary:
      'Intervenimos directamente la operación para eliminar cuellos de botella, liberar capital de trabajo atrapado y construir rutinas semanales de control que eleven el margen EBITDA de manera sostenible.',
    leadPartner: 'Carlos Mendoza',
    leadPartnerRole: 'Socio · Eficiencia Operacional',
    estimatedDuration: '12 a 20 semanas',
    engagementModel: 'Intervención en Piso Operativo y Control Financiero',
    primaryMetric: '-24%',
    primaryMetricLabel: 'Reducción promedio en costos operativos unitarios',
    challenges: [
      {
        title: 'Fugas silenciosas de rentabilidad',
        description:
          'Sobrecostos ocultos en reprocesos, mermas, horas extra recurrentes y compras no consolidadas que erosionan el EBITDA.',
      },
      {
        title: 'Tiempos muertos y cuellos de botella logísticos',
        description:
          'Inventarios inmovilizados, quiebres de stock en productos de alta rotación y baja utilización de flota o planta.',
      },
      {
        title: 'Ausencia de estándares e indicadores reales',
        description:
          'Gerencias que operan por intuición sin visibilidad semanal de productividad, nivel de servicio OTIF ni costo por orden.',
      },
      {
        title: 'Desconexión entre operación y finanzas',
        description:
          'Presupuestos anuales que no dialogan con la capacidad real de planta, abastecimiento y despacho.',
      },
    ],
    deliverables: [
      {
        name: 'Blueprint Operativo de Procesos Críticos',
        detail:
          'Mapeo AS-IS / TO-BE de punta a punta (abastecimiento, producción, logística y servicio) con responsables y SLAs.',
      },
      {
        name: 'Matriz de KPIs Operativos y Tablero Semanal',
        detail:
          'Sistema jerárquico de indicadores desde el piso operativo hasta la gerencia general con umbrales de alerta.',
      },
      {
        name: 'Programa de Reducción de Costos Ocultos',
        detail:
          'Iniciativas de captura rápida (Quick Wins 90 días) en negociación con proveedores, inventarios y eficiencia de turno.',
      },
      {
        name: 'Manual de Rutinas Gerenciales (SOPs)',
        detail:
          'Protocolos operativos estandarizados y rituales diarios/semanales de seguimiento para sostener la productividad.',
      },
    ],
    whatsappServiceLabel: 'Eficiencia Operacional y Rediseño de Procesos',
  },
  {
    id: 'innovacion',
    tabLabel: 'Innovación y Tecnología',
    numberLabel: 'Línea 03',
    title: 'Innovación, Automatización y Analítica Gerencial',
    tagline:
      'Transformación digital pragmática, automatización de flujos, integración tecnológica y analítica para gerencia.',
    summary:
      'Convertimos la tecnología en palanca financiera real: sin proyectos interminables ni software sobredimensionado. Integramos sus sistemas actuales, automatizamos tareas repetitivas y entregamos telemetría ejecutiva en tiempo real.',
    leadPartner: 'Elena Valenzuela',
    leadPartnerRole: 'Socia · Innovación, Tecnología y Datos',
    estimatedDuration: '8 a 14 semanas',
    engagementModel: 'Arquitectura Digital & Despliegue por Sprints de ROI',
    primaryMetric: '3.4x',
    primaryMetricLabel: 'Retorno verificado sobre inversión tecnológica',
    challenges: [
      {
        title: 'Islas de Excel y reportes manuales tardíos',
        description:
          'Equipos administrativos invirtiendo días completos en consolidar hojas de cálculo propensas a error antes de cada comité.',
      },
      {
        title: 'Sistemas ERP/CRM desconectados',
        description:
          'Datos fragmentados entre facturación, inventario, ventas y tesorería que impiden ver la rentabilidad en tiempo real.',
      },
      {
        title: 'Inversiones tecnológicas sin retorno claro',
        description:
          'Licencias subutilizadas o desarrollos a medida sin adopción del equipo ni impacto verificable en costos o ventas.',
      },
      {
        title: 'Procesos administrativos manuales y lentos',
        description:
          'Aprobaciones, conciliaciones bancarias, cotizaciones y facturación frenadas por tareas repetitivas de bajo valor.',
      },
    ],
    deliverables: [
      {
        name: 'Hoja de Ruta Tecnológica Priorizada por ROI',
        detail:
          'Auditoría de arquitectura actual, selección agnóstica de herramientas y secuencia de implementación por impacto financiero.',
      },
      {
        name: 'Arquitectura de Telemetría y BI Gerencial',
        detail:
          'Tablero único de verdad conectado automáticamente a ERP, CRM y banca para decisiones directivas en tiempo real.',
      },
      {
        name: 'Automatización de Flujos Críticos B2B',
        detail:
          'Integración de ciclo orden-a-cobro, conciliación, reportería financiera y flujos comerciales sin reingreso manual.',
      },
      {
        name: 'Gobierno del Dato y Adopción del Equipo',
        detail:
          'Diccionario único de métricas, permisos por rol y entrenamiento práctico para garantizar uso continuo.',
      },
    ],
    whatsappServiceLabel: 'Innovación, Automatización y Analítica Gerencial',
  },
];

export const CONSULTING_FAQS: ExecutiveFaqItem[] = [
  {
    id: 'faq-roi',
    topic: 'Tiempos de retorno',
    question:
      '¿En cuánto tiempo comienza a verse un retorno financiero tangible tras iniciar con VECTOR?',
    answer:
      'Desde las primeras 4 a 6 semanas identificamos iniciativas de captura rápida (Quick Wins) enfocadas en liberar flujo de caja, corregir fugas de margen y eliminar costos ocultos. En promedio, los mandatos de transformación recuperan la inversión en honorarios dentro del primer trimestre operativo.',
  },
  {
    id: 'faq-nda',
    topic: 'Confidencialidad',
    question:
      '¿Cómo protegen la información financiera, societaria y estratégica de nuestra empresa?',
    answer:
      'Firmamos un Acuerdo Mutuo de Confidencialidad (NDA) desde la primera reunión exploratoria, antes de recibir estados financieros o métricas internas. Trabajamos en entornos documentales aislados con acceso restringido exclusivamente a los socios asignados al mandato.',
  },
  {
    id: 'faq-team',
    topic: 'Equipo interno',
    question:
      '¿Cuánto tiempo operativo requiere de nuestros gerentes y mandos medios?',
    answer:
      'Diseñamos la intervención para no paralizar la operación diaria. Requerimos entre 2 y 3 horas semanales de contrapartes clave en sesiones estructuradas de diagnóstico y desbloqueo, mientras nuestro equipo realiza el levantamiento técnico, modelado y preparación de entregables.',
  },
  {
    id: 'faq-fees',
    topic: 'Modalidad de honorarios',
    question:
      '¿Cómo estructuran los honorarios y las etapas de contratación?',
    answer:
      'Trabajamos bajo esquema modular transparente por fases: una tarifa fija acotada para el Diagnóstico Ejecutivo inicial y, posteriormente, propuestas por alcance cerrado o acompañamiento mensual con hitos verificables. En mandatos seleccionados incorporamos un componente variable ligado al cumplimiento de KPIs.',
  },
  {
    id: 'faq-scope',
    topic: 'Alcance y cobertura',
    question:
      '¿Atienden únicamente en oficina central o también operaciones con múltiples plantas y sedes?',
    answer:
      'Atendemos empresas B2B, grupos familiares e industrias con operación local o regional multi-sede. Combinamos presencia ejecutiva en directorio y planta operativa con comités híbridos de seguimiento para mantener ritmo continuo en todas las geografías del cliente.',
  },
];
