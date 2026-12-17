import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import TerapiaCard from './TerapiaCard';

import ReikiPersonasImg from '../../assets/reiki-personas.webp';
import ReikiAnimalesImg from '../../assets/reiki-animales.webp';
import ChakrasImg from '../../assets/chakras.webp';
import PenduloImg from '../../assets/pendulo.webp';
import LimpiezaImg from '../../assets/limpieza-energetica.webp';
import CartasImg from '../../assets/lectura-cartas.webp';

const terapiasData = [
  {
    id: 1,
    category: 'energia',
    title: 'Reiki a Personas',
    idealFor: 'Estrés, tensión acumulada y búsqueda de calma interior',
    description:
      'Armoniza tu energía vital, reduce el estrés y promueve el equilibrio emocional para alcanzar un estado de mayor serenidad.',
    fullDescription:
      'El Reiki es una práctica de armonización energética que ayuda a soltar tensiones, equilibrar tu estado emocional y favorecer la relajación. A distancia, canalizo la energía con intención enfocada sin necesidad de desplazamientos, para que puedas recibirla cómodamente desde tu espacio.',
    imageSrc: ReikiPersonasImg,
  },
  {
    id: 2,
    category: 'mascotas',
    title: 'Reiki a Animales',
    idealFor: 'Mascotas nerviosas, etapas de cambio o recuperación',
    description:
      'Acompañamiento energético suave y respetuoso pensado para calmar y favorecer el bienestar de tus compañeros de vida.',
    fullDescription:
      'Los animales suelen responder con mucha sensibilidad a la energía sutil. A distancia, se trabaja de forma suave y no invasiva para favorecer su calma, acompañar procesos de recuperación o cambios en su rutina y fortalecer su bienestar general.',
    imageSrc: ReikiAnimalesImg,
  },
  {
    id: 3,
    category: 'energia',
    title: 'Alineación de Chakras',
    idealFor: 'Sensación de bloqueo, cansancio o falta de enfoque',
    description:
      'Equilibra tus centros energéticos para liberar bloqueos, recuperar fluidez y ganar claridad mental y vitalidad.',
    fullDescription:
      'Cuando los centros energéticos están desequilibrados o saturados, es habitual sentir pesadez, dispersión o agotamiento. Esta sesión se enfoca en armonizar los puntos energéticos principales a distancia para que recuperes ligereza y claridad desde tu hogar.',
    imageSrc: ChakrasImg,
  },
  {
    id: 4,
    category: 'claridad',
    title: 'Lectura con Péndulo',
    idealFor: 'Dudas puntuales y decisiones en las que buscas claridad',
    description:
      'Herramienta de radiestesia e intuición para obtener respuestas directas y orientación serena al tomar decisiones.',
    fullDescription:
      'La lectura con péndulo ayuda a enfocar preguntas concretas y despejar dudas cuando sientes confusión. Se realiza a distancia con total cuidado, ofreciendo una guía sencilla y objetiva para que decidas con mayor tranquilidad.',
    imageSrc: PenduloImg,
  },
  {
    id: 5,
    category: 'energia',
    title: 'Limpieza Energética',
    idealFor: 'Cargas densas, cambios de etapa o espacios cargados',
    description:
      'Purifica tu campo energético o tus espacios de energías estancadas para sentir renovación, ligereza y armonía.',
    fullDescription:
      'La limpieza energética está orientada a liberar cargas o estancamientos que percibas en ti o en tu entorno. Al hacerse a distancia, permite trabajar tanto tu energía personal como la de tus espacios sin importar dónde te encuentres.',
    imageSrc: LimpiezaImg,
  },
  {
    id: 6,
    category: 'claridad',
    title: 'Lectura de Cartas',
    idealFor: 'Autoconocimiento, reflexionar sobre tu momento actual y avanzar',
    description:
      'Explora tu momento vital desde una mirada simbólica y profunda para reconocer patrones y tomar decisiones conscientes.',
    fullDescription:
      'Una lectura de cartas brinda una perspectiva reflexiva sobre lo que estás viviendo y los caminos que se abren ante ti. Es una herramienta de autoconocimiento a distancia ideal para detenerte, observar con calma y elegir tu siguiente paso.',
    imageSrc: CartasImg,
  },
];

const optionsOverview = [
  {
    badge: 'Primer paso',
    title: 'Consulta de Orientación / Sesión Individual',
    subtitle: 'Ideal para probar una terapia o resolver dudas sobre cuál elegir',
    points: [
      'Modalidad 100% a distancia',
      'Enfoque adaptado a tu necesidad actual',
      'Recomendación clara de qué terapia trabajar',
    ],
    ctaLabel: 'Consultar disponibilidad',
  },
  {
    badge: 'Proceso continuo',
    title: 'Pack de Acompañamiento (Varias Sesiones)',
    subtitle: 'Pensado para sostener un cambio progresivo y profundo en el tiempo',
    points: [
      'Ideal si buscas continuidad en tu proceso',
      'Posibilidad de combinar técnicas según avance tu sesión',
      'Condiciones ventajosas frente a sesiones sueltas',
    ],
    ctaLabel: 'Preguntar por packs',
  },
];

