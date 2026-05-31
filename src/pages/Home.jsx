import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import {
  Leaf, Scan, ArrowRight, Star, Users, BookOpen, Package, QrCode,
  ChevronRight, MapPin, Phone, MessageCircle, Sprout, Recycle, ShieldCheck, Utensils
} from 'lucide-react';
import SectionTitle from '../components/ui/SectionTitle';
import ScrollReveal from '../components/ui/ScrollReveal';
import { programs } from '../data/programs';
import { articles } from '../data/articles';
import { products } from '../data/products';
import { galleryImages } from '../data/gallery';

// Animated counter
function Counter({ end, label, icon: Icon, suffix = '+' }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const duration = 2000;
    const step = end / (duration / 16);
    const timer = setInterval(() => {
      start += step;
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);
    return () => clearInterval(timer);
  }, [inView, end]);

  return (
    <div ref={ref} className="text-center">
      <div className="inline-flex items-center justify-center w-14 h-14 bg-white/20 rounded-2xl mb-3">
        <Icon className="w-7 h-7 text-white" />
      </div>
      <div className="font-heading font-bold text-4xl md:text-5xl text-white mb-1">
        {count.toLocaleString()}{suffix}
      </div>
      <div className="font-body text-white/70 text-sm">{label}</div>
    </div>
  );
}

const programIcons = { pertanian: Sprout, pangan: Utensils, lingkungan: Recycle, k3: ShieldCheck };

