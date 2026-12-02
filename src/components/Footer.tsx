import React from 'react';

interface FooterProps {
  onOpenTerms?: () => void;
  onOpenPrivacy?: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenTerms, onOpenPrivacy }) => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full bg-primary text-surface-bright pt-12 sm:pt-16 pb-10">
      <div className="w-full px-4 sm:px-6 lg:px-12 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 mb-10 sm:mb-12">
          {/* Columna de identidad de la academia */}
          <div className="lg:col-span-4 flex flex-col gap-4">
            <div className="flex items-center gap-3">
              <div className="bg-surface-container-lowest/10 p-2 rounded-xl backdrop-blur-md inline-flex">
                <img
                  alt="Boga Swim Academy"
                  className="h-9 w-auto object-contain brightness-0 invert"
                  src="/assets/branding/logo-transparent.png"
                  width={71}
                  height={36}
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <span className="font-bold text-lg text-surface-container-lowest">Boga Swim Academy</span>
            </div>

            <p className="text-xs sm:text-sm text-surface-container-highest/80 max-w-sm leading-relaxed">
              Academia de natación formativa integral enfocada en excelencia técnica, seguridad acuática y formación de carácter con principios y virtudes de vida para toda la familia.
            </p>

            <div className="flex items-center gap-3 pt-1">
              <a
                className="w-9 h-9 rounded-full bg-primary-container flex items-center justify-center text-surface-container-lowest hover:bg-secondary-container hover:text-on-secondary-container transition-all"
                href="https://instagram.com/bogaswimacademy"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram de Boga Swim Academy"
              >
                <span className="material-symbols-outlined text-[18px]">photo_camera</span>
              </a>
              <a
                className="w-9 h-9 rounded-full bg-primary-container flex items-center justify-center text-surface-container-lowest hover:bg-secondary-container hover:text-on-secondary-container transition-all"
                href="https://wa.me/18498791012"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp de Boga Swim Academy"
              >
                <span className="material-symbols-outlined text-[18px]">chat</span>
              </a>
            </div>
          </div>

          {/* Programas por edad */}
          <div className="lg:col-span-3 flex flex-col gap-3">
            <h3 className="font-bold text-sm text-sun-amber mb-1">Programas por edad</h3>
            <ul className="flex flex-col gap-2.5 sm:gap-3">
              <li className="flex items-center justify-between gap-3 text-xs sm:text-sm py-1.5 border-b border-white/10">
                <div>
                  <p className="font-medium text-surface-bright">
                    Mekaddesh <span className="text-xs text-sun-amber font-normal">• Foca</span>
                  </p>
                  <p className="text-[11px] sm:text-xs text-surface-container-highest/70">Bebés y estimulación</p>
                </div>
                <span className="text-xs font-semibold text-secondary-container bg-surface-container-lowest/10 px-2.5 py-1 rounded whitespace-nowrap shrink-0">
                  1 – 3 años
                </span>
              </li>
              <li className="flex items-center justify-between gap-3 text-xs sm:text-sm py-1.5 border-b border-white/10">
                <div>
                  <p className="font-medium text-surface-bright">
                    Hidékel <span className="text-xs text-sun-amber font-normal">• Delfín</span>
                  </p>
                  <p className="text-[11px] sm:text-xs text-surface-container-highest/70">Iniciación y fundamentos</p>
                </div>
                <span className="text-xs font-semibold text-secondary-container bg-surface-container-lowest/10 px-2.5 py-1 rounded whitespace-nowrap shrink-0">
                  4 – 7 años
                </span>
              </li>
              <li className="flex items-center justify-between gap-3 text-xs sm:text-sm py-1.5 border-b border-white/10">
                <div>
                  <p className="font-medium text-surface-bright">
                    Maranatha <span className="text-xs text-sun-amber font-normal">• Tiburón</span>
                  </p>
                  <p className="text-[11px] sm:text-xs text-surface-container-highest/70">Desarrollo y estilos</p>
                </div>
                <span className="text-xs font-semibold text-secondary-container bg-surface-container-lowest/10 px-2.5 py-1 rounded whitespace-nowrap shrink-0">
                  8 – 13 años
                </span>
              </li>
              <li className="flex items-center justify-between gap-3 text-xs sm:text-sm py-1.5">
                <div>
                  <p className="font-medium text-surface-bright">
                    Ebenezer <span className="text-xs text-sun-amber font-normal">• Pez vela</span>
                  </p>
                  <p className="text-[11px] sm:text-xs text-surface-container-highest/70">Avanzado y adultos</p>
                </div>
                <span className="text-xs font-semibold text-secondary-container bg-surface-container-lowest/10 px-2.5 py-1 rounded whitespace-nowrap shrink-0">
                  14+ y adultos
                </span>
              </li>
            </ul>
          </div>

          {/* Menú institucional */}
          <div className="lg:col-span-2 flex flex-col gap-3">
            <h3 className="font-bold text-sm text-surface-container-lowest mb-1">Institucional</h3>
            <ul className="flex flex-col gap-2 text-xs sm:text-sm text-surface-container-highest/85">
              <li>
                <a className="hover:text-surface-container-lowest transition-colors py-1 inline-block" href="#filosofia">
                  Filosofía y misión
                </a>
              </li>
              <li>
                <a className="hover:text-surface-container-lowest transition-colors py-1 inline-block" href="#metodologia">
                  Método pedagógico
                </a>
              </li>
              <li>
                <a className="hover:text-surface-container-lowest transition-colors py-1 inline-block" href="#valores">
                  Valores del mes
                </a>
              </li>
              <li>
                <a className="hover:text-surface-container-lowest transition-colors py-1 inline-block" href="#galeria">
                  Instalaciones y clases
                </a>
              </li>
              <li>
                <a className="hover:text-surface-container-lowest transition-colors py-1 inline-block" href="#ubicacion">
                  Sede en Santo Domingo Oeste
                </a>
              </li>
            </ul>
          </div>

          {/* Contacto directo */}
          <div className="lg:col-span-3 flex flex-col gap-3">
            <h3 className="font-bold text-sm text-sun-amber mb-1">Contacto directo</h3>
            <ul className="flex flex-col gap-2.5 text-xs sm:text-sm text-surface-container-highest/85">
              <li className="flex items-start gap-2.5 py-1.5 border-b border-white/10">
                <span className="material-symbols-outlined text-[18px] text-sun-amber shrink-0 mt-0.5">location_on</span>
                <span className="leading-snug">
                  Calle 10 de Arroyo Bonito de Manoguayabo #16, Santo Domingo Oeste, R.D.
                </span>
              </li>
              <li className="flex items-center gap-2.5 py-1.5 border-b border-white/10">
                <span className="material-symbols-outlined text-[18px] text-aquatic-emerald shrink-0">call</span>
                <a className="hover:text-surface-container-lowest transition-colors" href="tel:+18498791012">
                  +1 (849) 879-1012
                </a>
              </li>
              <li className="flex items-center gap-2.5 py-1.5 border-b border-white/10">
                <span className="material-symbols-outlined text-[18px] text-aquatic-emerald shrink-0">chat</span>
                <a
                  className="hover:text-surface-container-lowest transition-colors"
                  href="https://wa.me/18498791012"
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  WhatsApp oficial de admisiones
                </a>
              </li>
              <li className="flex items-start gap-2.5 py-1.5">
                <span className="material-symbols-outlined text-[18px] text-secondary-container shrink-0 mt-0.5">schedule</span>
                <div className="flex flex-col gap-0.5">
                  <p className="font-medium text-surface-bright">Horario de clases:</p>
                  <p className="text-xs text-surface-container-highest/80">Miércoles: 4:30 pm – 7:00 pm</p>
                  <p className="text-xs text-surface-container-highest/80">Sábados: 8:30 am – 2:00 pm</p>
                </div>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-surface-container-highest/60 text-center sm:text-left">
          <div className="flex flex-col gap-0.5 leading-relaxed">
            <p>© {currentYear} Boga Swim Academy.</p>
            <p>Todos los derechos reservados.</p>
            <p>Excelencia en natación con propósito.</p>
          </div>
          <div className="flex items-center gap-4 justify-center">
            <button
              onClick={onOpenTerms}
              className="hover:text-surface-container-lowest transition-colors text-xs focus:outline-none underline-offset-2 hover:underline cursor-pointer"
            >
              Términos de servicio
            </button>
            <button
              onClick={onOpenPrivacy}
              className="hover:text-surface-container-lowest transition-colors text-xs focus:outline-none underline-offset-2 hover:underline cursor-pointer"
            >
              Política de privacidad
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
