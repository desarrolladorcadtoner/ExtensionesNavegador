import React, { useState, useEffect } from 'react';
import Head from 'next/head';

export default function Home() {
  const [darkMode, setDarkMode] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState<'all' | 'active' | 'inactive'>('all');
  const [isMobile, setIsMobile] = useState(false);

  const [cards, setCards] = useState([
    {
      id: 1,
      title: 'DevLens',
      description: 'Quickly inspect page layouts and visualize element boundaries.',
      imageUrl: '/assets/images/logo-devlens.svg',
      active: false,
    },
    {
      id: 2,
      title: 'JSONWizard',
      description: 'Formats, validates, and prettifies JSON responses in-browser.',
      imageUrl: '/assets/images/logo-json-wizard.svg',
      active: true,
    },
    {
      id: 3,
      title: 'Markup Notes',
      description: 'Enables annotation and notes directly onto webpages for collaborative debugging.',
      imageUrl: '/assets/images/logo-markup-notes.svg',
      active: false,
    },
    {
      id: 4,
      title: 'LinkChecker',
      description: 'Scans and highlights broken links on any page.',
      imageUrl: '/assets/images/logo-link-checker.svg',
      active: false,
    },
    {
      id: 5,
      title: 'StyleSpy',
      description: 'Instantly analyze and copy CSS from any webpage element.',
      imageUrl: '/assets/images/logo-style-spy.svg',
      active: true,
    },
    {
      id: 6,
      title: 'TabMaster Pro',
      description: 'Organizes browser tabs into groups and sessions.',
      imageUrl: '/assets/images/logo-tab-master-pro.svg',
      active: false,
    },
    {
      id: 7,
      title: 'GridGuides',
      description: 'Overlay customizable grids and alignment guides on any webpage.',
      imageUrl: './assets/images/logo-grid-guides.svg',
      active: false,
    },
    {
      id: 8,
      title: 'DOM Snapshot',
      description: 'Capture and export DOM structures quickly.',
      imageUrl: './assets/images/logo-dom-snapshot.svg',
      active: true,
    },
    {
      id: 9,
      title: 'SpeedBoost',
      description: 'Optimizes browser resource usage to accelerate page loading.',
      imageUrl: '/assets/images/logo-speed-boost.svg',
      active: false,
    },
    {
      id: 10,
      title: 'ViewportBuddy',
      description: 'Simulates various screen resolutions directly within the browser.',
      imageUrl: '/assets/images/logo-viewport-buddy.svg',
      active: false,
    },
    {
      id: 11,
      title: 'Palette Picker',
      description: 'Instantly extracts color palettes from any webpage.',
      imageUrl: '/assets/images/logo-palette-picker.svg',
      active: true,
    },
    {
      id: 12,
      title: 'ConsolePlus',
      description: 'Enhanced developer console with advanced filtering and logging.',
      imageUrl: '/assets/images/logo-console-plus.svg',
      active: false,
    },
  ]);

  // Detectar si es dispositivo móvil
  useEffect(() => {
    const checkIsMobile = () => {
      setIsMobile(window.innerWidth <= 768);
    };

    checkIsMobile();
    window.addEventListener('resize', checkIsMobile);

    return () => {
      window.removeEventListener('resize', checkIsMobile);
    };
  }, []);

  // Filtrar tarjetas basado en búsqueda y filtro activo
  const filteredCards = cards.filter((card) => {
    const matchesSearch = card.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      card.description.toLowerCase().includes(searchQuery.toLowerCase());

    if (activeFilter === 'all') return matchesSearch;
    if (activeFilter === 'active') return matchesSearch && card.active;
    if (activeFilter === 'inactive') return matchesSearch && !card.active;

    return matchesSearch;
  });

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
  };

  const toggleExtension = (id: number) => {
    setCards(cards.map(card =>
      card.id === id ? { ...card, active: !card.active } : card
    ));
  };

  const handleFilterClick = (filter: 'all' | 'active' | 'inactive') => {
    setActiveFilter(filter);
  };

  // Componente de toggle personalizado
  const CustomToggle = ({ checked, onChange }: { checked: boolean; onChange: () => void }) => (
    <button
      onClick={onChange}
      className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none ${checked ? 'bg-blue-600' : 'bg-gray-400'
        }`}
    >
      <span
        className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${checked ? 'translate-x-6' : 'translate-x-1'
          }`}
      />
    </button>
  );

  // Aplicar la clase dark al body cuando cambie el modo oscuro
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  return (
    <>
      <Head>
        <title>Extensiones del navegador</title>
        <link href="https://fonts.googleapis.com/css2?family=Noto+Sans:wght@400;500;700&display=swap" rel="stylesheet" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      </Head>

      <div
        className={`min-h-screen transition-colors duration-500 ${darkMode
          ? 'text-white bg-gradient-to-b from-[#040918] to-[#091540]'
          : 'text-gray-900 bg-gradient-to-b from-[#ebf2fc] to-[#EEF8F9]'
          }`}
        style={{ fontFamily: "'Noto Sans', sans-serif" }}
      >
        <header className="w-full p-4 sm:p-6">
          <div
            className={`p-4 sm:p-6 rounded-2xl mx-auto max-w-7xl flex flex-col sm:flex-row justify-between items-center gap-4 ${darkMode
              ? 'bg-[hsl(226,25%,17%)] border-[hsl(225,23%,24%)]'
              : 'bg-white border-gray-200 shadow-md'
              } border`}
          >
            <div className="flex items-center w-full sm:w-auto justify-between sm:justify-start">
              <div className="flex items-center">

                <span className={`text-xl font-bold ${darkMode ? 'text-white' : 'text-[hsl(227,75%,14%)]'}`}>
                  <img src="/assets/images/logo.svg" alt="" />
                </span>
              </div>

              {/* Botón de modo oscuro en móvil */}
              <button
                onClick={toggleDarkMode}
                className={`p-2 sm:hidden rounded-full transition-colors ${darkMode
                  ? 'bg-[hsl(225,23%,24%)] hover:bg-[hsl(226,11%,37%)]'
                  : 'bg-[hsl(217,61%,90%)] hover:bg-[hsl(0,0%,78%)]'
                  }`}
              >
                <span className="text-lg">
                  {darkMode ? (
                    <img
                      src="/assets/images/icon-sun.svg"  // Ruta a tu ícono de sol en la carpeta public
                      alt="Sol"
                      className="h-6 w-6 text-yellow-500"
                    />
                  ) : (
                    <img
                      src="/assets/images/icon-moon.svg"  // Ruta a tu ícono de luna en la carpeta public
                      alt="Luna"
                      className="h-6 w-6 text-gray-500"
                    />
                  )}
                </span>

              </button>
            </div>

            <div className="flex items-center w-full sm:w-auto gap-2 sm:gap-4">
              <input
                type="text"
                placeholder="Buscar extensiones..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className={`p-2 sm:p-3 rounded-xl border text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 w-full sm:w-48 md:w-64 ${darkMode
                  ? 'bg-[hsl(225,23%,24%)] text-white border-[hsl(226,11%,37%)] placeholder-gray-400'
                  : 'bg-white text-gray-800 border-gray-300 placeholder-gray-500'
                  }`}
              />
              <button
                onClick={toggleDarkMode}
                className={`p-2 sm:p-3 rounded-lg transition-colors hidden sm:flex ${darkMode
                  ? 'bg-[hsl(225,23%,24%)] hover:bg-[hsl(226,11%,37%)]'
                  : 'bg-[hsl(217,61%,90%)] hover:bg-[hsl(0,0%,78%)]'
                  }`}
              >
                <span className="text-lg">
                  {darkMode ? (
                    <img
                      src="/assets/images/icon-sun.svg"  // Ruta a tu ícono de sol en la carpeta public
                      alt="Sol"
                      className="h-6 w-6 text-yellow-500"
                    />
                  ) : (
                    <img
                      src="/assets/images/icon-moon.svg"  // Ruta a tu ícono de luna en la carpeta public
                      alt="Luna"
                      className="h-6 w-6 text-gray-500"
                    />
                  )}
                </span>
              </button>
            </div>
          </div>
        </header>

        <div className="p-4 sm:p-6 max-w-7xl mx-auto">
          {/* Encabezado en fila horizontal */}
          <div className="flex flex-col lg:flex-row items-center justify-between mb-6 sm:mb-8 gap-4 sm:gap-6">
            {/* Título y contador */}
            <div className="text-center lg:text-left">
              <h2 className={`text-2xl sm:text-3xl font-bold mb-2 ${darkMode ? 'text-white' : 'text-[hsl(227,75%,14%)]'}`}>
                Extensiones del navegador
              </h2>

            </div>

            {/* Botones de filtro - Scroll horizontal en móvil */}
            <div className="flex overflow-x-auto pb-2 w-full sm:w-auto justify-center sm:justify-start">
              <div className="flex space-x-2 sm:space-x-4">
                <button
                  onClick={() => handleFilterClick('all')}
                  className={`px-4 sm:px-6 py-2 rounded-xl border-2 font-semibold transition-colors duration-300 text-sm whitespace-nowrap ${activeFilter === 'all'
                    ? darkMode
                      ? 'bg-blue-600 text-white border-blue-500'
                      : 'bg-blue-500 text-white border-blue-400'
                    : darkMode
                      ? 'bg-[hsl(226,25%,17%)] text-white border-[hsl(225,23%,24%)] hover:bg-[hsl(225,23%,24%)]'
                      : 'bg-white text-[hsl(227,75%,14%)] border-[hsl(217,61%,90%)] hover:bg-[hsl(0,0%,93%)] shadow-sm'
                    }`}
                >
                  Todo
                </button>
                <button
                  onClick={() => handleFilterClick('active')}
                  className={`px-4 sm:px-6 py-2 rounded-xl border-2 font-semibold transition-colors duration-300 text-sm whitespace-nowrap ${activeFilter === 'active'
                    ? darkMode
                      ? 'bg-green-600 text-white border-green-500'
                      : 'bg-green-500 text-white border-green-400'
                    : darkMode
                      ? 'bg-[hsl(226,25%,17%)] text-white border-[hsl(225,23%,24%)] hover:bg-[hsl(225,23%,24%)]'
                      : 'bg-white text-[hsl(227,75%,14%)] border-[hsl(217,61%,90%)] hover:bg-[hsl(0,0%,93%)] shadow-sm'
                    }`}
                >
                  Activo
                </button>
                <button
                  onClick={() => handleFilterClick('inactive')}
                  className={`px-4 sm:px-6 py-2 rounded-xl border-2 font-semibold transition-colors duration-300 text-sm whitespace-nowrap ${activeFilter === 'inactive'
                    ? darkMode
                      ? 'bg-[hsl(3,77%,44%)] text-white border-[hsl(3,71%,56%)]'
                      : 'bg-[hsl(3,86%,64%)] text-white border-[hsl(3,71%,56%)]'
                    : darkMode
                      ? 'bg-[hsl(226,25%,17%)] text-white border-[hsl(225,23%,24%)] hover:bg-[hsl(225,23%,24%)]'
                      : 'bg-white text-[hsl(227,75%,14%)] border-[hsl(217,61%,90%)] hover:bg-[hsl(0,0%,93%)] shadow-sm'
                    }`}
                >
                  Inactivo
                </button>
              </div>
            </div>
          </div>

          {/* Mensaje cuando no hay tarjetas */}
          {filteredCards.length === 0 && (
            <div
              className={`text-center p-8 sm:p-12 rounded-2xl shadow-md mb-6 sm:mb-8 ${darkMode
                ? 'bg-[hsl(226,25%,17%)] border-[hsl(225,23%,24%)]'
                : 'bg-white border-gray-200'
                } border`}
            >
              <p className={`text-base sm:text-lg ${darkMode ? 'text-[hsl(226,11%,37%)]' : 'text-[hsl(226,11%,37%)]'}`}>
                No hay extensiones aqui.
              </p>
            </div>
          )}

          {/* Grid de tarjetas - Responsive */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {filteredCards.map((card) => (
              <div
                key={card.id}
                className={`p-4 sm:p-6 rounded-2xl shadow-lg border transition-all duration-300 ${darkMode
                  ? 'bg-[hsl(226,25%,17%)] text-white border-[hsl(225,23%,24%)] hover:bg-[hsl(225,23%,24%)]'
                  : 'bg-white text-[hsl(227,75%,14%)] border-[hsl(217,61%,90%)] hover:shadow-xl'
                  }`}
              >
                {/* Contenedor de icono y texto en línea (horizontal) */}
                <div className="flex items-center mb-6">
                  {/* Icono/Imagen */}
                  <img
                    src={card.imageUrl}
                    alt={card.title}
                    className="h-10 w-10 self-start sm:h-20 sm:w-20 object-contain mr-4" // Agrega un margen a la derecha del logo
                  />

                  {/* Título y Descripción */}
                  <div>
                    <h3 className="text-lg sm:text-xl font-bold mb-2 sm:mb-3">{card.title}</h3>
                    <p className={`mb-4 sm:mb-6 text-sm sm:text-base ${darkMode ? 'text-[hsla(223, 4%, 62%, 1.00)]' : 'text-[hsl(226,11%,37%)]'}`}>
                      {card.description}
                    </p>
                  </div>
                </div>

                {/* Toggle switch y estado */}
                <div className="flex justify-between items-center">
                  <span className={`text-xs sm:text-sm font-semibold ${card.active
                    ? darkMode ? 'text-green-400' : 'text-green-600'
                    : darkMode ? 'text-[hsl(3,86%,64%)]' : 'text-[hsl(3,86%,64%)]'
                    }`}>
                    {card.active ? 'Active' : 'Inactive'}
                  </span>

                  <CustomToggle
                    checked={card.active}
                    onChange={() => toggleExtension(card.id)}
                  />
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>
    </>
  );
}