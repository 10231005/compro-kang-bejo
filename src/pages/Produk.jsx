import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingBag, MessageCircle, ArrowRight, CheckCircle2 } from 'lucide-react';
import SectionTitle from '../components/ui/SectionTitle';
import ScrollReveal from '../components/ui/ScrollReveal';
import { products, productCategories } from '../data/products';

export default function Produk() {
  const [activeCategory, setActiveCategory] = useState('semua');

  const filtered = useMemo(() => {
    return activeCategory === 'semua' ? products : products.filter(p => p.category === activeCategory);
  }, [activeCategory]);

  return (
    <div className="min-h-screen pt-20">
      {/* Hero */}
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-accent/80 via-accent-dark/90 to-primary-dark" />
        <div className="absolute inset-0 opacity-10" style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1519378058457-4c29a0a2efac?w=1400&q=80')`,
          backgroundSize: 'cover',
        }} />
        <div className="container-max px-4 md:px-8 relative z-10 text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <div className="inline-flex items-center justify-center w-16 h-16 bg-white/20 rounded-2xl mb-6">
              <ShoppingBag className="w-8 h-8 text-white" />
            </div>
            <h1 className="font-heading font-bold text-4xl md:text-5xl text-white mb-4">
              Katalog Produk <span className="text-accent-light">UMKM Lokal</span>
            </h1>
            <p className="font-body text-white/80 text-xl max-w-xl mx-auto">
              Produk olahan pangan berkualitas dari hasil pertanian organik Kang Bejo. Organik, lokal, dan penuh manfaat.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filter */}
      <div className="sticky top-16 z-30 bg-white/95 backdrop-blur-md border-b border-gray-100 shadow-sm py-4">
        <div className="container-max px-4 md:px-8 flex gap-2 overflow-x-auto scrollbar-hide">
          {productCategories.map((cat) => (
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

      {/* Products Grid */}
      <section className="section-padding bg-cream">
        <div className="container-max">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <AnimatePresence mode="popLayout">
              {filtered.map((product, i) => (
                <motion.div
                  key={product.id}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ delay: i * 0.05 }}
                >
                  <div className="card group h-full flex flex-col">
                    <div className="relative h-56 overflow-hidden">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                      {product.badge && (
                        <span className={`badge ${product.badgeColor} absolute top-3 left-3`}>
                          {product.badge}
                        </span>
                      )}
                      <div className="absolute top-3 right-3 bg-white text-primary font-body text-xs px-2 py-1 rounded-full shadow-sm">
                        {product.categoryLabel}
                      </div>
                    </div>
                    <div className="p-5 flex flex-col flex-1">
                      <h3 className="font-heading font-bold text-lg text-charcoal mb-1">{product.name}</h3>
                      <p className="font-body text-sm text-charcoal/60 leading-relaxed mb-3 flex-1">{product.description}</p>
                      
                      {/* Features */}
                      <div className="flex flex-wrap gap-1.5 mb-4">
                        {product.features.slice(0, 3).map((f) => (
                          <span key={f} className="text-xs font-body text-primary/80 bg-primary/8 px-2 py-0.5 rounded-full border border-primary/15">
                            ✓ {f}
                          </span>
                        ))}
                      </div>
                      
                      <div className="flex items-center gap-3 mb-4">
                        <div>
                          <p className="font-heading font-bold text-primary text-xl">{product.price}</p>
                          <p className="font-body text-xs text-charcoal/50">per {product.unit} · Masa simpan {product.shelf}</p>
                        </div>
                        <span className="ml-auto badge bg-green-100 text-green-700">{product.stock}</span>
                      </div>
                      
                      <a
                        href={`https://wa.me/6281234567890?text=Halo,%20saya%20ingin%20memesan%20${encodeURIComponent(product.name)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-wa w-full justify-center text-sm"
                      >
                        <MessageCircle size={16} />
                        Pesan via WhatsApp
                      </a>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* Cara Order */}
      <section className="section-padding bg-white">
        <div className="container-max">
          <SectionTitle badge="Cara Pemesanan" title="Mudah Pesan Produk Kami" />
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 max-w-5xl mx-auto">
            {[
              { step: '01', icon: '🛍️', title: 'Pilih Produk', desc: 'Pilih produk yang Anda inginkan dari katalog di atas.' },
              { step: '02', icon: '💬', title: 'Chat WhatsApp', desc: 'Klik tombol "Pesan via WhatsApp" untuk mulai chat dengan admin kami.' },
              { step: '03', icon: '✅', title: 'Konfirmasi', desc: 'Admin akan konfirmasi ketersediaan, harga, dan opsi pengiriman/pengambilan.' },
              { step: '04', icon: '🚀', title: 'Terima Produk', desc: 'Ambil langsung di lokasi atau terima kiriman via ekspedisi terpercaya.' },
            ].map((item, i) => (
              <ScrollReveal key={item.step} delay={i * 0.1}>
                <div className="text-center p-5">
                  <div className="relative inline-flex mb-4">
                    <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center text-3xl">
                      {item.icon}
                    </div>
                    <span className="absolute -top-2 -right-2 w-7 h-7 bg-primary rounded-full flex items-center justify-center text-white font-heading font-bold text-xs">
                      {item.step}
                    </span>
                  </div>
                  <h3 className="font-heading font-bold text-charcoal mb-2">{item.title}</h3>
                  <p className="font-body text-charcoal/60 text-sm">{item.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
