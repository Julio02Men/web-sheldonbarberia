import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion'; // ⬅️ añade AnimatePresence
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import Gallery from './components/Gallery';
import Contact from './components/Contact';
import Footer from './components/Footer';
import LoginModal from './components/LoginModal';

const App = () => {
  const [currentPage, setCurrentPage] = useState('home');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [user, setUser] = useState(null);

  const handleLogin = (username) => {
    setUser(username);
    setIsLoggedIn(true);
    setShowLoginModal(false);
  };

  const handleLogout = () => {
    setUser(null);
    setIsLoggedIn(false);
  };

  const handleNavigate = (page) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const renderCurrentPage = () => {
    switch (currentPage) {
      case 'home': return <Hero onNavigate={handleNavigate} />;
      case 'services': return <Services onNavigate={handleNavigate} />;
      case 'gallery': return <Gallery />;
      case 'contact': return <Contact />;
      default: return <Hero onNavigate={handleNavigate} />;
    }
  };

  return (
    // ⬇️ Quita bg-white y pon layout oscuro persistente
    <div className="relative min-h-screen text-white">
      {/* Fondo persistente para TODA la app (evita flashes) */}
      <div className="fixed inset-0 -z-10 bg-gradient-to-br from-black via-gray-900 to-black" />

      <Navbar
        isLoggedIn={isLoggedIn}
        onLogin={() => setShowLoginModal(true)}
        onLogout={handleLogout}
        currentPage={currentPage}
        onNavigate={handleNavigate}
      />

      {/* ⬇️ Transición coordinada entre pantallas */}
      <AnimatePresence mode="wait">
        <motion.main
          key={currentPage}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.25 }}
        >
          {renderCurrentPage()}
        </motion.main>
      </AnimatePresence>

      <Footer onNavigate={handleNavigate} />

      <LoginModal
        isOpen={showLoginModal}
        onClose={() => setShowLoginModal(false)}
        onLogin={handleLogin}
      />

      {isLoggedIn && user && (
        <motion.div
          className="fixed top-20 right-4 bg-gradient-to-r from-blue-500 to-red-600 text-white px-6 py-3 rounded-lg shadow-lg z-40"
          initial={{ opacity: 0, x: 100 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
        >
          <p className="font-semibold">¡Bienvenido, {user}!</p>
        </motion.div>
      )}
    </div>
  );
};

export default App;
