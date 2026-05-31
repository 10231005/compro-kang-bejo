import { useParams, Link, Navigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Download, Share2 } from 'lucide-react';
import { QRCodeSVG, QRCodeCanvas } from 'qrcode.react';
import ScrollReveal from '../../components/ui/ScrollReveal';
import { qrCodes } from '../../data/qrCodes';

export default function QRDetail() {
  const { slug } = useParams();
  const qr = qrCodes.find(q => q.slug === slug);

  if (!qr) return <Navigate to="/qr" replace />;

  const otherQRs = qrCodes.filter(q => q.slug !== slug);

  return (
    <div className="min-h-screen pt-20">
      {/* Hero */}
      <section className={`relative py-20 bg-gradient-to-br ${qr.color}`}>
        <div className="absolute inset-0 opacity-10" style={{
          backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)',
          backgroundSize: '20px 20px',
        }} />
        <div className="container-max px-4 md:px-8 relative z-10">
          <Link to="/qr" className="inline-flex items-center gap-2 text-white/70 hover:text-white mb-6 font-body text-sm transition-colors">
            <ArrowLeft size={16} /> Kembali ke QR Hub
          </Link>
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <div className="flex items-center gap-4 mb-4">
              <span className="text-5xl">{qr.icon}</span>
              <div>
                <span className="font-mono text-white/60 text-sm">{qr.code}</span>
                <h1 className="font-heading font-bold text-3xl md:text-4xl text-white">{qr.title}</h1>
              </div>
            </div>
            <p className="font-body text-white/80 text-lg max-w-2xl">{qr.description}</p>
          </motion.div>
        </div>
      </section>

      {/* Content */}
      <section className="section-padding bg-cream">
        <div className="container-max">
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-6">
              <ScrollReveal>
                <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                  <p className="font-body text-charcoal/80 text-lg leading-relaxed">{qr.content.intro}</p>
                </div>
              </ScrollReveal>

              {qr.content.sections.map((section, i) => (
                <ScrollReveal key={i} delay={i * 0.1}>
                  <div className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100">
                    {section.image && (
                      <img src={section.image} alt={section.title} className="w-full h-48 object-cover" />
                    )}
                    <div className="p-6">
                      <h2 className="font-heading font-bold text-xl text-charcoal mb-3">{section.title}</h2>
                      <p className="font-body text-charcoal/70 leading-relaxed">{section.body}</p>
                    </div>
                  </div>
                </ScrollReveal>
              ))}

              {/* Videos */}
              {qr.content.videos && (
                <div className="space-y-4">
                  <h2 className="font-heading font-bold text-xl text-charcoal">Video Edukasi</h2>
                  {qr.content.videos.map((vid, i) => (
                    <ScrollReveal key={i} delay={i * 0.1}>
                      <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 flex items-center gap-4">
                        <div className="w-14 h-14 bg-purple-100 rounded-xl flex items-center justify-center text-2xl flex-shrink-0">▶️</div>
                        <div className="flex-1">
                          <p className="font-heading font-semibold text-charcoal text-sm">{vid.title}</p>
                          <p className="font-body text-charcoal/50 text-xs">{vid.duration}</p>
                        </div>
                        <span className="badge badge-primary">Tonton</span>
                      </div>
                    </ScrollReveal>
                  ))}
                </div>
              )}

              {/* Quiz */}
              {qr.content.quiz.length > 0 && (
                <ScrollReveal>
                  <div className="bg-gradient-to-br from-primary to-primary-light rounded-2xl p-6 text-white">
                    <h2 className="font-heading font-bold text-xl mb-4">🎯 Kuis Singkat</h2>
                    {qr.content.quiz.map((q, qi) => (
                      <div key={qi} className="mb-6">
                        <p className="font-heading font-semibold mb-3">{q.question}</p>
                        <div className="grid grid-cols-2 gap-2">
                          {q.options.map((opt, oi) => (
                            <button
                              key={oi}
                              className={`p-3 rounded-xl text-left text-sm font-body transition-all duration-200
                                ${oi === q.answer ? 'bg-secondary text-primary font-semibold' : 'bg-white/20 hover:bg-white/30 text-white'}`}
                            >
                              {oi === q.answer ? '✅ ' : ''}{opt}
                            </button>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </ScrollReveal>
              )}
            </div>

            {/* Sidebar: QR */}
            <div className="space-y-6">
              <ScrollReveal delay={0.2}>
                <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 text-center sticky top-24">
                  <p className="font-heading font-semibold text-charcoal text-sm mb-4">QR Code Halaman Ini</p>
                  <div className="inline-block bg-white p-4 rounded-2xl shadow-md border border-gray-100 mb-4">
                    <QRCodeSVG value={qr.url} size={160} level="H" />
                  </div>
                  <p className="font-mono text-xs text-charcoal/40 mb-4 break-all">{qr.url}</p>
                  <div className="flex gap-2">
                    <button className="flex-1 btn-secondary text-xs py-2 px-3 justify-center">
                      <Share2 size={14} />
                      Bagikan
                    </button>
                  </div>
                  <div className="mt-4 pt-4 border-t border-gray-100">
                    <p className="font-body text-xs text-charcoal/50">Total Scan</p>
                    <p className={`font-heading font-bold text-2xl ${qr.textColor}`}>{qr.totalScans.toLocaleString()}</p>
                  </div>
                </div>
              </ScrollReveal>

              {/* Related QRs */}
              <ScrollReveal delay={0.3}>
                <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
                  <h3 className="font-heading font-semibold text-charcoal text-sm mb-4">QR Edukasi Lainnya</h3>
                  <div className="space-y-3">
                    {otherQRs.slice(0, 3).map((other) => (
                      <Link
                        key={other.id}
                        to={`/qr/${other.slug}`}
                        className="flex items-center gap-3 p-3 rounded-xl hover:bg-gray-50 transition-colors group"
                      >
                        <div className={`w-10 h-10 bg-gradient-to-br ${other.color} rounded-xl flex items-center justify-center text-lg flex-shrink-0`}>
                          {other.icon}
                        </div>
                        <div>
                          <p className="font-heading font-semibold text-charcoal text-sm group-hover:text-primary transition-colors">{other.title}</p>
                          <p className="font-body text-xs text-charcoal/50">{other.code}</p>
                        </div>
                      </Link>
                    ))}
                    <Link to="/qr" className="flex items-center gap-1 text-primary font-heading font-semibold text-sm mt-2 hover:underline">
                      Lihat semua QR →
                    </Link>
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
