import { useParams, Link, Navigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Clock, Users, CheckCircle2, MessageCircle } from 'lucide-react';
import ScrollReveal from '../../components/ui/ScrollReveal';
import { programs } from '../../data/programs';

export default function ProgramDetail() {
  const { slug } = useParams();
  const program = programs.find(p => p.slug === slug);

  if (!program) return <Navigate to="/edukasi" replace />;

  const others = programs.filter(p => p.slug !== slug);

  return (
    <div className="min-h-screen pt-20">
      {/* Hero */}
      <section className={`relative py-20 bg-gradient-to-br ${program.color}`}>
        <div className="absolute inset-0 opacity-20" style={{
          backgroundImage: `url('${program.image}')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }} />
        <div className="absolute inset-0 bg-black/30" />
        <div className="container-max px-4 md:px-8 relative z-10">
          <Link to="/edukasi" className="inline-flex items-center gap-2 text-white/70 hover:text-white mb-6 font-body text-sm transition-colors">
            <ArrowLeft size={16} /> Kembali ke Program
          </Link>
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <h1 className="font-heading font-bold text-4xl md:text-5xl text-white mb-4">{program.title}</h1>
            <p className="font-body text-white/80 text-xl max-w-2xl">{program.subtitle}</p>
          </motion.div>
        </div>
      </section>

      <section className="section-padding bg-cream">
        <div className="container-max">
          <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-6">
              <ScrollReveal>
                <div className="bg-white rounded-2xl p-6 shadow-sm">
                  <h2 className="font-heading font-bold text-xl text-charcoal mb-4">Tentang Program</h2>
                  <p className="font-body text-charcoal/70 leading-relaxed text-lg">{program.longDescription}</p>
                </div>
              </ScrollReveal>

              <ScrollReveal delay={0.1}>
                <div className="bg-white rounded-2xl overflow-hidden shadow-sm">
                  <img src={program.image} alt={program.title} className="w-full h-64 object-cover" />
                  <div className="p-6">
                    <h2 className="font-heading font-bold text-xl text-charcoal mb-4">Yang Akan Dipelajari</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {program.features.map((f) => (
                        <div key={f} className="flex items-center gap-2.5">
                          <CheckCircle2 size={18} className="text-primary flex-shrink-0" />
                          <span className="font-body text-charcoal/80">{f}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            </div>

            {/* Sidebar */}
            <div className="space-y-5">
              <ScrollReveal delay={0.2}>
                <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 sticky top-24">
                  <h3 className="font-heading font-bold text-charcoal mb-4">Info Program</h3>
                  <div className="space-y-4">
                    <div className="flex items-center gap-3">
                      <div className={`w-10 h-10 ${program.bgColor} rounded-xl flex items-center justify-center`}>
                        <Clock size={18} className={program.textColor} />
                      </div>
                      <div>
                        <p className="font-body text-xs text-charcoal/50">Durasi</p>
                        <p className="font-heading font-semibold text-charcoal text-sm">{program.duration}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className={`w-10 h-10 ${program.bgColor} rounded-xl flex items-center justify-center`}>
                        <Users size={18} className={program.textColor} />
                      </div>
                      <div>
                        <p className="font-body text-xs text-charcoal/50">Kapasitas</p>
                        <p className="font-heading font-semibold text-charcoal text-sm">{program.capacity}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className={`w-10 h-10 ${program.bgColor} rounded-xl flex items-center justify-center text-lg`}>
                        🎓
                      </div>
                      <div>
                        <p className="font-body text-xs text-charcoal/50">Target Peserta</p>
                        <p className="font-heading font-semibold text-charcoal text-sm">{program.target}</p>
                      </div>
                    </div>
                  </div>
                  <div className="mt-5 pt-5 border-t border-gray-100 space-y-2">
                    <a href="https://wa.me/6281234567890" target="_blank" rel="noopener noreferrer" className="btn-wa w-full justify-center text-sm">
                      <MessageCircle size={16} /> Daftar via WhatsApp
                    </a>
                    <Link to="/kontak" className="btn-secondary w-full justify-center text-sm">
                      Info Selengkapnya
                    </Link>
                  </div>
                </div>
              </ScrollReveal>

              <ScrollReveal delay={0.3}>
                <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
                  <h3 className="font-heading font-semibold text-charcoal text-sm mb-4">Program Lainnya</h3>
                  <div className="space-y-3">
                    {others.map((p) => (
                      <Link key={p.id} to={`/edukasi/${p.slug}`} className="flex items-center gap-3 p-2 rounded-xl hover:bg-gray-50 transition-colors group">
                        <div className={`w-10 h-10 bg-gradient-to-br ${p.color} rounded-xl flex items-center justify-center text-lg`}>
                          {['🌱', '🍃', '♻️', '⛑️'][['pertanian','pangan','lingkungan','k3'].indexOf(p.id)]}
                        </div>
                        <p className="font-heading font-semibold text-charcoal text-sm group-hover:text-primary transition-colors">{p.title}</p>
                      </Link>
                    ))}
                  </div>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
