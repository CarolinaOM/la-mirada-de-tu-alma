import React, { useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar/Navbar';
import Hero from './components/Inicio/Inicio';
import Filosofia from './components/Filosofia/Filosofia';
import Terapias from './components/Terapias/Terapias';
import Contacto from './components/Contacto/Contacto';

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [pathname]);

  return null;
}

function App() {
  return (
    <div className="bg-gradient-to-br from-purple-200 to-indigo-200 overflow-x-hidden min-h-screen flex flex-col">
      <ScrollToTop />
      <Navbar />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Hero />} />
          <Route path="/filosofia" element={<Filosofia />} />
          <Route path="/terapias" element={<Terapias />} />
          <Route path="/contacto" element={<Contacto />} />
          <Route path="*" element={<Hero />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
