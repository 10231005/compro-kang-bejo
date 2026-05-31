import { Link } from 'react-router-dom';
import { Leaf, MapPin, Phone, Mail, Heart } from 'lucide-react';

function InstagramIcon({ size = 18, className = '' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5"/>
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>
    </svg>
  );
}

const footerLinks = {
  pages: [
    { to: '/', label: 'Beranda' },
    { to: '/tentang', label: 'Tentang Kami' },
    { to: '/edukasi', label: 'Program Edukasi' },
    { to: '/galeri', label: 'Galeri Wisata' },
    { to: '/kontak', label: 'Kontak' },
  ],
  edukasi: [
    { to: '/edukasi/pertanian', label: 'Edukasi Pertanian' },
    { to: '/edukasi/pangan', label: 'Pengolahan Pangan' },
    { to: '/edukasi/lingkungan', label: 'Lingkungan Hidup' },
    { to: '/edukasi/k3', label: 'Keselamatan Kerja' },
  ],
  digital: [
    { to: '/qr', label: 'QR Edukasi Hub' },
    { to: '/mading', label: 'Digital Mading' },
    { to: '/produk', label: 'Katalog Produk' },
  ],
};

export default function Footer() {
  return (
    <footer className="bg-primary-dark text-white">
      {/* Main Footer */}
      <div className="container-max px-4 md:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="p-2 bg-white/10 rounded-xl">
                <Leaf className="w-6 h-6 text-secondary" />
              </div>
              <div>
                <span className="font-heading font-bold text-lg leading-none text-white">
                  Kang Bejo
                </span>
                <p className="text-xs text-white/60 leading-none">Wisata Edukasi Balikpapan</p>
              </div>
            </div>
            <p className="text-white/70 text-sm font-body leading-relaxed mb-6">
              Platform phygital agrowisata yang menggabungkan pengalaman wisata alam dengan edukasi pertanian, pangan, dan lingkungan di Balikpapan, Kalimantan Timur.
            </p>
            {/* Socials */}
            <div className="flex items-center gap-3">
              <a href="https://instagram.com/kangbejo" target="_blank" rel="noopener noreferrer"
                className="p-2.5 bg-white/10 hover:bg-secondary rounded-lg transition-all duration-200">
                <InstagramIcon size={18} />
              </a>
              <a href="https://wa.me/6281234567890" target="_blank" rel="noopener noreferrer"
                className="p-2.5 bg-white/10 hover:bg-[#25D366] rounded-lg transition-all duration-200">
                <svg className="w-[18px] h-[18px]" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading font-semibold text-white mb-4">Halaman</h4>
            <ul className="space-y-2">
              {footerLinks.pages.map((link) => (
                <li key={link.to}>
                  <Link to={link.to} className="text-white/60 hover:text-secondary text-sm font-body transition-colors duration-200">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Edukasi */}
          <div>
            <h4 className="font-heading font-semibold text-white mb-4">Program Edukasi</h4>
            <ul className="space-y-2">
              {footerLinks.edukasi.map((link) => (
                <li key={link.to}>
                  <Link to={link.to} className="text-white/60 hover:text-secondary text-sm font-body transition-colors duration-200">
                    {link.label}
                  </Link>
                </li>
              ))}
              <li className="pt-2 border-t border-white/10">
                <h5 className="font-heading font-semibold text-white text-sm mb-2 mt-2">Digital</h5>
              </li>
              {footerLinks.digital.map((link) => (
                <li key={link.to}>
                  <Link to={link.to} className="text-white/60 hover:text-secondary text-sm font-body transition-colors duration-200">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-heading font-semibold text-white mb-4">Kontak</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-2.5">
                <MapPin size={16} className="text-secondary mt-0.5 flex-shrink-0" />
                <span className="text-white/60 text-sm font-body">
                  Jl. Soekarno-Hatta KM 5, Balikpapan Timur, Kalimantan Timur 76114
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone size={16} className="text-secondary flex-shrink-0" />
                <a href="tel:+6281234567890" className="text-white/60 hover:text-secondary text-sm font-body transition-colors">
                  +62 812-3456-7890
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail size={16} className="text-secondary flex-shrink-0" />
                <a href="mailto:info@kangbejo.id" className="text-white/60 hover:text-secondary text-sm font-body transition-colors">
                  info@kangbejo.id
                </a>
              </li>
            </ul>

            {/* Jam Operasional */}
            <div className="mt-5 p-3 bg-white/5 rounded-xl">
              <p className="text-xs font-heading font-semibold text-secondary mb-2">Jam Operasional</p>
              <p className="text-white/60 text-xs font-body">Senin – Sabtu: 07:00 – 17:00</p>
              <p className="text-white/60 text-xs font-body">Minggu: Tutup</p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10 py-5 px-4">
        <div className="container-max flex flex-col md:flex-row items-center justify-between gap-2 text-center">
          <p className="text-white/40 text-xs font-body">
            © 2026 Wisata Edukasi Kang Bejo Balikpapan. Hak cipta dilindungi.
          </p>
          <p className="text-white/40 text-xs font-body flex items-center gap-1">
            Dibuat dengan <Heart size={12} className="text-red-400" /> untuk UMKM Lokal Kalimantan Timur
          </p>
        </div>
      </div>
    </footer>
  );
}
