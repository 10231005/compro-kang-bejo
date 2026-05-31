import { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Clock, Send, MessageCircle, ChevronDown } from 'lucide-react';

function InstagramIcon({ size = 18, className = '' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5"/>
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>
    </svg>
  );
}
import SectionTitle from '../components/ui/SectionTitle';
import ScrollReveal from '../components/ui/ScrollReveal';

const faqs = [
  { q: 'Apakah harus reservasi terlebih dahulu?', a: 'Untuk kunjungan grup (lebih dari 10 orang), reservasi minimal H-3 sangat disarankan. Untuk kunjungan individu bisa datang langsung pada jam operasional.' },
  { q: 'Berapa biaya masuk wisata edukasi?', a: 'Harga bervariasi tergantung paket program yang dipilih. Hubungi kami via WhatsApp untuk informasi harga terkini dan promo grup.' },
  { q: 'Apakah tersedia area parkir?', a: 'Ya, kami menyediakan area parkir gratis untuk motor dan mobil. Untuk bus besar harap konfirmasi terlebih dahulu.' },
  { q: 'Bagaimana cara scan QR Code di lokasi?', a: 'Cukup buka aplikasi kamera bawaan HP (iOS atau Android) dan arahkan ke QR Code. Browser akan otomatis membuka halaman edukasi.' },
  { q: 'Apakah produk bisa dikirim ke luar Balikpapan?', a: 'Ya, kami menerima pemesanan dan pengiriman produk ke seluruh Indonesia melalui ekspedisi J&T, Sicepat, dan JNE.' },
];

