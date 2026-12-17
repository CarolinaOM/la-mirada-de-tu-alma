import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Logo from '../../assets/Logo.png';

const navbarLinks = [
  {
    id: 1,
    title: "Inicio",
    link: "/",
    hoverColor: "hover:text-purple-400",
  },
  {
    id: 2,
    title: "Filosofía",
    link: "/filosofia",
    hoverColor: "hover:text-purple-400",
  },
  {
    id: 3,
    title: "Terapias",
    link: "/terapias",
    hoverColor: "hover:text-purple-400",
  },
  {
    id: 4,
    title: "Contacto",
    link: "/contacto",
    hoverColor: "hover:text-purple-400",
  },
];

const navbarNetworks = [
  {
    id: 1,
    title: "Instagram",
    link: "https://www.instagram.com/lamiradadetualma/",
    icon: 'bi bi-instagram',
    defaultColor: 'text-white',
    hoverColor: 'hover:text-[#E1306C]'
  },
  {
    id: 2,
    title: "Youtube",
    link: "https://www.youtube.com/@lamiradadetualma261",
    icon: 'bi bi-youtube',
    defaultColor: 'text-white',
    hoverColor: 'hover:text-[#FF0000]'
  },
  {
    id: 3,
    title: "TikTok",
    link: "https://www.tiktok.com/@lamiradadetualma",
    icon: 'bi bi-tiktok',
    defaultColor: 'text-white',
    hoverColor: 'hover:text-gray-400'
  },
  {
    id: 4,
    title: "Facebook",
    link: "https://www.facebook.com/lamiradadetualma.lamiradadetualma.1",
    icon: 'bi bi-facebook',
    defaultColor: 'text-white',
    hoverColor: 'hover:text-[#4267B2]'
  },
];

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen((prev) => !prev);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  return (
    <nav className='fixed top-0 left-0 w-full z-50'>
      <div className='flex justify-between items-center sm:px-12 sm:py-6 px-4 py-3 text-white
                       bg-gradient-to-b from-gray-700/80 to-gray-700/0 backdrop-blur-sm'>
        <div>
          <Link to="/" onClick={closeMenu}>
            <img src={Logo} alt='Logo del sitio' className='w-[100px]' />
          </Link>
        </div>

        <div className='flex items-center flex-grow justify-end'>

          <button
            type="button"
            aria-label="Abrir o cerrar menú"
            aria-expanded={isMenuOpen}
            className='md:hidden text-white transition hover:text-purple-400'
            onClick={toggleMenu}
          >
            <svg
              className='w-6 h-6'
              fill='none'
              stroke='currentColor'
              viewBox='0 0 24 24'
              xmlns='http://www.w3.org/2000/svg'
            >
              {isMenuOpen ? (
                <path
                  strokeLinecap='round'
                  strokeLinejoin='round'
                  strokeWidth={2}
                  d='M6 18L18 6M6 6l12 12'
                />
              ) : (
                <path
                  strokeLinecap='round'
                  strokeLinejoin='round'
                  strokeWidth={2}
                  d='M4 6h16M4 12h16M4 18h16'
                />
              )}
            </svg>
          </button>

          <div className='hidden md:flex flex-grow justify-center'>
            <ul className='list-none flex gap-6 sm:gap-12'>
              {navbarLinks.map((link) => (
                <li key={link.id}>
                  <Link
                    className={`inline-block px-2 font-medium tracking-wide no-underline text-white transition hover:scale-110 transform duration-300 ${link.hoverColor}`}
                    to={link.link}
                  >
                    {link.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <Link
            to="/contacto"
            className="hidden md:inline-block ml-6 px-5 py-2 bg-purple-600 text-white text-sm font-medium rounded-full shadow-lg transition hover:bg-purple-700 transform hover:scale-105 whitespace-nowrap"
          >
            Reservar Cita
          </Link>

          <div className='hidden md:flex ml-6'>
            <ul className='list-none flex gap-3 sm:gap-5'>
              {navbarNetworks.map((link) => (
                <li key={link.id}>
                  <a
                    href={link.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={link.title}
                    className={`block text-2xl no-underline transition transform hover:scale-125 duration-300 ${link.defaultColor} ${link.hoverColor}`}
                  >
                    <i className={link.icon}></i>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className={`md:hidden ${isMenuOpen ? 'block' : 'hidden'} flex-col items-center top-20 w-full z-10 shadow-lg bg-gray-700 text-white`}>
        <ul className='list-none flex flex-col items-center py-4 gap-1'>
          {navbarLinks.map((link) => (
            <li key={link.id} className='w-full text-center'>
              <Link
                className={`block py-2 font-medium tracking-wide text-white transition no-underline ${link.hoverColor}`}
                to={link.link}
                onClick={closeMenu}
              >
                {link.title}
              </Link>
            </li>
          ))}
          <li className="w-full text-center mt-3 px-6">
            <Link
              to="/contacto"
              className="block py-2.5 px-6 font-medium text-white bg-purple-600 rounded-full transition hover:bg-purple-700"
              onClick={closeMenu}
            >
              Reservar Cita
            </Link>
          </li>
        </ul>

        <div className='w-full h-px bg-gray-600 my-2'></div>

        <ul className='list-none flex justify-center gap-6 py-4'>
          {navbarNetworks.map((link) => (
            <li key={link.id}>
              <a
                href={link.link}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={link.title}
                className={`block text-2xl no-underline transition transform hover:scale-125 duration-300 ${link.defaultColor} ${link.hoverColor}`}
                onClick={closeMenu}
              >
                <i className={link.icon}></i>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;