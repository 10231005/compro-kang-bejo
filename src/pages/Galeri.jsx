import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ZoomIn, Play } from 'lucide-react';
import SectionTitle from '../components/ui/SectionTitle';
import ScrollReveal from '../components/ui/ScrollReveal';
import { galleryImages, galleryCategories } from '../data/gallery';

function Lightbox({ images, currentIndex, onClose, onPrev, onNext }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[9999] bg-black/95 flex items-center justify-center"
      onClick={onClose}
    >
      <button onClick={onClose} className="absolute top-4 right-4 text-white/70 hover:text-white p-2 rounded-full bg-white/10 hover:bg-white/20 transition-all z-10">
        <X size={24} />
      </button>
      <button onClick={(e) => { e.stopPropagation(); onPrev(); }} className="absolute left-4 text-white/70 hover:text-white p-3 rounded-full bg-white/10 hover:bg-white/20 transition-all text-xl font-bold">
        ←
      </button>
      <button onClick={(e) => { e.stopPropagation(); onNext(); }} className="absolute right-4 text-white/70 hover:text-white p-3 rounded-full bg-white/10 hover:bg-white/20 transition-all text-xl font-bold">
        →
      </button>
      <div className="max-w-4xl max-h-[80vh] mx-8" onClick={(e) => e.stopPropagation()}>
        <AnimatePresence mode="wait">
          <motion.img
            key={currentIndex}
            src={images[currentIndex]?.src}
            alt={images[currentIndex]?.alt}
            className="max-w-full max-h-[70vh] object-contain rounded-2xl shadow-2xl"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.2 }}
          />
        </AnimatePresence>
        <p className="text-white/70 text-center mt-4 font-body text-sm">
          {images[currentIndex]?.caption} · {currentIndex + 1} / {images.length}
        </p>
      </div>
    </motion.div>
  );
}

export default function Galeri() {
  const [activeCategory, setActiveCategory] = useState('semua');
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const filtered = activeCategory === 'semua'
    ? galleryImages
    : galleryImages.filter(img => img.category === activeCategory);

  const openLightbox = (index) => setLightboxIndex(index);
  const closeLightbox = () => setLightboxIndex(null);
  const prevImage = () => setLightboxIndex(i => (i - 1 + filtered.length) % filtered.length);
  const nextImage = () => setLightboxIndex(i => (i + 1) % filtered.length);

  return (
    <div className="min-h-screen pt-20">
      {/* Hero */}
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0" style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1606761568499-6d2451b23c66?w=1400&q=80')`,
          backgroundSize: 'cover', backgroundPosition: 'center',
        }} />
        <div className="absolute inset-0 bg-primary-dark/75" />
        <div className="container-max px-4 md:px-8 relative z-10 text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <span className="badge bg-white/20 text-white mb-6 inline-flex border border-white/30">Galeri Wisata</span>
            <h1 className="font-heading font-bold text-4xl md:text-5xl text-white mb-4">
              Momen Indah di <span className="text-secondary">Kang Bejo</span>
            </h1>
            <p className="font-body text-white/70 text-xl max-w-xl mx-auto">
              Koleksi foto dan video kegiatan wisata edukasi, program pertanian, dan suasana alam Kang Bejo.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filter */}
      <div className="sticky top-16 z-30 bg-white/95 backdrop-blur-md border-b border-gray-100 shadow-sm py-4">
        <div className="container-max px-4 md:px-8 flex gap-2 overflow-x-auto scrollbar-hide">
          {galleryCategories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`flex-shrink-0 px-5 py-2 rounded-full font-heading font-semibold text-sm transition-all duration-200
                ${activeCategory === cat.id ? 'bg-primary text-white shadow-md' : 'bg-gray-100 text-charcoal/70 hover:bg-primary/10 hover:text-primary'}`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      {/* Masonry Grid */}
      <section className="section-padding bg-cream">
        <div className="container-max">
          <div className="masonry-grid">
            <AnimatePresence>
              {filtered.map((img, i) => (
                <motion.div
                  key={img.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ delay: i * 0.05 }}
                  className="masonry-item"
                >
                  <div
                    className="rounded-2xl overflow-hidden group cursor-pointer shadow-md hover:shadow-xl transition-all duration-300"
                    onClick={() => openLightbox(i)}
                  >
                    <div className="relative overflow-hidden">
                      <img
                        src={img.thumb}
                        alt={img.alt}
                        className="w-full object-cover group-hover:scale-105 transition-transform duration-500"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/50 transition-all duration-300 flex items-center justify-center">
                        <ZoomIn className="w-10 h-10 text-white opacity-0 group-hover:opacity-100 transition-all duration-300 scale-75 group-hover:scale-100" />
                      </div>
                    </div>
                    <div className="p-3 bg-white">
                      <p className="font-body text-xs text-charcoal/60 leading-snug">{img.caption}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* Video Section */}
      <section className="section-padding bg-white">
        <div className="container-max">
          <SectionTitle badge="Video Galeri" title="Dokumentasi Video" />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              { title: 'Profil Wisata Edukasi Kang Bejo 2026', thumbnail: 'https://images.unsplash.com/photo-1530836369250-ef72a3f5cda8?w=800&q=80', duration: '2:34' },
              { title: 'Workshop Hidroponik — Bersama Pelajar SMA', thumbnail: 'https://images.unsplash.com/photo-1606761568499-6d2451b23c66?w=800&q=80', duration: '5:12' },
            ].map((vid, i) => (
              <ScrollReveal key={vid.title} delay={i * 0.1}>
                <div className="card group cursor-pointer overflow-hidden">
                  <div className="relative aspect-video overflow-hidden">
                    <img src={vid.thumbnail} alt={vid.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                    <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                      <div className="w-16 h-16 bg-white/90 hover:bg-white rounded-full flex items-center justify-center shadow-xl group-hover:scale-110 transition-transform duration-300">
                        <Play className="w-7 h-7 text-primary ml-1" fill="currentColor" />
                      </div>
                    </div>
                    <span className="absolute bottom-3 right-3 bg-black/70 text-white font-mono text-xs px-2 py-1 rounded-md">{vid.duration}</span>
                  </div>
                  <div className="p-4">
                    <h3 className="font-heading font-semibold text-charcoal text-sm group-hover:text-primary transition-colors">{vid.title}</h3>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <Lightbox
            images={filtered}
            currentIndex={lightboxIndex}
            onClose={closeLightbox}
            onPrev={prevImage}
            onNext={nextImage}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