export default function Kontak() {
  const [openFaq, setOpenFaq] = useState(null);
  const [form, setForm] = useState({ name: '', email: '', pesan: '' });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => setSent(false), 4000);
    setForm({ name: '', email: '', pesan: '' });
  };

  return (
    <div className="min-h-screen pt-20">
      {/* Hero */}
      <section className="relative py-20 gradient-primary">
        <div className="absolute inset-0 opacity-10" style={{
          backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)',
          backgroundSize: '25px 25px',
        }} />
        <div className="container-max px-4 md:px-8 relative z-10 text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <h1 className="font-heading font-bold text-4xl md:text-5xl text-white mb-4">
              Hubungi <span className="text-secondary">Kami</span>
            </h1>
            <p className="font-body text-white/70 text-xl max-w-xl mx-auto">
              Ada pertanyaan, ingin reservasi kunjungan, atau butuh informasi produk? Tim kami siap membantu!
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Info + Form */}
      <section className="section-padding bg-cream">
        <div className="container-max">
          <div className="grid lg:grid-cols-2 gap-10">
            {/* Info */}
            <ScrollReveal>
              <div className="space-y-6">
                <div>
                  <h2 className="font-heading font-bold text-2xl text-charcoal mb-6">Informasi Kontak</h2>
                  <div className="space-y-4">
                    {[
                      { icon: MapPin, label: 'Alamat', value: 'Jl. Soekarno-Hatta KM 5, Balikpapan Timur, Kalimantan Timur 76114', href: 'https://maps.google.com', color: 'text-primary' },
                      { icon: Phone, label: 'Telepon', value: '+62 812-3456-7890', href: 'tel:+6281234567890', color: 'text-primary' },
                      { icon: Mail, label: 'Email', value: 'info@kangbejo.id', href: 'mailto:info@kangbejo.id', color: 'text-primary' },
                      { icon: InstagramIcon, label: 'Instagram', value: '@wisatakangbejo', href: 'https://instagram.com/wisatakangbejo', color: 'text-pink-600' },
                    ].map(({ icon: Icon, label, value, href, color }) => (
                      <div key={label} className="flex items-start gap-4 p-4 bg-white rounded-2xl shadow-sm border border-gray-100">
                        <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center flex-shrink-0">
                          <Icon size={18} className={color} />
                        </div>
                        <div>
                          <p className="font-heading font-semibold text-charcoal text-sm">{label}</p>
                          <a href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer"
                            className="font-body text-charcoal/70 hover:text-primary transition-colors text-sm">
                            {value}
                          </a>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Jam Operasional */}
                <div className="p-5 bg-white rounded-2xl shadow-sm border border-gray-100">
                  <div className="flex items-center gap-2 mb-4">
                    <Clock size={18} className="text-primary" />
                    <h3 className="font-heading font-bold text-charcoal">Jam Operasional</h3>
                  </div>
                  <table className="w-full text-sm font-body">
                    <tbody>
                      {[
                        ['Senin – Jumat', '08:00 – 17:00', true],
                        ['Sabtu', '07:00 – 12:00', true],
                        ['Minggu', 'Tutup', false],
                      ].map(([day, time, open]) => (
                        <tr key={day} className="border-b border-gray-100 last:border-0">
                          <td className="py-2.5 text-charcoal/70">{day}</td>
                          <td className="py-2.5 text-right">
                            <span className={`font-semibold ${open ? 'text-primary' : 'text-red-500'}`}>{time}</span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* WhatsApp CTA */}
                <a
                  href="https://wa.me/6281234567890?text=Halo%20Kang%20Bejo!%20Saya%20ingin%20bertanya."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-wa w-full justify-center text-base py-4"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                  </svg>
                  Chat Langsung di WhatsApp
                </a>
              </div>
            </ScrollReveal>

            {/* Form */}
            <ScrollReveal delay={0.2}>
              <div className="bg-white rounded-3xl p-8 shadow-lg border border-gray-100">
                <h2 className="font-heading font-bold text-2xl text-charcoal mb-2">Kirim Pesan</h2>
                <p className="font-body text-charcoal/60 text-sm mb-6">Isi formulir di bawah, kami akan membalas dalam 1x24 jam.</p>
                
                {sent ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center py-10"
                  >
                    <div className="text-5xl mb-4">✅</div>
                    <h3 className="font-heading font-bold text-primary text-xl mb-2">Pesan Terkirim!</h3>
                    <p className="font-body text-charcoal/60">Terima kasih! Tim kami akan segera menghubungi Anda.</p>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                      <label className="block font-heading font-semibold text-charcoal text-sm mb-1.5" htmlFor="name">Nama Lengkap *</label>
                      <input
                        id="name"
                        type="text"
                        required
                        placeholder="Masukkan nama Anda"
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        className="input-field"
                      />
                    </div>
                    <div>
                      <label className="block font-heading font-semibold text-charcoal text-sm mb-1.5" htmlFor="email">Alamat Email *</label>
                      <input
                        id="email"
                        type="email"
                        required
                        placeholder="nama@email.com"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        className="input-field"
                      />
                    </div>
                    <div>
                      <label className="block font-heading font-semibold text-charcoal text-sm mb-1.5" htmlFor="pesan">Pesan *</label>
                      <textarea
                        id="pesan"
                        required
                        rows={5}
                        placeholder="Tuliskan pertanyaan atau pesan Anda..."
                        value={form.pesan}
                        onChange={(e) => setForm({ ...form, pesan: e.target.value })}
                        className="input-field resize-none"
                      />
                    </div>
                    <button type="submit" className="btn-primary w-full justify-center py-4">
                      <Send size={18} />
                      Kirim Pesan
                    </button>
                  </form>
                )}
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Map */}
      <section className="px-4 md:px-8 pb-0">
        <div className="container-max">
          <div className="rounded-3xl overflow-hidden shadow-2xl h-72 md:h-96">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d127792.42068890505!2d116.7779744!3d-1.2654188!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2df14f5619d49ab9%3A0x9f5975c7e41d48ba!2sBalikpapan%2C%20Kota%20Balikpapan%2C%20Kalimantan%20Timur!5e0!3m2!1sid!2sid!4v1700000000000!5m2!1sid!2sid"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Peta Lokasi Kang Bejo Balikpapan"
            />
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section-padding bg-cream">
        <div className="container-max max-w-3xl">
          <SectionTitle badge="FAQ" title="Pertanyaan Umum" center={false} />
          <div className="space-y-3">
            {faqs.map((faq, i) => (
              <ScrollReveal key={i} delay={i * 0.05}>
                <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm">
                  <button
                    onClick={() => setOpenFaq(openFaq === i ? null : i)}
                    className="w-full flex items-center justify-between p-5 text-left"
                  >
                    <span className="font-heading font-semibold text-charcoal text-sm pr-4">{faq.q}</span>
                    <ChevronDown
                      size={18}
                      className={`text-primary flex-shrink-0 transition-transform duration-200 ${openFaq === i ? 'rotate-180' : ''}`}
                    />
                  </button>
                  <motion.div
                    initial={false}
                    animate={{ height: openFaq === i ? 'auto' : 0 }}
                    transition={{ duration: 0.25 }}
                    className="overflow-hidden"
                  >
                    <div className="px-5 pb-5 font-body text-charcoal/70 text-sm leading-relaxed border-t border-gray-100 pt-4">
                      {faq.a}
                    </div>
                  </motion.div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
