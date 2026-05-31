import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Scan, ArrowRight, BarChart2, CheckCircle } from 'lucide-react';
import { QRCodeSVG } from 'qrcode.react';
import SectionTitle from '../components/ui/SectionTitle';
import ScrollReveal from '../components/ui/ScrollReveal';
import { qrCodes } from '../data/qrCodes';

export default function QRHub() {
  const totalScans = qrCodes.reduce((a, q) => a + q.totalScans, 0);

  return (
    <div className="min-h-screen pt-20">
      {/* Hero */}
      <section className="relative py-24 gradient-primary overflow-hidden">
        <div className="absolute inset-0 opacity-5" style={{
          backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)',
          backgroundSize: '25px 25px',
        }} />
        <div className="container-max px-4 md:px-8 relative z-10 text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <div className="inline-flex items-center justify-center w-20 h-20 bg-white/20 rounded-3xl mb-6 backdrop-blur-sm border border-white/30">
              <Scan className="w-10 h-10 text-white" />
            </div>
            <h1 className="font-heading font-bold text-4xl md:text-5xl lg:text-6xl text-white mb-6">
              QR Edukasi <span className="text-secondary">Hub</span>
            </h1>
            <p className="font-body text-white/80 text-xl max-w-2xl mx-auto mb-8">
              Scan QR Code di titik-titik wisata untuk mengakses konten edukasi interaktif. Tersedia 5 kategori dengan ratusan materi pembelajaran.
            </p>
            <div className="flex flex-wrap justify-center gap-4 text-white/70 font-body text-sm">
              <span className="flex items-center gap-2 bg-white/10 px-4 py-2 rounded-full">
                📱 Cukup gunakan kamera HP
              </span>
              <span className="flex items-center gap-2 bg-white/10 px-4 py-2 rounded-full">
                ⚡ Load kurang dari 3 detik
              </span>
              <span className="flex items-center gap-2 bg-white/10 px-4 py-2 rounded-full">
                📚 Konten selalu diperbarui
              </span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* QR Cards */}
      <section className="section-padding bg-cream">
        <div className="container-max">
          <SectionTitle
            badge="Kategori QR"
            title="5 Titik QR Edukatif"
            subtitle="Tersebar di seluruh area wisata. Temukan dan scan untuk belajar langsung!"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {qrCodes.map((qr, i) => (
              <ScrollReveal key={qr.id} delay={i * 0.1}>
                <Link to={`/qr/${qr.slug}`} className="card group h-full flex flex-col p-6 border-2 border-transparent hover:border-primary/20">
                  <div className="flex items-center justify-between mb-4">
                    <div className={`w-14 h-14 bg-gradient-to-br ${qr.color} rounded-2xl flex items-center justify-center text-3xl shadow-lg group-hover:scale-110 transition-transform`}>
                      {qr.icon}
                    </div>
                    <span className={`badge ${qr.bgColor} ${qr.textColor} text-xs font-mono`}>{qr.code}</span>
                  </div>
                  <h3 className="font-heading font-bold text-xl text-charcoal mb-2 group-hover:text-primary transition-colors">
                    {qr.title}
                  </h3>
                  <p className="font-body text-charcoal/60 text-sm leading-relaxed flex-1 mb-5">
                    {qr.description}
                  </p>
                  {/* QR Preview */}
                  <div className="flex items-center gap-4 p-3 bg-gray-50 rounded-xl mb-4">
                    <div className="bg-white p-1.5 rounded-lg shadow-sm">
                      <QRCodeSVG value={qr.url} size={56} level="M" />
                    </div>
                    <div>
                      <p className="font-body text-xs text-charcoal/50 mb-1">Total Scan</p>
                      <p className={`font-heading font-bold text-lg ${qr.textColor}`}>
                        {qr.totalScans.toLocaleString()}
                      </p>
                      <p className="font-body text-xs text-charcoal/40">{qr.url}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-1 text-primary font-heading font-semibold text-sm">
                    Lihat Konten Lengkap <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                  </div>
                </Link>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Cara Pakai */}
      <section className="section-padding bg-white">
        <div className="container-max">
          <SectionTitle badge="Cara Penggunaan" title="Mudah dalam 3 Langkah" />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {[
              { step: 1, icon: '🗺️', title: 'Temukan Titik QR', desc: 'Cari papan QR Code yang terpasang di berbagai titik strategis area wisata Kang Bejo.' },
              { step: 2, icon: '📱', title: 'Scan dengan Kamera', desc: 'Buka aplikasi kamera HP Anda (iOS/Android) dan arahkan ke QR Code. Tidak perlu aplikasi tambahan.' },
              { step: 3, icon: '📚', title: 'Baca & Belajar', desc: 'Browser akan otomatis membuka halaman edukasi lengkap dengan artikel, infografis, video, dan kuis.' },
            ].map((item, i) => (
              <ScrollReveal key={item.step} delay={i * 0.1}>
                <div className="text-center">
                  <div className="relative inline-flex">
                    <div className="w-24 h-24 bg-primary/10 rounded-3xl flex items-center justify-center text-5xl mb-5">
                      {item.icon}
                    </div>
                    <span className="absolute -top-2 -right-2 w-8 h-8 bg-primary rounded-full text-white font-heading font-bold flex items-center justify-center">
                      {item.step}
                    </span>
                  </div>
                  <h3 className="font-heading font-bold text-xl text-charcoal mb-3">{item.title}</h3>
                  <p className="font-body text-charcoal/60 leading-relaxed">{item.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-12 bg-primary/5">
        <div className="container-max px-4 md:px-8">
          <div className="grid grid-cols-2 md:grid-cols-3 gap-6 text-center">
            <ScrollReveal>
              <div className="p-6 bg-white rounded-2xl shadow-sm">
                <p className="font-heading font-bold text-4xl text-primary mb-1">{totalScans.toLocaleString()}</p>
                <p className="font-body text-charcoal/60 text-sm">Total QR Scan</p>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={0.1}>
              <div className="p-6 bg-white rounded-2xl shadow-sm">
                <p className="font-heading font-bold text-4xl text-primary mb-1">5</p>
                <p className="font-body text-charcoal/60 text-sm">Konten Aktif</p>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={0.2}>
              <div className="p-6 bg-white rounded-2xl shadow-sm col-span-2 md:col-span-1">
                <p className="font-heading font-bold text-4xl text-primary mb-1">{'<3s'}</p>
                <p className="font-body text-charcoal/60 text-sm">Waktu Load Rata-rata</p>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>
    </div>
  );
}
