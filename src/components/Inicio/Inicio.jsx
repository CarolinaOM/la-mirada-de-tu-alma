import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Logo from '../../assets/Logo.png';
import GuiaImagen from '../../assets/guia-bienestar.webp';

const carouselPhrases = [
  "El bienestar es el único viaje que te lleva a casa, a tu alma.",
  "La sanación no es un destino, es un camino constante de amor propio.",
  "Conectar con tu alma es el primer paso para liberar tu potencial infinito.",
];

const painPoints = [
  "Sientes la mente saturada, estrés acumulado o te cuesta desconectar al final del día.",
  "Atraviesas un momento de cambio, cansancio emocional o sensación de bloqueo.",
  "Buscas un espacio tranquilo, cercano y sin juicios donde volver a escucharte.",
];

const steps = [
  {
    number: "01",
    title: "Eliges o me escribes",
    description: "Revisa las terapias o envíame un mensaje si tienes dudas sobre cuál encaja mejor contigo.",
  },
  {
    number: "02",
    title: "Tenemos tu sesión",
    description: "Trabajamos a tu ritmo en un espacio cuidado, enfocado en armonizar tu energía y darte claridad.",
  },
  {
    number: "03",
    title: "Te llevas herramientas",
    description: "Terminas con mayor calma y pautas sencillas para sostener tu bienestar en el día a día.",
  },
];

const VisitCounter = () => {
  const [count, setCount] = useState(null);

  useEffect(() => {
    fetch('/.netlify/functions/count')
      .then((response) => response.json())
      .then((data) => {
        if (typeof data?.value !== 'undefined') {
          setCount(data.value);
        }
      })
      .catch((error) => {
        console.error("Error al obtener el contador de visitas:", error);
      });
  }, []);

  if (count === null) return null;

  return (
    <span className="text-xs text-purple-200/80">
      Visitas registradas: <strong className="font-semibold text-white">{count}</strong>
    </span>
  );
};

