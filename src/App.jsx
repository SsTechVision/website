import { useEffect, useState } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import WhatsAppFloat from './components/WhatsAppFloat';
import FreeAuditModal from './components/FreeAuditModal';
import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import Portfolio from './pages/Portfolio';
import Contact from './pages/Contact';
import NotFound from './pages/NotFound';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function App() {
  const [theme, setTheme] = useState('light');
  const [auditOpen, setAuditOpen] = useState(false);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  return (
    <BrowserRouter>
      <ScrollToTop />
      <div className="flex min-h-screen flex-col bg-[var(--bg-page)] text-[var(--text-primary)]">
        <Navbar
          theme={theme}
          onToggleTheme={toggleTheme}
          onOpenAudit={() => setAuditOpen(true)}
        />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Home onOpenAudit={() => setAuditOpen(true)} />} />
            <Route path="/about" element={<About />} />
            <Route path="/services" element={<Services onOpenAudit={() => setAuditOpen(true)} />} />
            <Route path="/portfolio" element={<Portfolio />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
        <Footer />
        <WhatsAppFloat />
        <FreeAuditModal open={auditOpen} onClose={() => setAuditOpen(false)} />
      </div>
    </BrowserRouter>
  );
}
