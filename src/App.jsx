import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import Navbar from './components/Navbar/Navbar';
import Footer from './components/Footer/Footer';
import WhatsAppButton from './components/WhatsAppButton/WhatsAppButton';
import Home from './pages/Home/Home';
import About from './pages/About/About';
import Menu from './pages/Menu/Menu';
import Gallery from './pages/Gallery/Gallery';
import Contact from './pages/Contact/Contact';

// Scroll to top on route change
const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname]);
  return null;
};

// Page title updater
const PAGE_TITLES = {
  '/':        'Urban Plate — Taste. Crafted. Remembered.',
  '/about':   'About Us | Urban Plate',
  '/menu':    'Our Menu | Urban Plate',
  '/gallery': 'Gallery | Urban Plate',
  '/contact': 'Contact & Reservations | Urban Plate',
};

const TitleUpdater = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    document.title = PAGE_TITLES[pathname] ?? 'Urban Plate';
  }, [pathname]);
  return null;
};

const App = () => (
  <BrowserRouter>
    <ScrollToTop />
    <TitleUpdater />
    <Navbar />
    <Routes>
      <Route path="/"        element={<Home />}    />
      <Route path="/about"   element={<About />}   />
      <Route path="/menu"    element={<Menu />}    />
      <Route path="/gallery" element={<Gallery />} />
      <Route path="/contact" element={<Contact />} />
      {/* 404 fallback */}
      <Route path="*" element={<Home />} />
    </Routes>
    <Footer />
    <WhatsAppButton />
  </BrowserRouter>
);

export default App;