const filters = [
  { id: 'todas', label: 'Todas las terapias' },
  { id: 'energia', label: 'Energía y armonización' },
  { id: 'claridad', label: 'Guía y claridad' },
  { id: 'mascotas', label: 'Mascotas' },
];

const Terapias = () => {
  const [expandedTerapia, setExpandedTerapia] = useState(null);
  const [activeFilter, setActiveFilter] = useState('todas');

  const filteredTerapias =
    activeFilter === 'todas'
      ? terapiasData
      : terapiasData.filter((item) => item.category === activeFilter);

  const handleCardClick = (id) => {
    setExpandedTerapia((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="terapias"
      className="pt-32 sm:pt-36 pb-20 px-4 md:px-10 lg:px-20 min-h-screen
                 bg-indigo-950/40 backdrop-blur-sm text-white"
    >
      <div className="max-w-6xl mx-auto">

        <div className="text-center mb-12">
          <p className="text-sm uppercase tracking-widest text-purple-300 mb-2">
            Sesiones 100% a distancia
          </p>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-4">
            Terapias Holísticas a Distancia
          </h1>
          <p className="text-lg sm:text-xl text-gray-200 max-w-3xl mx-auto leading-relaxed">
            Sesiones diseñadas para armonizar tu energía, ganar claridad y acompañarte en tu bienestar desde la comodidad de tu hogar. Haz clic en cualquier terapia para leer más detalles.
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-2.5 mb-12">
          {filters.map((filter) => {
            const isActive = activeFilter === filter.id;
            return (
              <button
                key={filter.id}
                type="button"
                onClick={() => {
                  setActiveFilter(filter.id);
                  setExpandedTerapia(null);
                }}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-purple-600 text-white shadow'
                    : 'bg-white/10 text-purple-100 hover:bg-white/20 border border-white/15'
                }`}
              >
                {filter.label}
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredTerapias.map((terapia) => (
            <div key={terapia.id} className="flex flex-col">
              <TerapiaCard
                {...terapia}
                isExpanded={expandedTerapia === terapia.id}
                onClick={() => handleCardClick(terapia.id)}
              />
              {expandedTerapia === terapia.id && (
                <div className="mt-3 bg-gray-900/80 border border-purple-400/30 rounded-xl p-4 text-sm text-gray-200 flex flex-col gap-3">
                  <p>
                    <span className="font-semibold text-purple-300">Ideal si buscas: </span>
                    {terapia.idealFor}
                  </p>
                  <Link
                    to="/contacto"
                    className="self-start inline-block bg-purple-600 hover:bg-purple-700 text-white font-medium px-4 py-2 rounded-full transition-colors"
                  >
                    Consultar sobre {terapia.title}
                  </Link>
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="mt-20">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <h2 className="text-3xl sm:text-4xl font-bold text-purple-300 mb-3">
              Modalidades y Packs de Acompañamiento
            </h2>
            <p className="text-base sm:text-lg text-gray-200">
              Tanto si quieres empezar con una sesión puntual como si prefieres un proceso más seguido, podemos adaptarlo a lo que necesites.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {optionsOverview.map((option) => (
              <div
                key={option.title}
                className="bg-gray-900/75 border border-white/15 rounded-2xl p-8 flex flex-col justify-between shadow-xl"
              >
                <div>
                  <span className="inline-block text-xs uppercase tracking-wider font-semibold text-purple-300 bg-purple-950/80 border border-purple-400/25 px-3 py-1 rounded-full mb-4">
                    {option.badge}
                  </span>
                  <h3 className="text-2xl font-bold text-white mb-2">{option.title}</h3>
                  <p className="text-gray-300 mb-5">{option.subtitle}</p>
                  <ul className="space-y-2.5 text-sm sm:text-base text-gray-200 mb-8">
                    {option.points.map((point) => (
                      <li key={point} className="flex items-start gap-2">
                        <span className="text-purple-400 font-bold">•</span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  to="/contacto"
                  className="inline-block text-center bg-purple-600 hover:bg-purple-700 text-white font-medium py-3 px-6 rounded-full transition-colors"
                >
                  {option.ctaLabel}
                </Link>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-20 text-center bg-gray-900/70 border border-white/10 p-8 sm:p-10 rounded-2xl shadow-xl">
          <h2 className="text-2xl sm:text-3xl font-bold text-purple-300 mb-4">
            ¿Lista/o para dar el primer paso hacia tu bienestar?
          </h2>
          <p className="text-base sm:text-lg text-gray-200 max-w-2xl mx-auto mb-6 leading-relaxed">
            Si no sabes qué terapia o pack elegir, escríbeme y te ayudo a ver cuál encaja mejor contigo en este momento.
          </p>
          <Link
            to="/contacto"
            className="inline-block bg-purple-600 text-white font-medium py-3 px-8 rounded-full transition-colors duration-300 hover:bg-purple-700 shadow-md"
          >
            Contactar
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Terapias;