const Inicio = () => {
  const [currentPhraseIndex, setCurrentPhraseIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentPhraseIndex((prevIndex) =>
        prevIndex === carouselPhrases.length - 1 ? 0 : prevIndex + 1
      );
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <>
    
      <section className="pt-32 sm:pt-36 pb-16 min-h-[85vh] flex flex-col items-center justify-center bg-indigo-950/40 backdrop-blur-sm">
        <div className="flex flex-col md:flex-row items-center justify-center max-w-6xl mx-auto px-6 sm:px-10 gap-10">
          <div className="w-full md:w-1/2 flex justify-center items-center">
            <img
              src={Logo}
              alt="Logo La Mirada de tu Alma"
              className="w-[220px] sm:w-[300px] md:max-w-md drop-shadow-md"
              loading="lazy"
            />
          </div>

          <div className="w-full md:w-1/2 flex flex-col text-center md:text-left items-center md:items-start text-white">
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-4 leading-tight">
              Recupera tu calma y reconecta contigo
            </h1>

            <p className="text-xl sm:text-2xl text-purple-100 mb-5">
              Acompañamiento y sanación energética en La Mirada de tu Alma.
            </p>

            <p className="text-base sm:text-lg text-white/95 max-w-xl mb-8 leading-relaxed">
              Te acompaño en tu proceso de autodescubrimiento y equilibrio energético para soltar tensiones, ordenar lo que sientes y encontrar un espacio de calma real.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
              <Link
                to="/terapias"
                className="bg-purple-600 py-3 px-7 text-white rounded-full hover:bg-purple-700 transition-colors text-base sm:text-lg font-medium text-center shadow-md"
              >
                Descubre nuestras terapias
              </Link>

              <Link
                to="/contacto"
                className="bg-white/15 border border-white/40 py-3 px-7 text-white rounded-full hover:bg-white/25 transition-colors text-base sm:text-lg font-medium text-center"
              >
                Contacta conmigo
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-indigo-950/55 text-white px-6">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-2xl sm:text-3xl font-bold text-center mb-8 text-purple-200">
            ¿Te suena familiar?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {painPoints.map((item, idx) => (
              <div
                key={idx}
                className="bg-white/10 border border-white/15 rounded-2xl p-6 text-center md:text-left"
              >
                <p className="text-base sm:text-lg text-white/95 leading-relaxed">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-indigo-950/70 text-white text-center px-6">
        <div className="max-w-4xl mx-auto">
          <p className="text-2xl sm:text-4xl font-bold italic transition-opacity duration-700 ease-in-out text-purple-100">
            "{carouselPhrases[currentPhraseIndex]}"
          </p>
        </div>
      </section>

      <section className="py-20 bg-indigo-950/45 backdrop-blur-sm text-white px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4 text-purple-300">
            Mi Viaje de Sanación
          </h2>
          <p className="text-lg sm:text-xl max-w-2xl mx-auto mb-8 text-white/90 leading-relaxed">
            Mi misión es acompañarte en el redescubrimiento de tu luz interior a través de las herramientas que a mí me ayudaron a encontrar equilibrio. Te invito a conocer más sobre mi filosofía y mi camino.
          </p>
          <Link
            to="/filosofia"
            className="inline-block bg-purple-600 py-3 px-8 text-white rounded-full hover:bg-purple-700 transition-colors text-lg font-medium shadow-md"
          >
            Conoce mi filosofía
          </Link>
        </div>
      </section>

      <section className="py-16 bg-indigo-950/60 text-white px-6">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-2xl sm:text-3xl font-bold text-center mb-10 text-purple-200">
            ¿Cómo es el proceso?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {steps.map((step) => (
              <div
                key={step.number}
                className="bg-white/10 border border-white/15 rounded-2xl p-6"
              >
                <span className="inline-block text-sm font-bold tracking-wider text-purple-300 mb-2">
                  PASO {step.number}
                </span>
                <h3 className="text-xl font-bold text-white mb-2">{step.title}</h3>
                <p className="text-white/90 text-base leading-relaxed">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-purple-100 text-gray-900 px-6">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-10">
          <div className="w-full md:w-1/2 text-center md:text-left">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4 text-purple-800">
              Desbloquea tu potencial con la Guía Gratuita
            </h2>
            <p className="text-lg sm:text-xl mb-4 text-gray-800 leading-relaxed">
              Sumérgete en <strong>"Los Primeros Pasos Hacia tu Bienestar"</strong> y descubre técnicas sencillas para armonizar tu energía y encontrar calma en tu día a día.
            </p>
            <p className="text-base sm:text-lg mb-6 text-gray-700">
              No necesitas experiencia previa: solo el deseo de dedicarte un momento y conectar contigo.
            </p>
            <p className="text-lg sm:text-xl font-bold text-gray-900 mb-6">
              Da el primer paso hacia tu bienestar y escríbeme si quieres recibirla o resolver cualquier duda.
            </p>
            <Link
              to="/contacto"
              className="inline-block bg-purple-700 py-3 px-7 text-white rounded-full hover:bg-purple-800 transition-colors text-base sm:text-lg font-medium shadow"
            >
              Solicitar guía o escribirme
            </Link>
          </div>

          <div className="w-full md:w-1/2 flex justify-center items-center">
            <img
              src={GuiaImagen}
              alt="Ilustración de guía de bienestar"
              className="max-w-full h-auto rounded-xl shadow-lg"
              loading="lazy"
            />
          </div>
        </div>

        <div className="mt-16 text-center flex flex-col items-center gap-4">
          <Link
            to="/contacto"
            className="inline-block bg-purple-600 py-3 px-8 text-white rounded-full hover:bg-purple-700 transition-colors text-lg font-medium shadow-md"
          >
            Agenda una cita conmigo
          </Link>
          <VisitCounter />
        </div>
      </section>
    </>
  );
};

export default Inicio;
