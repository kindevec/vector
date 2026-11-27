export interface DiagnosticRequestInput {
  fullName: string;
  role: string;
  company: string;
  email: string;
  consultingLine: string;
  notes?: string;
  honeypot?: string;
}

export interface DiagnosticValidationResult {
  valid: boolean;
  errors: Partial<Record<keyof DiagnosticRequestInput, string>>;
}

export function validateDiagnosticForm(
  input: DiagnosticRequestInput
): DiagnosticValidationResult {
  const errors: Partial<Record<keyof DiagnosticRequestInput, string>> = {};

  if (input.honeypot && input.honeypot.trim().length > 0) {
    return { valid: false, errors: { fullName: 'Solicitud rechazada por validación.' } };
  }

  if (!input.fullName.trim() || input.fullName.trim().length < 2) {
    errors.fullName = 'Ingrese su nombre completo.';
  }

  if (!input.role.trim() || input.role.trim().length < 2) {
    errors.role = 'Indique su cargo o posición directiva.';
  }

  if (!input.company.trim() || input.company.trim().length < 2) {
    errors.company = 'Ingrese el nombre de su empresa u organización.';
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(input.email.trim())) {
    errors.email = 'Ingrese un correo corporativo válido.';
  }

  if (!input.consultingLine.trim()) {
    errors.consultingLine = 'Seleccione una línea de consultoría.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function buildWhatsAppUrl(
  phoneDigits: string,
  params: {
    serviceName: string;
    senderName?: string;
    company?: string;
    role?: string;
  }
): string {
  const cleanPhone = phoneDigits.replace(/\D/g, '');
  const lines = [
    `Hola equipo VECTOR 👋`,
    `Deseo solicitar información sobre: *${params.serviceName}* 📊`,
  ];

  if (params.senderName || params.company) {
    const identity = [params.senderName, params.role, params.company]
      .filter(Boolean)
      .join(' · ');
    lines.push(`Contacto: ${identity} 🏢`);
  }

  lines.push(`Agradezco coordinar una sesión de diagnóstico ejecutivo.`);

  const encoded = encodeURIComponent(lines.join('\n'));
  return `https://wa.me/${cleanPhone}?text=${encoded}`;
}

export function stepCarouselIndex(
  currentIndex: number,
  direction: 'prev' | 'next',
  totalItems: number
): number {
  if (totalItems <= 0) return 0;
  const normalized = ((currentIndex % totalItems) + totalItems) % totalItems;
  if (direction === 'next') {
    return (normalized + 1) % totalItems;
  }
  return (normalized - 1 + totalItems) % totalItems;
}

export function easeOutCubicValue(progress: number, target: number): number {
  const clamped = Math.max(0, Math.min(1, progress));
  const eased = 1 - Math.pow(1 - clamped, 3);
  return Math.round(eased * target);
}

export function resolveConsultingLineId(
  param: string | null | undefined
): 'estrategia' | 'operaciones' | 'innovacion' {
  const normalized = (param ?? '').trim().toLowerCase();
  if (normalized === 'operaciones' || normalized === 'eficiencia') {
    return 'operaciones';
  }
  if (normalized === 'innovacion' || normalized === 'tecnologia') {
    return 'innovacion';
  }
  return 'estrategia';
}

export function normalizeSearchText(text: string): string {
  return text
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();
}

export interface SearchableArticle {
  category: string;
  title: string;
  excerpt: string;
  author: string;
  impactTag: string;
  tags: string[];
}

export function filterArticles<T extends SearchableArticle>(
  articles: T[],
  category: string,
  query: string
): T[] {
  const normalizedCategory = category.trim();
  const normalizedQuery = normalizeSearchText(query);

  return articles.filter((article) => {
    const matchesCategory =
      normalizedCategory === 'Todos' || article.category === normalizedCategory;
    if (!matchesCategory) return false;

    if (!normalizedQuery) return true;

    const haystack = normalizeSearchText(
      [
        article.title,
        article.excerpt,
        article.author,
        article.impactTag,
        article.category,
        ...article.tags,
      ].join(' ')
    );

    return haystack.includes(normalizedQuery);
  });
}

export type ContactInterestLine =
  | 'Estrategia'
  | 'Operaciones'
  | 'Innovación y Tecnología'
  | 'Diagnóstico Integral';

export interface ContactFormInput {
  nameAndRole: string;
  company: string;
  email: string;
  phone: string;
  interestLine: ContactInterestLine;
  message: string;
  honeypot?: string;
}

export interface ContactValidationResult {
  valid: boolean;
  errors: Partial<Record<keyof ContactFormInput, string>>;
}

export function resolveContactInterestLine(
  param: string | null | undefined
): ContactInterestLine {
  const norm = normalizeSearchText(param ?? '');
  if (norm.includes('operacion') || norm.includes('eficiencia')) {
    return 'Operaciones';
  }
  if (norm.includes('innovacion') || norm.includes('tecnologia')) {
    return 'Innovación y Tecnología';
  }
  if (norm.includes('estrategia') || norm.includes('gobierno')) {
    return 'Estrategia';
  }
  return 'Diagnóstico Integral';
}

export function validateContactForm(
  input: ContactFormInput
): ContactValidationResult {
  const errors: Partial<Record<keyof ContactFormInput, string>> = {};

  if (input.honeypot && input.honeypot.trim().length > 0) {
    return {
      valid: false,
      errors: { nameAndRole: 'Solicitud rechazada por validación anti-spam.' },
    };
  }

  if (!input.nameAndRole.trim() || input.nameAndRole.trim().length < 3) {
    errors.nameAndRole = 'Ingrese su nombre completo y cargo directivo.';
  }

  if (!input.company.trim() || input.company.trim().length < 2) {
    errors.company = 'Ingrese el nombre de su empresa u organización.';
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(input.email.trim())) {
    errors.email = 'Ingrese un correo corporativo válido.';
  }

  const phoneDigits = input.phone.replace(/\D/g, '');
  if (phoneDigits.length < 7) {
    errors.phone = 'Ingrese un número de teléfono o WhatsApp válido.';
  }

  if (!input.interestLine.trim()) {
    errors.interestLine = 'Seleccione una línea de interés.';
  }

  if (!input.message.trim() || input.message.trim().length < 8) {
    errors.message = 'Describa brevemente su objetivo o requerimiento (mín. 8 caracteres).';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function buildContactWhatsAppUrl(
  phoneDigits: string,
  payload: ContactFormInput
): string {
  const cleanPhone = phoneDigits.replace(/\D/g, '');
  const lines = [
    `Hola equipo VECTOR 👋`,
    `Solicito coordinar una sesión ejecutiva sobre: *${payload.interestLine}* 📊`,
    `• Ejecutivo: ${payload.nameAndRole.trim()}`,
    `• Empresa: ${payload.company.trim()} 🏢`,
    `• Correo: ${payload.email.trim()}`,
    `• Teléfono: ${payload.phone.trim()}`,
    `• Contexto: ${payload.message.trim()}`,
  ];
  return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(lines.join('\n'))}`;
}

export function resolveWhatsAppContext(
  pathname: string,
  search: string
): string {
  const params = new URLSearchParams(search);
  if (pathname.startsWith('/la-firma')) {
    return 'Reunión con Socios Fundadores y Metodología VECTOR';
  }
  if (pathname.startsWith('/consultoria')) {
    const line = params.get('linea');
    if (line === 'operaciones') return 'Eficiencia Operacional y Cadena de Valor';
    if (line === 'innovacion') return 'Innovación, Automatización y Analítica Gerencial';
    if (line === 'estrategia') return 'Estrategia Corporativa y Gobierno Empresarial';
    return 'Líneas de Consultoría B2B VECTOR';
  }
  if (pathname.startsWith('/articulos')) {
    return 'Insights B2B y Casos de Transformación VECTOR';
  }
  if (pathname.startsWith('/contacto')) {
    return 'Agenda Ejecutiva y Diagnóstico Confidencial B2B';
  }
  return 'Consultoría Estratégica y Diagnóstico Ejecutivo B2B';
}
