import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowRight, ArrowUpRight, Search, X } from 'lucide-react';
import {
  ARTICLE_CATEGORIES,
  ARTICLES_CATALOG,
  ArticleCategory,
} from '../data/articulosData';
import { filterArticles } from '../utils/consultation';

interface ArticulosPageProps {
  onOpenDiagnostic: (defaultLine?: string) => void;
}

export const ArticulosPage: React.FC<ArticulosPageProps> = ({
  onOpenDiagnostic,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<'Todos' | ArticleCategory>(
    'Todos'
  );
  const [searchQuery, setSearchQuery] = useState('');

  const filteredArticles = useMemo(
    () => filterArticles(ARTICLES_CATALOG, selectedCategory, searchQuery),
    [selectedCategory, searchQuery]
  );

  const featuredArticle = useMemo(() => {
    if (selectedCategory === 'Todos' && !searchQuery.trim()) {
      return ARTICLES_CATALOG.find((a) => a.featured) ?? ARTICLES_CATALOG[0];
    }
    return null;
  }, [selectedCategory, searchQuery]);

  const gridArticles = useMemo(() => {
    if (!featuredArticle) return filteredArticles;
    return filteredArticles.filter((a) => a.id !== featuredArticle.id);
  }, [filteredArticles, featuredArticle]);

  return (
    <div className="w-full bg-white">
      {/* =====================================================================
          1. ENCABEZADO EJECUTIVO TIPO REVISTA ESTRATÉGICA
         ===================================================================== */}
      <section
        className="relative text-white pt-14 sm:pt-20 pb-16 sm:pb-20 overflow-hidden"
        style={{
          background:
            'linear-gradient(118deg, #081836 0%, #0D2450 52%, #163774 100%)',
        }}
      >
        <div
          aria-hidden="true"
          className="absolute -top-24 right-0 w-[34rem] h-[34rem] rounded-full bg-[#D4AF37]/10 blur-3xl pointer-events-none"
        />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="max-w-3xl"
          >
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#E2C05B]">
              VECTOR Insights · Publicaciones &amp; Casos de Estudio B2B
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-[3.35rem] font-bold text-white leading-[1.1] mt-4">
              Criterio estratégico y evidencia real de transformación empresarial.
            </h1>
            <p className="text-base sm:text-lg text-slate-200 leading-relaxed mt-5 max-w-2xl">
              Análisis ejecutivos, guías de gobierno corporativo y casos documentados
              por nuestros socios sobre rentabilidad, operaciones y tecnología aplicada.
            </p>
          </motion.div>
        </div>
      </section>

      {/* =====================================================================
          2. BARRA DE FILTROS POR CATEGORÍA + BUSCADOR INSTANTÁNEO
         ===================================================================== */}
      <section className="bg-[#F5F7FA] border-b border-slate-200/80 py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row lg:items-center justify-between gap-5">
          {/* Pill Tabs de categoría */}
          <div
            role="tablist"
            aria-label="Categorías de artículos y casos"
            className="flex flex-wrap items-center gap-2"
          >
            {ARTICLE_CATEGORIES.map((category) => {
              const isSelected = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-[#0B1F44] text-[#F0D98C] shadow-sm'
                      : 'bg-white text-slate-600 border border-slate-200/90 hover:border-[#D4AF37]/70 hover:text-[#0B1F44]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          {/* Buscador instantáneo en tiempo real */}
          <div className="relative w-full lg:w-80 shrink-0">
            <label htmlFor="articles-search" className="sr-only">
              Buscar artículos o casos de éxito
            </label>
            <Search
              className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              id="articles-search"
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Buscar por tema, métrica o socio..."
              className="w-full pl-10 pr-9 py-2.5 rounded-xl bg-white border border-slate-200 text-sm text-[#0B1F44] placeholder:text-slate-400 focus:outline-none focus:border-[#0B1F44]"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Limpiar búsqueda"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 rounded-full text-slate-400 hover:text-[#0B1F44] cursor-pointer"
              >
                <X className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>
      </section>

      {/* =====================================================================
          3. ARTÍCULO DESTACADO EDITORIAL + GRILLA ABIERTA
         ===================================================================== */}
      <section className="py-12 sm:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-4 mb-8">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">
              {filteredArticles.length}{' '}
              {filteredArticles.length === 1
                ? 'publicación disponible'
                : 'publicaciones disponibles'}
            </p>
            {(selectedCategory !== 'Todos' || searchQuery) && (
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory('Todos');
                  setSearchQuery('');
                }}
                className="text-xs font-semibold text-[#C59B27] hover:text-[#0B1F44] cursor-pointer transition-colors"
              >
                Restablecer filtros
              </button>
            )}
          </div>

          {/* Artículo / Caso Destacado en formato ancho editorial */}
          {featuredArticle && (
            <motion.article
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="mb-14 pb-14 border-b border-slate-200 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
            >
              <Link
                to={`/articulos/${featuredArticle.slug}`}
                className="lg:col-span-7 block group rounded-3xl overflow-hidden aspect-[16/10] bg-slate-100"
              >
                <img
                  src={featuredArticle.coverImage}
                  alt={featuredArticle.coverAlt}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                />
              </Link>

              <div className="lg:col-span-5">
                <div className="flex flex-wrap items-center gap-2.5 text-xs">
                  <span className="font-bold uppercase tracking-[0.16em] text-[#C59B27]">
                    Edición Destacada · {featuredArticle.category}
                  </span>
                  <span aria-hidden="true" className="text-slate-300">
                    ·
                  </span>
                  <span className="text-slate-500">{featuredArticle.publishedAt}</span>
                  <span aria-hidden="true" className="text-slate-300">
                    ·
                  </span>
                  <span className="text-slate-500">{featuredArticle.readTime}</span>
                </div>

                <Link to={`/articulos/${featuredArticle.slug}`} className="group block">
                  <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#0B1F44] group-hover:text-[#163774] leading-tight mt-3 transition-colors">
                    {featuredArticle.title}
                  </h2>
                </Link>

                <p className="text-base text-slate-600 leading-relaxed mt-4">
                  {featuredArticle.excerpt}
                </p>

                <p className="text-xs font-bold uppercase tracking-wider text-[#0B1F44] mt-5">
                  {featuredArticle.impactTag}
                </p>

                <div className="mt-7 pt-5 border-t border-slate-200/80 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full overflow-hidden bg-white border border-slate-200 shrink-0">
                      <img
                        src={featuredArticle.authorImage}
                        alt={featuredArticle.author}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover object-top scale-105 origin-top"
                      />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-[#0B1F44]">
                        {featuredArticle.author}
                      </p>
                      <p className="text-[11px] text-slate-500">
                        {featuredArticle.authorRole}
                      </p>
                    </div>
                  </div>

                  <Link
                    to={`/articulos/${featuredArticle.slug}`}
                    className="btn-gold inline-flex items-center gap-1.5 px-5 py-2.5 rounded-lg text-xs sm:text-sm font-semibold shadow-gold-glow shrink-0"
                  >
                    <span>Leer análisis</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </motion.article>
          )}

          {/* Estado vacío cuando el buscador no encuentra coincidencias */}
          {filteredArticles.length === 0 ? (
            <div className="rounded-3xl bg-[#F5F7FA] border border-slate-200/80 p-10 text-center max-w-2xl mx-auto">
              <p className="font-serif text-2xl font-bold text-[#0B1F44]">
                No encontramos publicaciones con ese criterio.
              </p>
              <p className="text-sm text-slate-600 mt-2">
                Intente buscar otro término estratégico o restablezca las categorías
                disponibles.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory('Todos');
                  setSearchQuery('');
                }}
                className="mt-5 btn-gold inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-xs font-semibold cursor-pointer"
              >
                <span>Ver todas las publicaciones</span>
              </button>
            </div>
          ) : (
            /* Grilla abierta (sin box-in-box) */
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
              {gridArticles.map((article, idx) => (
                <motion.article
                  key={article.id}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-30px' }}
                  transition={{ duration: 0.35, delay: idx * 0.05 }}
                  className="group flex flex-col justify-between"
                >
                  <div>
                    <Link
                      to={`/articulos/${article.slug}`}
                      className="block rounded-2xl overflow-hidden aspect-[16/10] bg-slate-100 mb-5"
                    >
                      <img
                        src={article.coverImage}
                        alt={article.coverAlt}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                      />
                    </Link>

                    <div className="flex flex-wrap items-center gap-2 text-xs">
                      <span className="font-bold uppercase tracking-wider text-[#C59B27]">
                        {article.category}
                      </span>
                      <span aria-hidden="true" className="text-slate-300">
                        ·
                      </span>
                      <span className="text-slate-500">{article.publishedAt}</span>
                      <span aria-hidden="true" className="text-slate-300">
                        ·
                      </span>
                      <span className="text-slate-500">{article.readTime}</span>
                    </div>

                    <Link to={`/articulos/${article.slug}`} className="block mt-2.5">
                      <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#0B1F44] group-hover:text-[#163774] leading-snug transition-colors">
                        {article.title}
                      </h3>
                    </Link>

                    <p className="text-sm text-slate-600 leading-relaxed mt-3">
                      {article.excerpt}
                    </p>
                  </div>

                  <div className="mt-5 pt-4 border-t border-slate-200/80 flex items-center justify-between gap-3">
                    <span className="text-xs font-semibold text-[#0B1F44]">
                      {article.impactTag}
                    </span>
                    <Link
                      to={`/articulos/${article.slug}`}
                      className="inline-flex items-center gap-1 text-xs font-bold text-[#C59B27] hover:text-[#0B1F44] whitespace-nowrap shrink-0 transition-colors"
                    >
                      <span>Leer completo</span>
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </motion.article>
              ))}
            </div>
          )}

          {/* Cierre editorial para diagnóstico */}
          <div
            className="mt-16 rounded-3xl text-white px-6 py-10 sm:px-12 sm:py-12 flex flex-col lg:flex-row lg:items-center justify-between gap-8 border border-[#D4AF37]/35 shadow-executive"
            style={{
              background:
                'linear-gradient(118deg, #081836 0%, #0D2450 58%, #163774 100%)',
            }}
          >
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#E2C05B]">
                De la teoría a su empresa
              </p>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-white mt-2">
                ¿Desea analizar cómo aplicar estos marcos en su organización?
              </h2>
            </div>

            <button
              type="button"
              onClick={() => onOpenDiagnostic('Diagnóstico Ejecutivo 360°')}
              className="btn-gold inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-lg text-sm font-semibold shadow-gold-glow shrink-0 cursor-pointer"
            >
              <span>Conversar con un Socio</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