export default function Home() {
  const [activeProduct, setActiveProduct] = useState(0);
  const [heroLoaded, setHeroLoaded] = useState(false);

  useEffect(() => {
    setHeroLoaded(true);
    const timer = setInterval(() => {
      setActiveProduct(prev => (prev + 1) % Math.min(products.length, 4));
    }, 3500);
    return () => clearInterval(timer);
  }, []);

  const categoryColors = {
    berita: 'bg-blue-100 text-blue-700',
    pengumuman: 'bg-amber-100 text-amber-700',
    tips: 'bg-green-100 text-green-700',
    kegiatan: 'bg-purple-100 text-purple-700',
  };

  return (
    <div className="min-h-screen">
      {/* ═══ HERO SECTION ═══ */}
      <section className="relative min-h-screen flex items-center overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0 gradient-hero z-0" />
        <div className="absolute inset-0 z-0" style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1464226184884-fa280b87c399?w=1400&q=80')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          opacity: 0.15,
        }} />

        {/* Decorative orbs */}
        <div className="absolute top-20 right-10 w-64 h-64 bg-secondary/30 rounded-full blur-3xl z-0" />
        <div className="absolute bottom-20 left-10 w-80 h-80 bg-primary-light/20 rounded-full blur-3xl z-0" />

        {/* Floating leaves */}
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute text-4xl opacity-20 z-0"
            style={{
              left: `${10 + i * 15}%`,
              top: `${20 + (i % 3) * 20}%`,
            }}
            animate={{ y: [-10, 10, -10], rotate: [-10, 10, -10] }}
            transition={{ duration: 4 + i, repeat: Infinity, delay: i * 0.5 }}
          >
            🍃
          </motion.div>
        ))}

        <div className="container-max px-4 md:px-8 relative z-10 pt-24 pb-16">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: heroLoaded ? 1 : 0, y: heroLoaded ? 0 : 40 }}
                transition={{ duration: 0.8, delay: 0.2 }}
              >
                <span className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm text-white text-sm font-heading font-semibold px-4 py-2 rounded-full mb-6 border border-white/30">
                  <span className="w-2 h-2 bg-secondary rounded-full animate-pulse" />
                  Wisata Edukasi Balikpapan
                </span>
                <h1 className="font-heading font-bold text-4xl md:text-5xl lg:text-6xl text-white leading-tight mb-6">
                  Kang Bejo:{' '}
                  <span className="text-secondary">Wisata Alam,</span>
                  <br />
                  <span className="text-accent">Edukasi Pangan</span>
                </h1>
                <p className="font-body text-white/80 text-lg md:text-xl leading-relaxed mb-10 max-w-lg">
                  Platform <em>phygital</em> agrowisata yang menggabungkan pengalaman alam nyata dengan teknologi QR Code edukatif di Balikpapan, Kalimantan Timur.
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <Link to="/edukasi" className="btn-secondary text-base px-8 py-4">
                    <Leaf size={20} />
                    Jelajahi Wisata
                    <ArrowRight size={18} />
                  </Link>
                  <Link to="/qr" className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm text-white font-heading font-semibold px-8 py-4 rounded-full border border-white/40 hover:bg-white/30 transition-all duration-300">
                    <Scan size={20} />
                    Scan QR Edukasi
                  </Link>
                </div>
              </motion.div>

              {/* Badges */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: heroLoaded ? 1 : 0 }}
                transition={{ duration: 0.8, delay: 0.8 }}
                className="flex flex-wrap gap-3 mt-10"
              >
                {['🌱 Pertanian Organik', '♻️ Ramah Lingkungan', '🏆 Best Agrowisata 2026', '📱 QR Edukatif'].map((badge) => (
                  <span key={badge} className="text-xs font-body text-white/70 bg-white/10 px-3 py-1.5 rounded-full border border-white/20">
                    {badge}
                  </span>
                ))}
              </motion.div>
            </div>

            {/* Hero Card */}
            <motion.div
              initial={{ opacity: 0, x: 60 }}
              animate={{ opacity: heroLoaded ? 1 : 0, x: heroLoaded ? 0 : 60 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="hidden lg:block"
            >
              <div className="glass-card p-6">
                <div className="grid grid-cols-2 gap-4">
                  <div className="aspect-square rounded-xl overflow-hidden">
                    <img src="https://images.unsplash.com/photo-1530836369250-ef72a3f5cda8?w=400&q=80" alt="Hidroponik" className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
                  </div>
                  <div className="space-y-4">
                    <div className="aspect-[4/3] rounded-xl overflow-hidden">
                      <img src="https://images.unsplash.com/photo-1606761568499-6d2451b23c66?w=400&q=80" alt="Edukasi" className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
                    </div>
                    <div className="p-3 bg-white/20 rounded-xl text-center">
                      <p className="text-white font-heading font-bold text-2xl">15K+</p>
                      <p className="text-white/70 text-xs font-body">Total Pengunjung</p>
                    </div>
                  </div>
                </div>
                <div className="mt-4 flex items-center gap-3 p-3 bg-white/10 rounded-xl">
                  <div className="flex -space-x-2">
                    {['BS', 'SR', 'AP'].map((av) => (
                      <div key={av} className="w-8 h-8 rounded-full bg-gradient-to-br from-secondary to-primary border-2 border-white/30 flex items-center justify-center text-white text-xs font-heading font-bold">{av}</div>
                    ))}
                  </div>
                  <div>
                    <div className="flex gap-0.5 mb-0.5">
                      {[...Array(5)].map((_, i) => <Star key={i} size={10} className="fill-amber-400 text-amber-400" />)}
                    </div>
                    <p className="text-white/70 text-xs font-body">4.9/5 dari 320+ ulasan</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          <div className="w-6 h-10 border-2 border-white/40 rounded-full flex justify-center pt-2">
            <div className="w-1 h-2 bg-white/60 rounded-full" />
          </div>
        </motion.div>
      </section>

      {/* ═══ ABOUT TEASER ═══ */}
      <section className="section-padding bg-cream">
        <div className="container-max">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <ScrollReveal>
              <span className="badge badge-primary mb-4">Tentang Kang Bejo</span>
              <h2 className="font-heading font-bold text-3xl md:text-4xl text-charcoal leading-tight mb-6">
                Lebih dari Sekedar Wisata —{' '}
                <span className="text-gradient">Pengalaman Belajar Nyata</span>
              </h2>
              <p className="font-body text-charcoal/70 text-lg leading-relaxed mb-6">
                Wisata Edukasi Kang Bejo hadir sebagai ruang belajar berbasis alam di Balikpapan. Kami menggabungkan pengalaman wisata pertanian dengan program edukasi interaktif yang menyentuh langsung kehidupan nyata.
              </p>
              <div className="grid grid-cols-2 gap-4 mb-8">
                {[
                  { icon: '🌱', label: 'Pertanian Organik', desc: 'Belajar langsung dari petani' },
                  { icon: '🍃', label: 'Pengolahan Pangan', desc: 'Produk lokal berkualitas' },
                  { icon: '♻️', label: 'Edukasi Lingkungan', desc: 'Alam lestari bersama' },
                  { icon: '⛑️', label: 'Keselamatan Kerja', desc: 'Standar K3 terjamin' },
                ].map((item, i) => (
                  <div key={i} className="p-4 bg-white rounded-xl border border-gray-100 hover:border-primary/30 hover:shadow-md transition-all duration-200">
                    <span className="text-2xl mb-2 block">{item.icon}</span>
                    <p className="font-heading font-semibold text-sm text-charcoal">{item.label}</p>
                    <p className="font-body text-xs text-charcoal/60">{item.desc}</p>
                  </div>
                ))}
              </div>
              <Link to="/tentang" className="btn-primary">
                Selengkapnya Tentang Kami
                <ArrowRight size={18} />
              </Link>
            </ScrollReveal>

            <ScrollReveal delay={0.2}>
              <div className="relative">
                <img
                  src="https://images.unsplash.com/photo-1464226184884-fa280b87c399?w=700&q=80"
                  alt="Area wisata Kang Bejo"
                  className="rounded-3xl shadow-2xl w-full object-cover aspect-[4/3]"
                />
                <div className="absolute -bottom-6 -left-6 bg-white rounded-2xl p-4 shadow-xl border border-gray-100">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center text-2xl">🏆</div>
                    <div>
                      <p className="font-heading font-bold text-charcoal text-sm">Best Agrowisata</p>
                      <p className="font-body text-xs text-charcoal/60">Kalimantan Timur 2026</p>
                    </div>
                  </div>
                </div>
                <div className="absolute -top-4 -right-4 bg-primary rounded-2xl p-4 shadow-xl text-white text-center">
                  <p className="font-heading font-bold text-2xl">8th</p>
                  <p className="font-body text-xs opacity-75">Tahun Berdiri</p>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* ═══ PROGRAM UNGGULAN ═══ */}
      <section className="section-padding bg-white">
        <div className="container-max">
          <SectionTitle
            badge="Program Edukasi"
            title="4 Program Unggulan Kami"
            subtitle="Setiap program dirancang untuk memberikan pengalaman belajar langsung yang bermakna dan mudah dipahami semua kalangan."
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {programs.map((prog, i) => {
              const Icon = programIcons[prog.id];
              return (
                <ScrollReveal key={prog.id} delay={i * 0.1}>
                  <Link to={`/edukasi/${prog.slug}`} className="group card p-6 h-full flex flex-col border border-gray-100 hover:border-primary/20">
                    <div className={`inline-flex w-14 h-14 rounded-2xl bg-gradient-to-br ${prog.color} items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                      <Icon className="w-7 h-7 text-white" />
                    </div>
                    <h3 className="font-heading font-bold text-lg text-charcoal mb-2 group-hover:text-primary transition-colors">
                      {prog.title}
                    </h3>
                    <p className="font-body text-sm text-charcoal/60 leading-relaxed flex-1 mb-4">
                      {prog.description}
                    </p>
                    <div className="flex items-center gap-1 text-primary font-heading font-semibold text-sm">
                      Pelajari <ChevronRight size={16} className="group-hover:translate-x-1 transition-transform" />
                    </div>
                  </Link>
                </ScrollReveal>
              );
            })}
          </div>
          <div className="text-center mt-10">
            <Link to="/edukasi" className="btn-secondary">
              Lihat Semua Program
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* ═══ STATISTIK ═══ */}
      <section className="section-padding gradient-primary relative overflow-hidden">
        <div className="absolute inset-0 opacity-10" style={{
          backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)',
          backgroundSize: '30px 30px',
        }} />
        <div className="container-max relative z-10">
          <SectionTitle
            badge="Pencapaian Kami"
            title="Angka yang Berbicara"
            subtitle="Dengan bangga kami berbagi pencapaian nyata bersama komunitas wisata edukasi Kang Bejo."
            light
          />
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 mt-4">
            <Counter end={15000} label="Total Pengunjung" icon={Users} />
            <Counter end={4} label="Program Edukasi" icon={BookOpen} suffix="" />
            <Counter end={6} label="Produk UMKM" icon={Package} suffix="" />
            <Counter end={5} label="QR Titik Edukatif" icon={QrCode} suffix="" />
          </div>
        </div>
      </section>

      {/* ═══ GALERI TEASER ═══ */}
      <section className="section-padding bg-cream">
        <div className="container-max">
          <SectionTitle
            badge="Galeri Wisata"
            title="Momen Berharga di Kang Bejo"
            subtitle="Sekilas foto dari berbagai kegiatan, program edukasi, dan suasana indah di wisata kami."
          />
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {galleryImages.slice(0, 6).map((img, i) => (
              <ScrollReveal key={img.id} delay={i * 0.08}>
                <div className={`rounded-2xl overflow-hidden group cursor-pointer ${i === 0 ? 'md:col-span-2 md:row-span-2' : ''}`}>
                  <div className="relative overflow-hidden aspect-square">
                    <img
                      src={img.src}
                      alt={img.alt}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/40 transition-all duration-300 flex items-end p-4">
                      <p className="text-white font-body text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300 translate-y-2 group-hover:translate-y-0">
                        {img.caption}
                      </p>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link to="/galeri" className="btn-primary">
              Lihat Galeri Lengkap
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* ═══ PRODUK CAROUSEL ═══ */}
      <section className="section-padding bg-white">
        <div className="container-max">
          <SectionTitle
            badge="Produk UMKM"
            title="Produk Pangan Unggulan Lokal"
            subtitle="Produk olahan pangan berkualitas dari hasil kebun sendiri. Organik, lezat, dan mendukung UMKM Kalimantan Timur."
          />
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            {/* Carousel display */}
            <div className="relative h-72 md:h-80">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeProduct}
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -30 }}
                  transition={{ duration: 0.4 }}
                  className="absolute inset-0 rounded-3xl overflow-hidden shadow-2xl"
                >
                  <img
                    src={products[activeProduct].image}
                    alt={products[activeProduct].name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent flex flex-col justify-end p-6">
                    {products[activeProduct].badge && (
                      <span className={`badge ${products[activeProduct].badgeColor} self-start mb-2`}>
                        {products[activeProduct].badge}
                      </span>
                    )}
                    <h3 className="font-heading font-bold text-white text-xl">{products[activeProduct].name}</h3>
                    <p className="text-white/80 font-body text-sm">{products[activeProduct].price} / {products[activeProduct].unit}</p>
                  </div>
                </motion.div>
              </AnimatePresence>
              {/* Dots */}
              <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 flex gap-2">
                {products.slice(0, 4).map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveProduct(i)}
                    className={`h-2 rounded-full transition-all duration-300 ${i === activeProduct ? 'w-6 bg-primary' : 'w-2 bg-gray-300'}`}
                  />
                ))}
              </div>
            </div>

            {/* Product list */}
            <div className="space-y-4">
              {products.slice(0, 4).map((product, i) => (
                <ScrollReveal key={product.id} delay={i * 0.08}>
                  <button
                    onClick={() => setActiveProduct(i)}
                    className={`w-full flex items-center gap-4 p-4 rounded-2xl border-2 transition-all duration-200 text-left
                      ${i === activeProduct ? 'border-primary bg-primary/5' : 'border-gray-100 hover:border-primary/30 hover:bg-gray-50'}`}
                  >
                    <div className="w-16 h-16 rounded-xl overflow-hidden flex-shrink-0">
                      <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-heading font-semibold text-charcoal text-sm mb-0.5 truncate">{product.name}</p>
                      <p className="font-body text-xs text-charcoal/60 truncate">{product.categoryLabel}</p>
                      <p className="font-heading font-bold text-primary text-sm">{product.price}</p>
                    </div>
                    {product.badge && (
                      <span className={`badge ${product.badgeColor} flex-shrink-0`}>{product.badge}</span>
                    )}
                  </button>
                </ScrollReveal>
              ))}
              <Link to="/produk" className="btn-primary w-full justify-center mt-4">
                Lihat Semua Produk
                <ArrowRight size={18} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ═══ MADING TERBARU ═══ */}
      <section className="section-padding bg-cream">
        <div className="container-max">
          <SectionTitle
            badge="Digital Mading"
            title="Informasi & Artikel Terbaru"
            subtitle="Tetap update dengan berita, tips pertanian, dan pengumuman terkini dari Wisata Edukasi Kang Bejo."
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {articles.slice(0, 3).map((article, i) => (
              <ScrollReveal key={article.id} delay={i * 0.1}>
                <Link to={`/mading`} className="card group h-full flex flex-col">
                  <div className="h-48 overflow-hidden">
                    <img
                      src={article.image}
                      alt={article.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-5 flex flex-col flex-1">
                    <div className="flex items-center gap-2 mb-3">
                      <span className={`badge ${categoryColors[article.category] || 'bg-gray-100 text-gray-600'}`}>
                        {article.categoryLabel}
                      </span>
                      {article.pinned && (
                        <span className="badge bg-primary/10 text-primary">📌 Pilihan</span>
                      )}
                    </div>
                    <h3 className="font-heading font-bold text-charcoal text-base leading-snug mb-2 group-hover:text-primary transition-colors flex-1">
                      {article.title}
                    </h3>
                    <p className="font-body text-xs text-charcoal/50">{article.date} · {article.readTime} baca</p>
                  </div>
                </Link>
              </ScrollReveal>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link to="/mading" className="btn-secondary">
              Baca Mading Selengkapnya
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* ═══ LOKASI ═══ */}
      <section className="section-padding bg-white">
        <div className="container-max">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <ScrollReveal>
              <span className="badge badge-primary mb-4">Lokasi Kami</span>
              <h2 className="font-heading font-bold text-3xl md:text-4xl text-charcoal mb-4">
                Temukan Kami di <span className="text-gradient">Balikpapan</span>
              </h2>
              <p className="font-body text-charcoal/70 leading-relaxed mb-6">
                Kami berlokasi strategis di Balikpapan Timur, mudah dijangkau dari pusat kota. Kunjungi langsung dan rasakan pengalaman agrowisata edukasi yang tak terlupakan.
              </p>
              <div className="space-y-4 mb-8">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="font-heading font-semibold text-charcoal text-sm">Alamat</p>
                    <p className="font-body text-charcoal/70 text-sm">Jl. Soekarno-Hatta KM 5, Balikpapan Timur, Kalimantan Timur 76114</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="w-5 h-5 text-primary flex-shrink-0" />
                  <div>
                    <p className="font-heading font-semibold text-charcoal text-sm">Telepon</p>
                    <a href="tel:+6281234567890" className="font-body text-primary text-sm hover:underline">+62 812-3456-7890</a>
                  </div>
                </div>
              </div>
              <div className="flex flex-col sm:flex-row gap-3">
                <a
                  href="https://maps.google.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary"
                >
                  <MapPin size={18} />
                  Lihat Rute Google Maps
                </a>
                <a
                  href="https://wa.me/6281234567890"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-wa"
                >
                  <MessageCircle size={18} />
                  Chat WhatsApp
                </a>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.2}>
              <div className="rounded-3xl overflow-hidden shadow-2xl h-72 md:h-96 bg-gray-200">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d127792.42068890505!2d116.7779744!3d-1.2654188!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2df14f5619d49ab9%3A0x9f5975c7e41d48ba!2sBalikpapan%2C%20Kota%20Balikpapan%2C%20Kalimantan%20Timur!5e0!3m2!1sid!2sid!4v1700000000000!5m2!1sid!2sid"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Peta Lokasi Kang Bejo"
                />
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* ═══ CTA WHATSAPP ═══ */}
      <section className="py-16 px-4 bg-gradient-to-r from-[#25D366] to-[#128C7E]">
        <div className="container-max text-center">
          <ScrollReveal>
            <h2 className="font-heading font-bold text-3xl md:text-4xl text-white mb-4">
              Siap Berkunjung? Hubungi Kami Sekarang!
            </h2>
            <p className="font-body text-white/80 text-lg mb-8 max-w-xl mx-auto">
              Hubungi tim kami via WhatsApp untuk informasi kunjungan, pendaftaran program, atau pemesanan produk UMKM lokal.
            </p>
            <a
              href="https://wa.me/6281234567890?text=Halo%20Kang%20Bejo!%20Saya%20ingin%20bertanya%20tentang%20wisata%20edukasi."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 bg-white text-[#25D366] font-heading font-bold text-lg px-10 py-4 rounded-full shadow-xl hover:shadow-2xl hover:-translate-y-1 transition-all duration-300"
            >
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
              Chat via WhatsApp
              <ArrowRight size={20} />
            </a>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}
