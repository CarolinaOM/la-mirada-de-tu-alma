import React from 'react';
import { Link } from 'react-router-dom';
import CountUp from 'react-countup';
import { useInView } from 'react-intersection-observer';

import FilosofiaImagenPrincipal from '../../assets/mujer-meditando.webp';
import FilosofiaLogrosImagen from '../../assets/mujer-en-bosque-logros.webp';

const specialties = [
  {
    name: 'Reiki',
    detail: 'Armonización energética para aliviar tensiones y favorecer la calma.',
  },
  {
    name: 'Alineación de Chakras',
    detail: 'Equilibrio de centros energéticos para recuperar fluidez y vitalidad.',
  },
  {
    name: 'Limpieza Energética',
    detail: 'Liberación de cargas densas o estancamientos emocionales y ambientales.',
  },
  {
    name: 'Lectura con Péndulo',
    detail: 'Claridad y orientación sutil ante dudas o bloqueos puntuales.',
  },
  {
    name: 'Lectura de Cartas',
    detail: 'Reflexión e introspección para ver con mayor perspectiva tu momento actual.',
  },
];

const Filosofia = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.15,
  });

  return (
    <section
      id="filosofia"
      className="pt-32 sm:pt-36 pb-20 px-4 md:px-10 lg:px-20 min-h-screen
                 bg-indigo-950/40 backdrop-blur-sm"
    >
      <div className="max-w-6xl mx-auto bg-gray-900/75 text-white p-6 sm:p-10 md:p-12 lg:p-16 rounded-2xl shadow-2xl backdrop-blur-md border border-white/10">
        <div className="text-center mb-12">
          <p className="text-sm uppercase tracking-widest text-purple-300 mb-2">
            Mi filosofía y camino
          </p>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white">
            Soy Carolina Ordoñez
          </h1>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center mb-16">
          <div className="flex flex-col items-center md:items-start text-center md:text-left">
            <h2 className="text-2xl sm:text-3xl font-bold text-purple-300 mb-4">
              Mi Esencia y Propósito
            </h2>
            <p className="text-base sm:text-lg text-gray-200 leading-relaxed mb-4">
              Te doy la bienvenida a un espacio de conexión, escucha y sanación energética. Mi propósito es acompañarte en el redescubrimiento de tu calma y tu luz interior, a tu ritmo y sin juicios.
            </p>
            <p className="text-sm sm:text-base text-gray-300 leading-relaxed">
              Cada proceso es único: adapto cada sesión a lo que estás viviendo hoy para que te sientas sostenida/o y con mayor claridad.
            </p>
          </div>

          <div className="flex justify-center items-center">
            <img
              src={FilosofiaImagenPrincipal}
              alt="Mujer meditando en un entorno espiritual"
              className="w-full h-auto max-h-[400px] object-cover rounded-xl shadow-lg"
              loading="lazy"
            />
          </div>

          <div className="text-left bg-white/5 rounded-xl p-6 border border-white/10">
            <h2 className="text-xl sm:text-2xl font-semibold text-purple-200 mb-4">
              Me especializo en:
            </h2>
            <ul className="space-y-3 text-gray-200">
              {specialties.map((item) => (
                <li key={item.name} className="leading-snug">
                  <span className="font-semibold text-white">{item.name}</span>
                  <span className="block text-sm text-gray-300 mt-0.5">{item.detail}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="relative w-full rounded-xl shadow-xl overflow-hidden mb-16" ref={ref}>
          <img
            src={FilosofiaLogrosImagen}
            alt="Mujer meditando en un entorno natural"
            className="w-full h-64 sm:h-80 md:h-96 object-cover object-center"
            loading="lazy"
          />
          <div className="bg-purple-950/90 py-8 px-6 sm:px-10 text-white border-t border-purple-400/20">
            <div className="grid grid-cols-2 gap-6 sm:gap-8 max-w-3xl mx-auto">
              <div className="flex flex-col items-center">
                <span className="text-4xl sm:text-5xl font-bold text-purple-200">
                  {inView ? <CountUp end={10} duration={2} suffix="+" /> : '10+'}
                </span>
                <p className="text-sm sm:text-base font-medium text-gray-100 mt-2 text-center">
                  Años de Experiencia
                </p>
              </div>
              <div className="flex flex-col items-center">
                <span className="text-4xl sm:text-5xl font-bold text-purple-200">
                  {inView ? <CountUp end={5} duration={2} /> : '5'}
                </span>
                <p className="text-sm sm:text-base font-medium text-gray-100 mt-2 text-center">
                  Títulos y Certificaciones
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 text-center max-w-2xl mx-auto">
          <h2 className="text-2xl sm:text-3xl font-bold text-purple-300 mb-4">
            Herramientas al servicio de tu bienestar
          </h2>
          <p className="text-base sm:text-lg text-gray-200 mb-4 leading-relaxed">
            Combino estas prácticas de sanación energética y orientación para ofrecerte una experiencia cercana, respetuosa y enfocada en lo que necesitas en este momento.
          </p>
          <p className="text-xs sm:text-sm text-gray-400 mb-8">
            El acompañamiento energético y espiritual complementa tu bienestar personal y no sustituye el diagnóstico ni el tratamiento médico o psicológico profesional.
          </p>

          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link
              to="/terapias"
              className="inline-block bg-purple-600 text-white font-medium py-3 px-8 rounded-full transition-colors duration-300 hover:bg-purple-700 shadow-md"
            >
              Descubre mis terapias
            </Link>
            <Link
              to="/contacto"
              className="inline-block bg-white/10 border border-white/30 text-white font-medium py-3 px-8 rounded-full transition-colors duration-300 hover:bg-white/20"
            >
              Hablar con Carolina
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Filosofia;
