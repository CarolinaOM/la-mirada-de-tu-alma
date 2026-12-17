import React, { useState } from 'react';
import ContactoImagen from '../../assets/contacto-mistico2.webp';

const EMAIL = 'lamiradadetualma@gmail.com';
const FORM_ENDPOINT = 'https://formspree.io/f/xrpklwng';

const socialLinks = [
  {
    id: 1,
    title: 'Instagram',
    href: 'https://www.instagram.com/lamiradadetualma/',
    icon: 'bi bi-instagram',
    hoverClass: 'hover:text-[#E1306C]',
  },
  {
    id: 2,
    title: 'YouTube',
    href: 'https://www.youtube.com/@lamiradadetualma261',
    icon: 'bi bi-youtube',
    hoverClass: 'hover:text-[#FF0000]',
  },
  {
    id: 3,
    title: 'TikTok',
    href: 'https://www.tiktok.com/@lamiradadetualma',
    icon: 'bi bi-tiktok',
    hoverClass: 'hover:text-gray-300',
  },
  {
    id: 4,
    title: 'Facebook',
    href: 'https://www.facebook.com/lamiradadetualma.lamiradadetualma.1',
    icon: 'bi bi-facebook',
    hoverClass: 'hover:text-[#4267B2]',
  },
];

const Contacto = () => {
  const [copied, setCopied] = useState(false);
  const [status, setStatus] = useState('idle'); // 'idle' | 'sending' | 'sent' | 'error'
  const [formData, setFormData] = useState({
    nombre: '',
    contactoCliente: '',
    terapia: 'Reiki a Personas',
    mensaje: '',
  });

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    setStatus('sending');

    try {
      const response = await fetch(FORM_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          nombre: formData.nombre,
          contacto: formData.contactoCliente,
          terapia: formData.terapia,
          mensaje: formData.mensaje,
        }),
      });

      if (!response.ok) {
        throw new Error('Error al enviar el formulario');
      }

      setStatus('sent');
      setFormData({
        nombre: '',
        contactoCliente: '',
        terapia: 'Reiki a Personas',
        mensaje: '',
      });
    } catch {
      setStatus('error');
    }
  };

  return (
    <section
      id="contacto"
      className="pt-32 sm:pt-36 pb-20 px-4 md:px-10 lg:px-20 min-h-screen
                 bg-indigo-950/40 backdrop-blur-sm relative"
    >
      <div className="absolute top-10 left-1/4 w-48 h-48 bg-purple-300/30 rounded-full mix-blend-multiply filter blur-xl animate-blob pointer-events-none" />
      <div className="absolute bottom-20 right-1/4 w-48 h-48 bg-indigo-300/30 rounded-full mix-blend-multiply filter blur-xl animation-delay-2000 animate-blob pointer-events-none" />

      <div className="relative z-10 max-w-6xl mx-auto flex flex-col lg:flex-row items-center gap-10 lg:gap-12
                      bg-[#1a1c29]/80 backdrop-blur-md p-6 sm:p-8 md:p-12 rounded-2xl shadow-2xl
                      text-white border border-purple-500/30">
        <div className="w-full lg:w-5/12 flex flex-col items-center text-center">
          <img
            src={ContactoImagen}
            alt="Ilustración mística de conexión"
            className="rounded-xl shadow-lg w-full max-w-[24rem] h-auto object-cover mb-6"
            loading="lazy"
          />
          <div className="w-full max-w-[24rem] bg-white/5 border border-white/10 rounded-xl p-4 text-left text-sm text-gray-300 space-y-1.5">
            <p className="font-semibold text-purple-300">¿Qué puedes contarme al escribir?</p>
            <p>• Qué terapia o pack te llama la atención (o si prefieres que te oriente).</p>
            <p>• Si es una sesión para ti o para una mascota, y en qué franja horaria te viene bien.</p>
            <p className="text-xs text-gray-400 pt-1">Sesiones 100% a distancia · Respuesta cercana y sin compromiso.</p>
          </div>
        </div>

        <div className="w-full lg:w-7/12 text-center lg:text-left">
          <h1 className="text-4xl sm:text-5xl font-bold mb-3 text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400 leading-tight">
            Ponte en contacto
          </h1>
          <p className="text-base sm:text-lg text-gray-300 mb-6 font-light leading-relaxed">
            Para resolver dudas, consultar por packs o agendar tu sesión a distancia, escríbeme con total confianza. Estoy aquí para escucharte y acompañarte.
          </p>

          <div className="mb-6 p-4 sm:p-5 bg-white/5 rounded-xl border border-gray-700 hover:border-purple-500/60 transition-colors">
            <h2 className="text-lg sm:text-xl font-medium mb-2 text-gray-100 flex items-center justify-center lg:justify-start">
              <i className="bi bi-envelope-fill text-purple-400 mr-2.5" /> Correo Electrónico
            </h2>
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 mt-2">
              <a
                href={`mailto:${EMAIL}`}
                className="text-purple-300 hover:text-purple-200 text-lg sm:text-xl font-semibold transition-colors break-all"
              >
                {EMAIL}
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="px-3.5 py-1.5 rounded-full text-xs font-medium bg-white/10 hover:bg-white/20 text-purple-100 border border-white/15 transition-colors"
              >
                {copied ? '¡Copiado!' : 'Copiar correo'}
              </button>
            </div>
          </div>

          <form
            onSubmit={handleFormSubmit}
            className="mb-6 p-5 bg-white/5 rounded-xl border border-gray-700 text-left space-y-4"
          >
            <h2 className="text-lg font-semibold text-purple-200">
              Envíame tu mensaje aquí mismo
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="nombre" className="block text-xs text-gray-300 mb-1">
                  Tu nombre
                </label>
                <input
                  id="nombre"
                  type="text"
                  required
                  value={formData.nombre}
                  onChange={(e) => setFormData({ ...formData, nombre: e.target.value })}
                  placeholder="Ej. Lucía"
                  className="w-full rounded-lg bg-gray-900/80 border border-gray-700 px-3.5 py-2 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-purple-400"
                />
              </div>

              <div>
                <label htmlFor="contactoCliente" className="block text-xs text-gray-300 mb-1">
                  Tu correo o WhatsApp para responderte
                </label>
                <input
                  id="contactoCliente"
                  type="text"
                  required
                  value={formData.contactoCliente}
                  onChange={(e) => setFormData({ ...formData, contactoCliente: e.target.value })}
                  placeholder="Ej. lucia@correo.com"
                  className="w-full rounded-lg bg-gray-900/80 border border-gray-700 px-3.5 py-2 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-purple-400"
                />
              </div>
            </div>

            <div>
              <label htmlFor="terapia" className="block text-xs text-gray-300 mb-1">
                ¿Qué te interesa?
              </label>
              <select
                id="terapia"
                value={formData.terapia}
                onChange={(e) => setFormData({ ...formData, terapia: e.target.value })}
                className="w-full rounded-lg bg-gray-900/80 border border-gray-700 px-3.5 py-2 text-sm text-white focus:outline-none focus:border-purple-400"
              >
                <option value="Reiki a Personas">Reiki a Personas</option>
                <option value="Reiki a Animales">Reiki a Animales</option>
                <option value="Alineación de Chakras">Alineación de Chakras</option>
                <option value="Lectura con Péndulo">Lectura con Péndulo</option>
                <option value="Limpieza Energética">Limpieza Energética</option>
                <option value="Lectura de Cartas">Lectura de Cartas</option>
                <option value="Pack de Acompañamiento">Pack de Acompañamiento</option>
                <option value="No estoy segura/o, quiero orientación">No estoy segura/o, quiero orientación</option>
              </select>
            </div>

            <div>
              <label htmlFor="mensaje" className="block text-xs text-gray-300 mb-1">
                Cuéntame brevemente qué necesitas o qué duda tienes
              </label>
              <textarea
                id="mensaje"
                rows={3}
                required
                value={formData.mensaje}
                onChange={(e) => setFormData({ ...formData, mensaje: e.target.value })}
                placeholder="Escribe aquí tu consulta o disponibilidad..."
                className="w-full rounded-lg bg-gray-900/80 border border-gray-700 px-3.5 py-2 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-purple-400"
              />
            </div>

            <button
              type="submit"
              disabled={status === 'sending'}
              className="w-full sm:w-auto inline-flex items-center justify-center bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 disabled:opacity-60 text-white text-base sm:text-lg font-semibold py-3 px-7 rounded-full shadow-lg transition-all"
            >
              {status === 'sending' ? (
                'Enviando...'
              ) : (
                <>
                  ¡Agenda Tu Sesión Hoy! <i className="bi bi-arrow-right ml-2" />
                </>
              )}
            </button>

            {status === 'sent' && (
              <p className="text-sm sm:text-base font-medium text-emerald-300 bg-emerald-950/50 border border-emerald-500/30 rounded-lg px-4 py-3">
                ¡Mensaje enviado! Gracias por escribirme; me pondré en contacto contigo lo antes posible.
              </p>
            )}

            {status === 'error' && (
              <p className="text-sm text-rose-300 bg-rose-950/50 border border-rose-500/30 rounded-lg px-4 py-3">
                No se pudo enviar el mensaje en este momento. Revisa la configuración del envío o escríbeme directamente a {EMAIL}.
              </p>
            )}
          </form>

          <div className="p-4 sm:p-5 bg-white/5 rounded-xl border border-gray-700 hover:border-indigo-500/60 transition-colors">
            <h2 className="text-lg sm:text-xl font-medium mb-2 text-gray-100 flex items-center justify-center lg:justify-start">
              <i className="bi bi-share-fill text-indigo-400 mr-2.5" /> Redes Sociales
            </h2>
            <p className="text-xs sm:text-sm text-gray-400 mb-3">
              También puedes seguir mi contenido o enviarme un mensaje directo por tus redes habituales:
            </p>
            <div className="flex justify-center lg:justify-start gap-6 sm:gap-8 text-3xl sm:text-4xl mt-2">
              {socialLinks.map((item) => (
                <a
                  key={item.id}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={item.title}
                  className={`text-white ${item.hoverClass} transition-transform transform hover:scale-125`}
                >
                  <i className={item.icon} />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contacto;