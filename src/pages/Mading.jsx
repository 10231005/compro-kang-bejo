import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Pin, Share2, Clock, User } from 'lucide-react';
import SectionTitle from '../components/ui/SectionTitle';
import ScrollReveal from '../components/ui/ScrollReveal';
import { articles, categories } from '../data/articles';

const categoryColors = {
  berita: 'bg-blue-100 text-blue-700',
  pengumuman: 'bg-amber-100 text-amber-700',
  tips: 'bg-green-100 text-green-700',
  kegiatan: 'bg-purple-100 text-purple-700',
  semua: 'bg-gray-100 text-gray-700',
};

export default function Mading() {
  const [activeCategory, setActiveCategory] = useState('semua');
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const PER_PAGE = 4;

  const filtered = useMemo(() => {
    return articles.filter((a) => {
      const matchCat = activeCategory === 'semua' || a.category === activeCategory;
      const matchSearch = search === '' || a.title.toLowerCase().includes(search.toLowerCase()) || a.excerpt.toLowerCase().includes(search.toLowerCase());
      return matchCat && matchSearch;
    });
  }, [activeCategory, search]);

  const paginated = filtered.slice(0, page * PER_PAGE);
  const hasMore = paginated.length < filtered.length;

  return (
    <div className="min-h-screen pt-20">
      {/* Hero - styled like digital bulletin board */}
      <section className="relative py-20 bg-charcoal overflow-hidden">
        <div className="absolute inset-0" style={{
          backgroundImage: `repeating-linear-gradient(
            45deg, transparent, transparent 10px,
            rgba(255,255,255,0.02) 10px, rgba(255,255,255,0.02) 20px
          )`,
        }} />
        <div className="absolute top-4 left-4 right-4 h-2 bg-gradient-to-r from-primary via-secondary to-accent rounded-full" />
        <div className="container-max px-4 md:px-8 relative z-10 text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <div className="inline-flex items-center gap-3 bg-white/10 backdrop-blur-sm px-6 py-3 rounded-2xl border border-white/20 mb-6">
              <div className="flex gap-1.5">
                {['bg-red-500', 'bg-yellow-400', 'bg-green-500'].map((c) => (
                  <div key={c} className={`w-3 h-3 rounded-full ${c}`} />
                ))}
              </div>
              <span className="font-mono text-white/60 text-sm">📋 mading.digital — Wisata Edukasi Kang Bejo</span>
            </div>
            <h1 className="font-heading font-bold text-4xl md:text-5xl text-white mb-4">
              Digital <span className="text-secondary">Mading</span>
            </h1>
            <p className="font-body text-white/60 text-lg max-w-xl mx-auto">
              Papan informasi digital wisata edukasi Kang Bejo. Berita, pengumuman, tips pertanian, dan dokumentasi kegiatan terkini.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filter & Search */}
      <section className="sticky top-16 z-30 bg-white/95 backdrop-blur-md border-b border-gray-100 shadow-sm py-4">
        <div className="container-max px-4 md:px-8">
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
            {/* Category Tabs */}
            <div className="flex gap-2 overflow-x-auto scrollbar-hide pb-1">
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => { setActiveCategory(cat.id); setPage(1); }}
                  className={`flex-shrink-0 px-4 py-2 rounded-full font-heading font-semibold text-sm transition-all duration-200
                    ${activeCategory === cat.id ? 'bg-primary text-white shadow-md' : 'bg-gray-100 text-charcoal/70 hover:bg-primary/10 hover:text-primary'}`}
                >
                  {cat.label}
                </button>
              ))}
            </div>

            {/* Search */}
            <div className="relative w-full md:w-64">
              <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-charcoal/40" />
              <input
                type="search"
                placeholder="Cari artikel..."
                value={search}
                onChange={(e) => { setSearch(e.target.value); setPage(1); }}
                className="input-field pl-9 text-sm py-2.5"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Articles Grid */}
      <section className="section-padding bg-cream">
        <div className="container-max">
          <div className="mb-6 flex items-center justify-between">
            <p className="font-body text-charcoal/50 text-sm">
              Menampilkan <span className="font-semibold text-charcoal">{filtered.length}</span> artikel
            </p>
          </div>

          {filtered.length === 0 ? (
            <div className="text-center py-20">
              <div className="text-6xl mb-4">🔍</div>
              <h3 className="font-heading font-bold text-charcoal text-xl mb-2">Tidak ada artikel</h3>
              <p className="font-body text-charcoal/60">Coba kata kunci atau kategori lain.</p>
            </div>
          ) : (
            <>
              {/* Featured (pinned) */}
              {page === 1 && filtered.some(a => a.pinned) && activeCategory === 'semua' && search === '' && (
                <div className="mb-8">
                  <h2 className="font-heading font-semibold text-charcoal mb-4 flex items-center gap-2">
                    <Pin size={16} className="text-primary" /> Artikel Pilihan
                  </h2>
                  <div className="grid md:grid-cols-2 gap-6">
                    {articles.filter(a => a.pinned).map((article, i) => (
                      <ScrollReveal key={article.id} delay={i * 0.1}>
                        <div className="card group border-2 border-primary/20 flex flex-col md:flex-row overflow-hidden h-full">
                          <div className="md:w-2/5 h-48 md:h-auto overflow-hidden flex-shrink-0">
                            <img src={article.image} alt={article.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                          </div>
                          <div className="p-5 flex flex-col flex-1">
                            <span className={`badge ${categoryColors[article.category]} self-start mb-3`}>{article.categoryLabel}</span>
                            <h3 className="font-heading font-bold text-charcoal text-lg leading-snug mb-2 group-hover:text-primary transition-colors flex-1">
                              {article.title}
                            </h3>
                            <p className="font-body text-charcoal/60 text-sm leading-relaxed mb-4 line-clamp-2">{article.excerpt}</p>
                            <div className="flex items-center gap-3 text-charcoal/40 text-xs">
                              <span className="flex items-center gap-1"><User size={11} />{article.author}</span>
                              <span className="flex items-center gap-1"><Clock size={11} />{article.readTime}</span>
                            </div>
                          </div>
                        </div>
                      </ScrollReveal>
                    ))}
                  </div>
                </div>
              )}

              {/* All Articles */}
              <h2 className="font-heading font-semibold text-charcoal mb-4">
                {activeCategory === 'semua' ? 'Semua Artikel' : categories.find(c => c.id === activeCategory)?.label}
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
                <AnimatePresence mode="popLayout">
                  {paginated.map((article, i) => (
                    <motion.div
                      key={article.id}
                      layout
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -20 }}
                      transition={{ delay: i * 0.05 }}
                    >
                      <div className="card group h-full flex flex-col">
                        <div className="h-48 overflow-hidden relative">
                          <img src={article.image} alt={article.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                          {article.pinned && (
                            <div className="absolute top-3 right-3 bg-primary text-white text-[10px] font-heading font-semibold px-2 py-1 rounded-full flex items-center gap-1">
                              <Pin size={10} /> Pilihan
                            </div>
                          )}
                        </div>
                        <div className="p-5 flex flex-col flex-1">
                          <span className={`badge ${categoryColors[article.category]} self-start mb-3`}>{article.categoryLabel}</span>
                          <h3 className="font-heading font-bold text-charcoal text-base leading-snug mb-2 group-hover:text-primary transition-colors flex-1">
                            {article.title}
                          </h3>
                          <p className="font-body text-charcoal/60 text-sm leading-relaxed mb-4 line-clamp-2">{article.excerpt}</p>
                          <div className="flex items-center justify-between text-charcoal/40 text-xs">
                            <div className="flex items-center gap-3">
                              <span className="flex items-center gap-1"><User size={11} />{article.author}</span>
                              <span className="flex items-center gap-1"><Clock size={11} />{article.readTime}</span>
                            </div>
                            <span>{article.date}</span>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>

              {/* Load More */}
              {hasMore && (
                <div className="text-center mt-10">
                  <button
                    onClick={() => setPage(p => p + 1)}
                    className="btn-secondary"
                  >
                    Muat Lebih Banyak
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </section>
    </div>
  );
}
