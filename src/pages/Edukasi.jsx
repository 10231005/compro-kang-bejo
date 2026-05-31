import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle2, Leaf } from 'lucide-react';
import SectionTitle from '../components/ui/SectionTitle';
import ScrollReveal from '../components/ui/ScrollReveal';
import { programs, schedules, testimonials } from '../data/programs';

const programIcons = { pertanian: '🌱', pangan: '🍃', lingkungan: '♻️', k3: '⛑️' };

export default function Edukasi() {
  return (
    <div className="min-h-screen pt-20">
      {/* Hero */}
      <section className="relative py-24 gradient-primary overflow-hidden">
        <div className="absolute inset-0 opacity-10" style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1530836369250-ef72a3f5cda8?w=1400&q=80')`,
          backgroundSize: 'cover', backgroundPosition: 'center',
        }} />
        <div className="container-max px-4 md:px-8 relative z-10 text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <span className="inline-flex items-center gap-2 bg-white/20 text-white text-sm font-heading font-semibold px-4 py-2 rounded-full mb-6 border border-white/30">
              <Leaf size={16} /> Program Edukasi
            </span>
            <h1 className="font-heading font-bold text-4xl md:text-5xl lg:text-6xl text-white mb-6">
              Belajar Langsung dari <span className="text-secondary">Alam</span>
            </h1>
            <p className="font-body text-white/80 text-xl max-w-2xl mx-auto leading-relaxed">
              4 program edukasi berbasis praktik langsung yang dirancang untuk pelajar, mahasiswa, dan masyarakat umum yang ingin mengenal pertanian dan lingkungan.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Programs Grid */}
      <section className="section-padding bg-white">
        <div className="container-max">
          <SectionTitle
            badge="Program Tersedia"
            title="Pilih Program Edukasi Anda"
            subtitle="Setiap program tersedia dalam paket kunjungan grup maupun individual."
          />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {programs.map((prog, i) => (
              <ScrollReveal key={prog.id} delay={i * 0.1}>
                <div className={`card border-2 ${prog.borderColor} hover:border-current p-6 h-full`}>
                  <div className="flex items-start gap-4 mb-4">
                    <div className={`flex-shrink-0 w-16 h-16 bg-gradient-to-br ${prog.color} rounded-2xl flex items-center justify-center text-3xl shadow-lg`}>
                      {programIcons[prog.id]}
                    </div>
                    <div>
                      <h2 className="font-heading font-bold text-xl text-charcoal">{prog.title}</h2>
                      <p className={`text-sm font-body ${prog.textColor}`}>{prog.subtitle}</p>
                    </div>
                  </div>
                  <p className="font-body text-charcoal/70 leading-relaxed mb-5">{prog.longDescription}</p>
                  <div className="space-y-2 mb-5">
                    {prog.features.map((f) => (
                      <div key={f} className="flex items-center gap-2">
                        <CheckCircle2 size={15} className="text-primary flex-shrink-0" />
                        <span className="font-body text-sm text-charcoal/80">{f}</span>
                      </div>
                    ))}
                  </div>
                  <div className="grid grid-cols-3 gap-2 text-center mb-5">
                    <div className={`${prog.bgColor} rounded-xl p-2`}>
                      <p className="text-xs font-body text-charcoal/60">Durasi</p>
                      <p className={`text-xs font-heading font-bold ${prog.textColor}`}>{prog.duration}</p>
                    </div>
                    <div className={`${prog.bgColor} rounded-xl p-2`}>
                      <p className="text-xs font-body text-charcoal/60">Kapasitas</p>
                      <p className={`text-xs font-heading font-bold ${prog.textColor}`}>{prog.capacity}</p>
                    </div>
                    <div className={`${prog.bgColor} rounded-xl p-2`}>
                      <p className="text-xs font-body text-charcoal/60">Target</p>
                      <p className={`text-xs font-heading font-bold ${prog.textColor} truncate`}>{prog.target.split(',')[0]}</p>
                    </div>
                  </div>
                  <Link to={`/edukasi/${prog.slug}`} className="btn-primary w-full justify-center">
                    Detail Program <ArrowRight size={16} />
                  </Link>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Jadwal */}
      <section className="section-padding bg-cream">
        <div className="container-max">
          <SectionTitle
            badge="Jadwal Kegiatan"
            title="Jadwal Program Mingguan"
            subtitle="Kunjungan dapat dilakukan sesuai jadwal berikut. Hubungi kami untuk reservasi grup."
          />
          <ScrollReveal>
            <div className="overflow-x-auto">
              <table className="w-full bg-white rounded-2xl shadow-md overflow-hidden">
                <thead>
                  <tr className="gradient-primary text-white">
                    <th className="px-6 py-4 text-left font-heading font-semibold text-sm">Hari</th>
                    <th className="px-6 py-4 text-left font-heading font-semibold text-sm">Waktu</th>
                    <th className="px-6 py-4 text-left font-heading font-semibold text-sm">Program</th>
                    <th className="px-6 py-4 text-left font-heading font-semibold text-sm">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {schedules.map((s, i) => (
                    <tr key={s.day} className={`border-b border-gray-100 ${i % 2 === 0 ? 'bg-white' : 'bg-gray-50'} hover:bg-primary/5 transition-colors`}>
                      <td className="px-6 py-4 font-heading font-semibold text-charcoal text-sm">{s.day}</td>
                      <td className="px-6 py-4 font-body text-charcoal/70 text-sm">{s.time}</td>
                      <td className="px-6 py-4 font-body text-charcoal/80 text-sm">{s.program}</td>
                      <td className="px-6 py-4">
                        <span className={`badge ${s.status === 'Tersedia' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-600'}`}>
                          {s.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Cara Daftar */}
      <section className="section-padding bg-white">
        <div className="container-max">
          <SectionTitle badge="Cara Daftar" title="Mudah & Cepat" />
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[
              { step: '01', title: 'Hubungi Kami', desc: 'Chat WhatsApp atau telepon untuk konsultasi program dan tanggal kunjungan.', icon: '📞' },
              { step: '02', title: 'Pilih Program', desc: 'Pilih satu atau lebih program edukasi sesuai kebutuhan rombongan.', icon: '📋' },
              { step: '03', title: 'Konfirmasi', desc: 'Admin akan konfirmasi jadwal, biaya, dan persyaratan kunjungan.', icon: '✅' },
              { step: '04', title: 'Datang & Belajar', desc: 'Tiba di lokasi dan nikmati pengalaman edukasi yang menyenangkan!', icon: '🌿' },
            ].map((item, i) => (
              <ScrollReveal key={item.step} delay={i * 0.1}>
                <div className="text-center p-6">
                  <div className="relative inline-block mb-4">
                    <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center text-3xl">
                      {item.icon}
                    </div>
                    <span className="absolute -top-2 -right-2 w-7 h-7 bg-primary rounded-full flex items-center justify-center text-white font-heading font-bold text-xs">
                      {item.step}
                    </span>
                  </div>
                  <h3 className="font-heading font-bold text-charcoal mb-2">{item.title}</h3>
                  <p className="font-body text-charcoal/60 text-sm leading-relaxed">{item.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Testimoni */}
      <section className="section-padding gradient-primary">
        <div className="container-max">
          <SectionTitle badge="Testimoni" title="Kata Mereka" light />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <ScrollReveal key={t.name} delay={i * 0.1}>
                <div className="glass-card p-6 h-full flex flex-col">
                  <div className="flex gap-1 mb-4">
                    {[...Array(t.rating)].map((_, j) => (
                      <span key={j} className="text-amber-400 text-lg">★</span>
                    ))}
                  </div>
                  <p className="font-body text-white/90 leading-relaxed flex-1 mb-6 italic">
                    "{t.text}"
                  </p>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-secondary to-primary-light flex items-center justify-center text-white font-heading font-bold text-sm">
                      {t.avatar}
                    </div>
                    <div>
                      <p className="font-heading font-semibold text-white text-sm">{t.name}</p>
                      <p className="font-body text-white/60 text-xs">{t.role}</p>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 px-4 bg-white text-center">
        <ScrollReveal>
          <h2 className="font-heading font-bold text-3xl md:text-4xl text-charcoal mb-4">
            Tertarik Bergabung?
          </h2>
          <p className="font-body text-charcoal/60 text-lg mb-8">
            Daftarkan kunjungan atau rombongan sekolah Anda sekarang.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="https://wa.me/6281234567890" target="_blank" rel="noopener noreferrer" className="btn-wa">
              Daftar via WhatsApp
            </a>
            <Link to="/kontak" className="btn-secondary">Hubungi Kami</Link>
          </div>
        </ScrollReveal>
      </section>
    </div>
  );
}
