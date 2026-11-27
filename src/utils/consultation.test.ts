import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildContactWhatsAppUrl,
  buildWhatsAppUrl,
  easeOutCubicValue,
  filterArticles,
  resolveConsultingLineId,
  resolveContactInterestLine,
  resolveWhatsAppContext,
  stepCarouselIndex,
  validateContactForm,
  validateDiagnosticForm,
} from './consultation';

test('validateDiagnosticForm rejects empty fields and invalid emails', () => {
  const result = validateDiagnosticForm({
    fullName: '',
    role: 'G',
    company: '',
    email: 'not-an-email',
    consultingLine: '',
  });

  assert.equal(result.valid, false);
  assert.ok(result.errors.fullName);
  assert.ok(result.errors.role);
  assert.ok(result.errors.company);
  assert.ok(result.errors.email);
  assert.ok(result.errors.consultingLine);
});

test('validateDiagnosticForm rejects honeypot spam submissions', () => {
  const result = validateDiagnosticForm({
    fullName: 'Carlos Ruiz',
    role: 'Gerente General',
    company: 'Grupo Andes S.A.',
    email: 'cruiz@grupoandes.com',
    consultingLine: 'Estrategia & Gobierno Corporativo',
    honeypot: 'bot-filled',
  });

  assert.equal(result.valid, false);
});

test('validateDiagnosticForm accepts valid executive payload', () => {
  const result = validateDiagnosticForm({
    fullName: 'Mariana Torres',
    role: 'Directora Financiera',
    company: 'Industrias del Sur',
    email: 'mtorres@industriasdelsur.com',
    consultingLine: 'Eficiencia Operacional',
  });

  assert.equal(result.valid, true);
  assert.deepEqual(result.errors, {});
});

test('buildWhatsAppUrl generates properly encoded wa.me URL with service and details', () => {
  const url = buildWhatsAppUrl('+593 99 900 4800', {
    serviceName: 'Diagnóstico Ejecutivo 360°',
    senderName: 'Roberto Salazar',
    role: 'CEO',
    company: 'Corporación Andina',
  });

  assert.ok(url.startsWith('https://wa.me/593999004800?text='));
  const decoded = decodeURIComponent(url.split('text=')[1]);
  assert.ok(decoded.includes('Diagnóstico Ejecutivo 360°'));
  assert.ok(decoded.includes('Roberto Salazar · CEO · Corporación Andina'));
});

test('stepCarouselIndex wraps cleanly in both directions', () => {
  assert.equal(stepCarouselIndex(0, 'prev', 3), 2);
  assert.equal(stepCarouselIndex(2, 'next', 3), 0);
  assert.equal(stepCarouselIndex(1, 'next', 3), 2);
  assert.equal(stepCarouselIndex(0, 'next', 0), 0);
});

test('easeOutCubicValue clamps progress and hits exact target', () => {
  assert.equal(easeOutCubicValue(0, 150), 0);
  assert.equal(easeOutCubicValue(1, 150), 150);
  assert.equal(easeOutCubicValue(1.5, 520), 520);
  assert.ok(easeOutCubicValue(0.5, 100) > 50);
});

test('resolveConsultingLineId resolves query params with safe default', () => {
  assert.equal(resolveConsultingLineId('operaciones'), 'operaciones');
  assert.equal(resolveConsultingLineId('innovacion'), 'innovacion');
  assert.equal(resolveConsultingLineId('estrategia'), 'estrategia');
  assert.equal(resolveConsultingLineId('unknown'), 'estrategia');
  assert.equal(resolveConsultingLineId(null), 'estrategia');
});

test('filterArticles supports accent-insensitive search and category filtering', () => {
  const sample = [
    {
      category: 'Estrategia',
      title: 'Gobierno corporativo en empresas familiares',
      excerpt: 'Separar propiedad y gestión',
      author: 'Gabriela Barragán',
      impactTag: '+43% EBITDA',
      tags: ['Directorio'],
    },
    {
      category: 'Casos de Éxito',
      title: 'Cómo reducir un 22% los tiempos muertos en distribución',
      excerpt: 'Centro multi-bodega',
      author: 'Carlos Mendoza',
      impactTag: '-22% tiempos muertos',
      tags: ['Logística'],
    },
  ];

  assert.equal(filterArticles(sample, 'Todos', '').length, 2);
  assert.equal(filterArticles(sample, 'Estrategia', '').length, 1);
  assert.equal(filterArticles(sample, 'Todos', 'gestion').length, 1);
  assert.equal(filterArticles(sample, 'Casos de Éxito', 'logistica').length, 1);
  assert.equal(filterArticles(sample, 'Operaciones', 'logistica').length, 0);
});

test('validateContactForm validates fields, rejects honeypot, and builds formatted WhatsApp URL', () => {
  const invalid = validateContactForm({
    nameAndRole: 'Al',
    company: '',
    email: 'bad',
    phone: '123',
    interestLine: 'Estrategia',
    message: 'Hola',
  });
  assert.equal(invalid.valid, false);
  assert.ok(invalid.errors.nameAndRole);
  assert.ok(invalid.errors.company);
  assert.ok(invalid.errors.email);
  assert.ok(invalid.errors.phone);
  assert.ok(invalid.errors.message);

  const spam = validateContactForm({
    nameAndRole: 'María Paredes · Gerente General',
    company: 'Grupo Pacífico',
    email: 'mparedes@grupopacifico.com',
    phone: '+593 99 123 4567',
    interestLine: 'Operaciones',
    message: 'Requerimos diagnóstico integral de cadena logística.',
    honeypot: 'http://spam.example',
  });
  assert.equal(spam.valid, false);

  const validPayload = {
    nameAndRole: 'María Paredes · Gerente General',
    company: 'Grupo Pacífico',
    email: 'mparedes@grupopacifico.com',
    phone: '+593 99 123 4567',
    interestLine: resolveContactInterestLine('Eficiencia Operacional'),
    message: 'Requerimos diagnóstico integral de cadena logística.',
  };
  assert.equal(validateContactForm(validPayload).valid, true);
  assert.equal(validPayload.interestLine, 'Operaciones');

  const waUrl = buildContactWhatsAppUrl('593999999999', validPayload);
  assert.ok(waUrl.startsWith('https://wa.me/593999999999?text='));
  const decoded = decodeURIComponent(waUrl.split('text=')[1]);
  assert.ok(decoded.includes('Operaciones'));
  assert.ok(decoded.includes('Grupo Pacífico'));
});

test('resolveWhatsAppContext returns route-specific consulting messages', () => {
  assert.ok(resolveWhatsAppContext('/la-firma', '').includes('Socios'));
  assert.ok(
    resolveWhatsAppContext('/consultoria', '?linea=operaciones').includes(
      'Eficiencia Operacional'
    )
  );
  assert.ok(resolveWhatsAppContext('/articulos', '').includes('Insights'));
  assert.ok(resolveWhatsAppContext('/contacto', '').includes('Agenda Ejecutiva'));
});
