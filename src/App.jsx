import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { useEffect } from 'react';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import Home from './pages/Home';
import Tentang from './pages/Tentang';
import Edukasi from './pages/Edukasi';
import ProgramDetail from './pages/edukasi/ProgramDetail';
import QRHub from './pages/QRHub';
import QRDetail from './pages/qr/QRDetail';
import Mading from './pages/Mading';
import Galeri from './pages/Galeri';
import Produk from './pages/Produk';
import Kontak from './pages/Kontak';

// Scroll to top on route change
function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [pathname]);
  return null;
}

// Page wrapper with entrance animation
function PageTransition({ children }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.3, ease: 'easeOut' }}
    >
      {children}
    </motion.div>
  );
}

// 404 Not Found
function NotFound() {
  return (
    <div className="min-h-screen pt-20 flex items-center justify-center bg-cream">
      <div className="text-center px-4">
        <div className="text-8xl mb-6">🌿</div>
        <h1 className="font-heading font-bold text-4xl text-charcoal mb-4">Halaman Tidak Ditemukan</h1>
        <p className="font-body text-charcoal/60 mb-8">Maaf, halaman yang Anda cari tidak tersedia.</p>
        <a href="/" className="btn-primary">Kembali ke Beranda</a>
      </div>
    </div>
  );
}

// WhatsApp floating button
function WhatsAppFloat() {
  return (
    <a
      href="https://wa.me/6281234567890?text=Halo%20Kang%20Bejo!"
      target="_blank"
      rel="noopener noreferrer"
      className="whatsapp-float"
      aria-label="Chat WhatsApp Kang Bejo"
    >
      <motion.div
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        animate={{ scale: [1, 1.05, 1] }}
        transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
        className="w-14 h-14 bg-[#25D366] rounded-full flex items-center justify-center shadow-xl hover:shadow-2xl"
      >
        <svg className="w-7 h-7 text-white" fill="currentColor" viewBox="0 0 24 24">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
        </svg>
      </motion.div>
    </a>
  );
}

function AppRoutes() {
  const location = useLocation();
  return (
    <>
      <ScrollToTop />
      <Navbar />
      <main>
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={<PageTransition><Home /></PageTransition>} />
            <Route path="/tentang" element={<PageTransition><Tentang /></PageTransition>} />
            <Route path="/edukasi" element={<PageTransition><Edukasi /></PageTransition>} />
            <Route path="/edukasi/:slug" element={<PageTransition><ProgramDetail /></PageTransition>} />
            <Route path="/qr" element={<PageTransition><QRHub /></PageTransition>} />
            <Route path="/qr/:slug" element={<PageTransition><QRDetail /></PageTransition>} />
            <Route path="/mading" element={<PageTransition><Mading /></PageTransition>} />
            <Route path="/galeri" element={<PageTransition><Galeri /></PageTransition>} />
            <Route path="/produk" element={<PageTransition><Produk /></PageTransition>} />
            <Route path="/kontak" element={<PageTransition><Kontak /></PageTransition>} />
            <Route path="*" element={<PageTransition><NotFound /></PageTransition>} />
          </Routes>
        </AnimatePresence>
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  );
}

export default function App() {
  return (
    <Router>
      <AppRoutes />
    </Router>
  );
}
