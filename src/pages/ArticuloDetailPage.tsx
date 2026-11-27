import React from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ArrowUpRight, MessageCircle } from 'lucide-react';
import { ARTICLES_CATALOG } from '../data/articulosData';
import { CORPORATE_CONTACT } from '../data/vectorData';
import { buildWhatsAppUrl } from '../utils/consultation';

interface ArticuloDetailPageProps {
  onOpenDiagnostic: (defaultLine?: string) => void;
}

export const ArticuloDetailPage: React.FC<ArticuloDetailPageProps> = ({
  onOpenDiagnostic,
}) => {
  const { slug } = useParams<{ slug: string }>();
  const article = ARTICLES_CATALOG.find((item) => item.slug === slug);

  if (!article) {
    return <Navigate to="/articulos" replace />;
  }

  const relatedArticles = ARTICLES_CATALOG.filter(
    (item) => item.slug !== article.slug
  ).slice(0, 2);

  const whatsappUrl = buildWhatsAppUrl(CORPORATE_CONTACT.whatsappPhone, {
    serviceName: `${article.recommendedLine} (Artículo: ${article.title})`,
  });

  return (
    <div className="w-full bg-white">
      {/* Cabecera limpia editorial */}
      <section className="bg-[#0B1F44] text-white pt-10 sm:pt-14 pb-12 sm:pb-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            to="/articulos"
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#F0D98C] hover:text-white transition-colors"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Volver a Artículos y Casos</span>
          </Link>

          <div className="flex flex-wrap items-center gap-2.5 text-xs text-slate-300 mt-7">
            <span className="font-bold uppercase tracking-[0.18em] text-[#E2C05B]">
              {article.category}
            </span>
            <span aria-hidden="true">·</span>
            <span>{article.publishedAt}</span>
            <span aria-hidden="true">·</span>
            <span>{article.readTime}</span>
          </div>

          <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-[1.12] mt-4">
            {article.title}
          </h1>

          <p className="text-base sm:text-lg text-slate-200 leading-relaxed mt-5 max-w-3xl">
            {article.excerpt}
          </p>

          <div className="mt-8 pt-6 border-t border-white/15 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3.5">
              <div className="w-11 h-11 rounded-full overflow-hidden bg-white shrink-0">
                <img
                  src={article.authorImage}
                  alt={article.author}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-top scale-105 origin-top"
                />
              </div>
              <div>
                <p className="text-sm font-bold text-white">{article.author}</p>
                <p className="text-xs text-[#F0D98C]">{article.authorRole}</p>
              </div>
            </div>

            <span className="text-xs font-semibold text-[#F0D98C] border border-[#E2C05B]/40 bg-[#07142C]/50 px-3.5 py-1.5 rounded-full">
              {article.impactTag}
            </span>
          </div>
        </div>
      </section>

      {/* Imagen editorial + Métricas destacadas */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 -mt-6">
        <div className="rounded-3xl overflow-hidden aspect-[16/9] bg-slate-100 shadow-executive">
          <img
            src={article.coverImage}
            alt={article.coverAlt}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-center"
          />
        </div>

        {/* Franja abierta de métricas destacadas */}
        <div className="mt-10 pb-10 border-b border-slate-200 grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8">
          {article.metrics.map((metric) => (
            <div key={metric.label}>
              <p className="text-3xl sm:text-4xl font-bold text-[#0B1F44] tabular-nums">
                {metric.value}
              </p>
              <p className="text-sm text-slate-600 mt-1.5">{metric.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Cuerpo del artículo con índice lateral limpio */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Índice de lectura */}
          <aside className="lg:col-span-4 lg:sticky lg:top-28 border-l-2 border-[#D4AF37]/60 pl-5">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#C59B27] mb-3">
              Índice de Lectura
            </p>
            <nav aria-label="Índice del artículo">
              <ul className="space-y-2.5">
                {article.sections.map((section) => (
                  <li key={section.id}>
                    <a
                      href={`#${section.id}`}
                      className="text-sm text-slate-600 hover:text-[#0B1F44] font-medium transition-colors block leading-snug"
                    >
                      {section.heading}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="mt-6 pt-5 border-t border-slate-200 flex flex-wrap gap-2">
              {article.tags.map((tag) => (
                <span
                  key={tag}
                  className="text-[11px] font-semibold text-slate-600 bg-[#F5F7FA] px-2.5 py-1 rounded-md"
                >
                  {tag}
                </span>
              ))}
            </div>
          </aside>

          {/* Contenido editorial */}
          <article className="lg:col-span-8 space-y-10">
            {article.sections.map((section) => (
              <section key={section.id} id={section.id} className="scroll-mt-28">
                <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#0B1F44] leading-snug">
                  {section.heading}
                </h2>

                <div className="mt-4 space-y-4">
                  {section.paragraphs.map((paragraph) => (
                    <p
                      key={paragraph}
                      className="text-base text-slate-700 leading-relaxed"
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>

                {section.highlightQuote && (
                  <blockquote className="mt-6 pl-5 border-l-4 border-[#D4AF37] font-serif italic text-xl text-[#0B1F44] leading-relaxed">
                    “{section.highlightQuote}”
                  </blockquote>
                )}
              </section>
            ))}

            {/* CTA final para conversar con un socio */}
            <div className="mt-12 rounded-3xl bg-[#0B1F44] text-white p-7 sm:p-10 space-y-5">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#E2C05B]">
                Conversación Confidencial · {article.recommendedLine}
              </p>
              <h3 className="font-serif text-2xl sm:text-3xl font-bold leading-snug">
                Converse con {article.author} sobre este enfoque aplicado a su empresa.
              </h3>
              <p className="text-sm text-slate-300 leading-relaxed">
                Agende una sesión ejecutiva de 30 minutos para evaluar oportunidades de
                impacto inmediato en su organización bajo NDA.
              </p>
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => onOpenDiagnostic(article.recommendedLine)}
                  className="btn-gold inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg text-sm font-semibold shadow-gold-glow cursor-pointer"
                >
                  <span>Agendar con un Socio</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg border border-[#E2C05B]/75 bg-[#07142C]/50 hover:bg-[#D4AF37]/15 text-white text-sm font-semibold transition-colors"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>Consultar por WhatsApp</span>
                </a>
              </div>
            </div>
          </article>
        </div>

        {/* Artículos relacionados */}
        <div className="mt-16 pt-12 border-t border-slate-200">
          <div className="flex items-center justify-between gap-4 mb-8">
            <h2 className="font-serif text-2xl font-bold text-[#0B1F44]">
              Lecturas Recomendadas
            </h2>
            <Link
              to="/articulos"
              className="text-xs font-bold uppercase tracking-wider text-[#C59B27] hover:text-[#0B1F44] transition-colors"
            >
              Ver todo el portal →
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {relatedArticles.map((item) => (
              <Link
                key={item.id}
                to={`/articulos/${item.slug}`}
                className="group flex flex-col sm:flex-row gap-5 items-start"
              >
                <div className="w-full sm:w-44 aspect-[16/10] rounded-2xl overflow-hidden bg-slate-100 shrink-0">
                  <img
                    src={item.coverImage}
                    alt={item.coverAlt}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#C59B27]">
                    {item.category} · {item.readTime}
                  </p>
                  <h3 className="font-serif text-lg font-bold text-[#0B1F44] group-hover:text-[#163774] mt-1 leading-snug">
                    {item.title}
                  </h3>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#0B1F44] mt-2">
                    <span>Leer artículo</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
