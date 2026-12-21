import { useEffect } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { WhatsAppFloat } from './components/WhatsAppFloat';
import About from './pages/About';
import Contact from './pages/Contact';
import Franchise from './pages/Franchise';
import Gallery from './pages/Gallery';
import Home from './pages/Home';
import Locations from './pages/Locations';
import Menu from './pages/Menu';
import MenuItemDetail from './pages/MenuItemDetail';
import Policy from './pages/Policy';
import Services from './pages/Services';

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [pathname]);

  return null;
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <ScrollToTop />
        <div className="flex min-h-screen flex-col bg-[#041C16] text-[#F6F0E4]">
          <Header />
          <main className="flex-1">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/services" element={<Services />} />
              <Route path="/menu" element={<Menu />} />
              <Route path="/menu/:itemId" element={<MenuItemDetail />} />
              <Route path="/locations" element={<Locations />} />
              <Route path="/gallery" element={<Gallery />} />
              <Route path="/franchise" element={<Franchise />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/privacy" element={<Policy variant="privacy" />} />
              <Route path="/terms" element={<Policy variant="terms" />} />
              <Route path="*" element={<Home />} />
            </Routes>
          </main>
          <Footer />
          <WhatsAppFloat />
        </div>
      </BrowserRouter>
    </MotionConfig>
  );
}
