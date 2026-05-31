import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Timeline, Award, Users, Target } from 'lucide-react';
import SectionTitle from '../components/ui/SectionTitle';
import ScrollReveal from '../components/ui/ScrollReveal';
import { teamMembers, partners, timeline } from '../data/team';

export default function Tentang() {
  return (
    <div className="min-h-screen pt-20">
      {/* Hero */}
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0" style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=1400&q=80')`,
          backgroundSize: 'cover', backgroundPosition: 'center',
        }} />
        <div className="absolute inset-0 bg-primary-dark/75" />
        <div className="container-max px-4 md:px-8 relative z-10 text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <span className="badge bg-white/20 text-white mb-6 inline-flex border border-white/30">Tentang Kami</span>
            <h1 className="font-heading font-bold text-4xl md:text-6xl text-white mb-6">
              Mengenal Lebih Dekat <br className="hidden md:block" />
              <span className="text-secondary">Kang Bejo</span>
            </h1>
            <p className="font-body text-white/80 text-xl max-w-2xl mx-auto">
              Platform phygital agrowisata yang lahir dari semangat memberdayakan komunitas lokal melalui edukasi pertanian dan pangan.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Visi & Misi */}
      <section className="section-padding bg-white">
        <div className="container-max">
          <SectionTitle badge="Visi & Misi" title="Fondasi yang Kami Pegang" />
          <div className="grid md:grid-cols-2 gap-8">
            <ScrollReveal>
              <div className="card border-2 border-primary/20 p-8 h-full">
                <div className="w-14 h-14 bg-gradient-to-br from-primary to-primary-light rounded-2xl flex items-center justify-center text-3xl mb-5 shadow-lg">
                  🎯
                </div>
                <h3 className="font-heading font-bold text-2xl text-charcoal mb-4">Visi</h3>
                <p className="font-body text-charcoal/70 leading-relaxed text-lg">
                  Menjadi pusat wisata edukasi agrikultur terdepan di Kalimantan Timur yang menginspirasi generasi muda untuk mencintai pertanian, alam, dan ketahanan pangan lokal.
                </p>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={0.1}>
              <div className="card border-2 border-secondary/20 p-8 h-full">
                <div className="w-14 h-14 bg-gradient-to-br from-secondary to-primary rounded-2xl flex items-center justify-center text-3xl mb-5 shadow-lg">
                  🚀
                </div>
                <h3 className="font-heading font-bold text-2xl text-charcoal mb-4">Misi</h3>
                <ul className="space-y-3">
                  {[
                    'Menyelenggarakan edukasi pertanian berbasis praktik langsung',
                    'Memberdayakan UMKM lokal melalui platform digital',
                    'Menyebarkan kesadaran lingkungan hidup berkelanjutan',
                    'Mengintegrasikan teknologi digital dalam wisata alam',
                    'Menjadi rujukan agrowisata edukatif skala nasional',
                  ].map((m, i) => (
                    <li key={i} className="flex items-start gap-2.5">
                      <span className="text-secondary font-bold mt-0.5">✓</span>
                      <span className="font-body text-charcoal/70 text-sm">{m}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Nilai-Nilai */}
      <section className="section-padding bg-cream">
        <div className="container-max">
          <SectionTitle badge="Nilai-Nilai" title="Yang Kami Junjung Tinggi" />
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { icon: '🌱', title: 'Edukasi', desc: 'Belajar adalah hak semua orang. Kami hadirkan edukasi yang inklusif dan menyenangkan.', color: 'from-green-400 to-emerald-600' },
              { icon: '🌍', title: 'Lingkungan', desc: 'Setiap keputusan mempertimbangkan dampak terhadap alam dan generasi mendatang.', color: 'from-teal-400 to-cyan-600' },
              { icon: '🤝', title: 'Komunitas', desc: 'Membangun ekosistem yang saling mendukung antara petani, pelajar, dan UMKM.', color: 'from-blue-400 to-indigo-600' },
              { icon: '💡', title: 'Inovasi', desc: 'Mengadopsi teknologi modern untuk meningkatkan nilai dan aksesibilitas wisata edukasi.', color: 'from-amber-400 to-orange-600' },
            ].map((val, i) => (
              <ScrollReveal key={val.title} delay={i * 0.1}>
                <div className="card p-6 text-center h-full">
                  <div className={`w-16 h-16 bg-gradient-to-br ${val.color} rounded-2xl flex items-center justify-center text-3xl mx-auto mb-4 shadow-lg`}>
                    {val.icon}
                  </div>
                  <h3 className="font-heading font-bold text-lg text-charcoal mb-2">{val.title}</h3>
                  <p className="font-body text-sm text-charcoal/60 leading-relaxed">{val.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="section-padding bg-white">
        <div className="container-max">
          <SectionTitle badge="Perjalanan Kami" title="Sejarah Kang Bejo" />
          <div className="relative max-w-3xl mx-auto">
            <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-0.5 bg-primary/20 transform md:-translate-x-1/2" />
            {timeline.map((item, i) => (
              <ScrollReveal key={item.year} delay={i * 0.1}>
                <div className={`relative flex gap-8 mb-8 ${i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} items-start`}>
                  <div className="absolute left-8 md:left-1/2 transform -translate-x-1/2 w-5 h-5 bg-primary rounded-full border-4 border-white shadow-md z-10" style={{ top: '12px' }} />
                  <div className={`ml-16 md:ml-0 md:w-1/2 ${i % 2 === 0 ? 'md:pr-12 md:text-right' : 'md:pl-12'}`}>
                    <span className="font-heading font-bold text-primary text-lg">{item.year}</span>
                    <h3 className="font-heading font-bold text-charcoal mt-1 mb-2">{item.title}</h3>
                    <p className="font-body text-charcoal/60 text-sm leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Tim */}
      <section className="section-padding bg-cream">
        <div className="container-max">
          <SectionTitle badge="Tim Pengelola" title="Orang-Orang di Balik Kang Bejo" />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {teamMembers.map((member, i) => (
              <ScrollReveal key={member.id} delay={i * 0.1}>
                <div className="card p-6 text-center h-full">
                  <div className={`w-20 h-20 bg-gradient-to-br ${member.color} rounded-2xl flex items-center justify-center text-white font-heading font-bold text-2xl mx-auto mb-4 shadow-lg`}>
                    {member.avatar}
                  </div>
                  <h3 className="font-heading font-bold text-charcoal mb-1">{member.name}</h3>
                  <p className="font-body text-primary text-sm mb-3">{member.role}</p>
                  <p className="font-body text-charcoal/60 text-xs leading-relaxed">{member.bio}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Mitra */}
      <section className="section-padding bg-white">
        <div className="container-max">
          <SectionTitle badge="Mitra & Dukungan" title="Didukung Oleh" />
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {partners.map((partner, i) => (
              <ScrollReveal key={partner.name} delay={i * 0.05}>
                <div className="card p-4 text-center hover:border-primary/30 hover:shadow-md border border-gray-100">
                  <div className="text-4xl mb-3">{partner.logo}</div>
                  <p className="font-heading font-semibold text-charcoal text-xs leading-snug">{partner.name}</p>
                  <span className="badge badge-primary mt-2 text-[10px]">{partner.type}</span>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
