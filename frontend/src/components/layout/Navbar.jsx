import { useEffect, useRef, useState } from 'react';

export function Navbar({ lang = 'ES', setLang, darkText = false, navigate }) {
  const [isOpen, setIsOpen] = useState(false);
  const [showExperiences, setShowExperiences] = useState(true);
  const [scrolled, setScrolled] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const menuRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!isOpen && !langOpen) return;

    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setIsOpen(false);
        setLangOpen(false);
      }
    };

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
        setLangOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, langOpen]);

  const toggleMenu = () => {
    setIsOpen((prev) => !prev);
    setLangOpen(false);
  };

  const handleNav = (path) => {
    setIsOpen(false);
    setLangOpen(false);
    if (navigate) {
      navigate(path);
    } else {
      window.location.href = path;
    }
  };

  const handleLangSelect = (nextLang) => {
    if (setLang) {
      setLang(nextLang);
    }
    setLangOpen(false);
  };

  // Si hizo scroll, la barra pasa a fondo oscuro glass, así el texto siempre va en blanco
  const useDarkText = darkText && !scrolled;
  const textColor = useDarkText ? 'text-[#2C3E35]' : 'text-white';
  const dividerColor = useDarkText ? 'text-[#2C3E35]/40' : 'text-white/40';
  const borderColor = useDarkText ? 'border-[#2C3E35]' : 'border-white';
  const burgerBg = useDarkText ? 'bg-[#2C3E35]' : 'bg-white';
  const reserveHover = scrolled
    ? 'hover:bg-white hover:text-[#1f2d26] hover:border-white'
    : 'hover:bg-[#2C3E35] hover:text-white hover:border-[#2C3E35]';

  const renderLangSelector = (forceWhite = false) => {
    const currentTextColor = forceWhite ? 'text-white' : textColor;

    return (
      <div className="relative">
        <button
          type="button"
          onClick={() => setLangOpen((prev) => !prev)}
          className={`flex items-center gap-1 ${currentTextColor} font-sans text-sm cursor-pointer select-none hover:opacity-80 transition-opacity focus:outline-none`}
          aria-expanded={langOpen}
          aria-label="Cambiar idioma"
        >
          <span>{lang}</span>
          <svg
            className={`w-3 h-3 fill-current transition-transform duration-200 ${
              langOpen ? 'rotate-180' : ''
            }`}
            viewBox="0 0 20 20"
          >
            <path d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" />
          </svg>
        </button>

        {langOpen && (
          <div className="absolute left-0 mt-2 w-20 bg-[#1f2d26]/95 backdrop-blur-lg border border-white/15 shadow-xl z-50 py-1">
            {['ES', 'EN'].map((option) => (
              <button
                key={option}
                type="button"
                onClick={() => handleLangSelect(option)}
                className={`block w-full text-left px-3 py-1.5 font-sans text-xs tracking-wide cursor-pointer transition-colors ${
                  lang === option
                    ? 'text-[#C88E4B] font-semibold'
                    : 'text-white hover:text-[#C88E4B]'
                }`}
              >
                {option}
              </button>
            ))}
          </div>
        )}
      </div>
    );
  };

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#1f2d26]/90 backdrop-blur-md shadow-md py-4'
          : 'bg-transparent py-6 md:py-8'
      }`}
    >
      {/* Contenedor centralizado */}
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-20 flex justify-between items-center relative">
        
        {/* LADO IZQUIERDO: Menú Hamburguesa */}
        <div className="relative" ref={menuRef}>
          
          {/* Estado cerrado */}
          {!isOpen && (
            <div className="flex items-center gap-4">
              <button
                type="button"
                onClick={toggleMenu}
                className={`flex items-center gap-2 ${textColor} hover:opacity-80 transition-opacity focus:outline-none cursor-pointer`}
                aria-label="Abrir menú"
              >
                <div className="flex flex-col gap-1 w-5">
                  <span className={`h-[2px] w-full ${burgerBg} block`}></span>
                  <span className={`h-[2px] w-full ${burgerBg} block`}></span>
                  <span className={`h-[2px] w-full ${burgerBg} block`}></span>
                </div>
                <span className="font-sans text-sm tracking-wide ml-1 font-medium">
                  Menú
                </span>
              </button>

              <span className={`${dividerColor} font-light`}>|</span>

              {renderLangSelector(false)}
            </div>
          )}

          {/* Menú desplegable Glass */}
          {isOpen && (
            <div className="absolute -top-3 -left-4 w-72 sm:w-80 bg-[#1f2d26]/95 backdrop-blur-lg border border-white/15 p-5 sm:p-6 z-50 text-white shadow-2xl transition-all">
              
              <div className="flex items-center gap-4 mb-4 pb-3 border-b border-white/10">
                <button
                  type="button"
                  onClick={toggleMenu}
                  className="flex items-center gap-2 text-white hover:opacity-80 transition-opacity focus:outline-none cursor-pointer"
                  aria-label="Cerrar menú"
                >
                  <svg className="w-4 h-4 stroke-current" fill="none" viewBox="0 0 24 24" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                  <span className="font-sans text-sm tracking-wide font-medium">
                    Cerrar
                  </span>
                </button>

                <span className="text-white/40 font-light">|</span>

                {renderLangSelector(true)}
              </div>

              <nav>
                <ul className="flex flex-col gap-3 font-sans text-sm font-medium tracking-wide">
                  <li>
                    <button
                      type="button"
                      onClick={() => handleNav('/')}
                      className="hover:text-[#C88E4B] transition-colors text-left w-full py-0.5 cursor-pointer"
                    >
                      Home
                    </button>
                  </li>

                  <li>
                    <button
                      type="button"
                      onClick={() => handleNav('/habitaciones')}
                      className="hover:text-[#C88E4B] transition-colors text-left w-full py-0.5 cursor-pointer"
                    >
                      Habitaciones
                    </button>
                  </li>

                  {/* Sección Experiencias */}
                  <li>
                    <button
                      type="button"
                      onClick={() => setShowExperiences((prev) => !prev)}
                      className="flex items-center justify-between w-full hover:text-[#C88E4B] transition-colors text-left font-sans text-sm font-medium tracking-wide cursor-pointer py-0.5 focus:outline-none"
                    >
                      <span>Experiencias</span>
                      <svg
                        className={`w-3.5 h-3.5 stroke-current transition-transform duration-300 ${
                          showExperiences ? 'rotate-180' : ''
                        }`}
                        fill="none"
                        viewBox="0 0 24 24"
                        strokeWidth="1.5"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
                      </svg>
                    </button>

                    {/* Submenú de Experiencias */}
                    <div
                      className={`flex flex-col gap-2 mt-1 ml-3 font-sans text-xs font-light text-white/85 overflow-hidden transition-all duration-300 ${
                        showExperiences ? 'max-h-48 opacity-100 py-1' : 'max-h-0 opacity-0'
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => handleNav('/experiencias/bienestar')}
                        className="hover:text-[#C88E4B] transition-colors text-left cursor-pointer py-0.5"
                      >
                        · Bienestar y tinajas
                      </button>
                      <button
                        type="button"
                        onClick={() => handleNav('/experiencias/salvaje-corazon')}
                        className="hover:text-[#C88E4B] transition-colors text-left cursor-pointer py-0.5"
                      >
                        · Expediciones (Salvaje Corazón)
                      </button>
                      <button
                        type="button"
                        onClick={() => handleNav('/experiencias/pesca-mosca')}
                        className="hover:text-[#C88E4B] transition-colors text-left cursor-pointer py-0.5"
                      >
                        · Pesca con Mosca / Fly fishing
                      </button>
                    </div>
                  </li>

                  <li>
                    <button
                      type="button"
                      onClick={() => handleNav('/gastronomia')}
                      className="hover:text-[#C88E4B] transition-colors text-left w-full py-0.5 cursor-pointer"
                    >
                      Gastronomía (Bòrek)
                    </button>
                  </li>

                  <li>
                    <button
                      type="button"
                      onClick={() => handleNav('/lodge')}
                      className="hover:text-[#C88E4B] transition-colors text-left w-full py-0.5 cursor-pointer"
                    >
                      Sustentabilidad
                    </button>
                  </li>
                </ul>
              </nav>

            </div>
          )}

        </div>

        {/* LADO DERECHO: Botón Reservar */}
        <div>
          <a
            href="#reservas"
            className={`px-6 py-2.5 border ${borderColor} ${textColor} font-sans text-sm tracking-wider ${reserveHover} transition-all`}
          >
            Reservar
          </a>
        </div>

      </div>
    </header>
  );
}

export default Navbar;