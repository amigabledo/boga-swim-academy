import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

interface NavbarProps {
  isHome?: boolean;
}

export const Navbar: React.FC<NavbarProps> = ({ isHome = true }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('inicio');

  useEffect(() => {
    if (!isHome) return;

    const handleScroll = () => {
      const sections = ['inicio', 'filosofia', 'programas', 'metodologia', 'valores', 'galeria', 'ubicacion'];
      const scrollPosition = window.scrollY + 120;
      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [isHome]);

  const navLinks = [
    { id: 'inicio', name: 'Inicio', href: isHome ? '#inicio' : '/#inicio' },
    { id: 'filosofia', name: 'Filosofía', href: isHome ? '#filosofia' : '/#filosofia' },
    { id: 'programas', name: 'Programas', href: isHome ? '#programas' : '/#programas' },
    { id: 'metodologia', name: 'Metodología', href: isHome ? '#metodologia' : '/#metodologia' },
    { id: 'valores', name: 'Valores', href: isHome ? '#valores' : '/#valores' },
    { id: 'galeria', name: 'Galería', href: isHome ? '#galeria' : '/#galeria' },
    { id: 'ubicacion', name: 'Ubicación', href: isHome ? '#ubicacion' : '/#ubicacion' },
  ];

  const whatsappInfoUrl =
    'https://wa.me/18498791012?text=' +
    encodeURIComponent('Hola, quiero información sobre las clases de natación en Boga Swim Academy.');

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-surface-container-lowest/90 backdrop-blur-xl border-b border-surface-container/60 transition-all duration-300 shadow-[0_1px_8px_rgba(15,43,92,0.04)]">
      <div className="h-20 w-full px-4 sm:px-6 lg:px-12 max-w-7xl mx-auto flex items-center justify-between gap-4">
        {/* Logotipo oficial */}
        <a className="flex items-center gap-3.5 shrink-0 group" href="/">
          <img
            alt="Boga Swim Academy"
            className="h-10 w-auto object-contain transition-transform group-hover:scale-105 duration-200"
            src="/assets/branding/logo-transparent.png"
            width={40}
            height={40}
            decoding="async"
          />
          <div className="hidden sm:flex flex-col">
            <span className="font-bold text-lg text-primary tracking-tight leading-tight">Boga Swim Academy</span>
            <span className="text-xs text-secondary font-medium tracking-normal">Formación acuática y valores</span>
          </div>
        </a>

        {/* Navegación de escritorio */}
        <nav className="hidden xl:flex items-center gap-7">
          {navLinks.map((link) => {
            const isActive = isHome && activeSection === link.id;
            return (
              <a
                key={link.id}
                href={link.href}
                className={
                  isActive
                    ? 'transition-all text-primary font-semibold bg-surface-container-high/80 rounded-full px-4 py-1.5 text-sm'
                    : 'text-on-surface-variant hover:text-primary transition-colors text-sm font-medium py-1.5'
                }
              >
                {link.name}
              </a>
            );
          })}
        </nav>

        {/* Acciones principales y botón móvil */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          {/* Botón: Quiero información -> WhatsApp */}
          <a
            className="hidden sm:inline-flex items-center gap-1.5 text-xs lg:text-sm font-semibold text-primary hover:text-secondary bg-surface-container-low hover:bg-surface-container px-3.5 py-2.5 rounded-full border border-slate-200/80 transition-all"
            href={whatsappInfoUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            <span className="material-symbols-outlined text-[18px] text-aquatic-emerald">chat</span>
            <span>Quiero información</span>
          </a>

          {/* Botón: Quiero inscribirme -> Formulario /inscripcion */}
          <a
            className="inline-flex items-center gap-2 bg-sun-amber hover:bg-tertiary-fixed-dim text-tertiary font-bold text-xs sm:text-sm px-4 sm:px-5 py-2.5 rounded-full shadow-[0_4px_14px_rgba(245,158,11,0.25)] hover:scale-[1.02] active:scale-[0.98] transition-all duration-200"
            href="/inscripcion"
          >
            <span className="material-symbols-outlined text-[18px]">how_to_reg</span>
            <span>Quiero inscribirme</span>
          </a>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="xl:hidden p-2 rounded-xl text-primary hover:bg-surface-container-high transition-colors focus:outline-none"
            aria-label="Abrir menú"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Menú móvil desplegable */}
      {mobileMenuOpen && (
        <div className="xl:hidden bg-surface-container-lowest border-b border-surface-container/60 px-6 py-4 shadow-xl space-y-3">
          <nav className="flex flex-col space-y-1">
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`px-4 py-2.5 rounded-xl text-sm font-semibold transition-colors ${
                  isHome && activeSection === link.id
                    ? 'bg-surface-container-high text-primary'
                    : 'text-on-surface-variant hover:bg-surface-container-low hover:text-primary'
                }`}
              >
                {link.name}
              </a>
            ))}
          </nav>

          <div className="pt-3 border-t border-slate-100 flex flex-col gap-2.5">
            <a
              href="/inscripcion"
              onClick={() => setMobileMenuOpen(false)}
              className="inline-flex items-center justify-center gap-2 bg-sun-amber hover:bg-tertiary-fixed-dim text-tertiary font-bold text-sm px-5 py-3 rounded-xl shadow-sm text-center"
            >
              <span className="material-symbols-outlined text-[18px]">how_to_reg</span>
              <span>Quiero inscribirme</span>
            </a>

            <a
              href={whatsappInfoUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileMenuOpen(false)}
              className="inline-flex items-center justify-center gap-2 bg-surface-container-low hover:bg-surface-container text-primary font-semibold text-sm px-4 py-2.5 rounded-xl border border-slate-200 text-center"
            >
              <span className="material-symbols-outlined text-[18px] text-aquatic-emerald">chat</span>
              <span>Quiero información por WhatsApp</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
