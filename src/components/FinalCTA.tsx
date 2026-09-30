import React from 'react';
import { ScrollReveal } from './ScrollReveal';

export const FinalCTA: React.FC = () => {
  const whatsappUrl =
    'https://wa.me/18498791012?text=' +
    encodeURIComponent('Hola, quiero información sobre las clases de natación en Boga Swim Academy.');

  return (
    <section
      className="w-full py-16 sm:py-20 lg:py-24 bg-gradient-to-br from-primary via-primary-container to-secondary text-surface-bright relative overflow-hidden"
      id="admisiones"
    >
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <svg className="w-full h-full" preserveAspectRatio="none" viewBox="0 0 100 100">
          <path d="M0,50 Q25,30 50,50 T100,50 L100,100 L0,100 Z" fill="currentColor"></path>
        </svg>
      </div>

      <div className="w-full px-4 sm:px-6 lg:px-12 max-w-5xl mx-auto relative z-10 text-center flex flex-col items-center">
        <ScrollReveal>
          <div className="inline-flex items-center gap-2 bg-surface-container-lowest/15 backdrop-blur-md px-3.5 sm:px-4 py-1.5 rounded-full mb-3 sm:mb-4 border border-white/10">
            <span className="material-symbols-outlined text-sun-amber text-[18px]">how_to_reg</span>
            <span className="text-xs font-semibold text-surface-bright">Inicia el proceso de admisión</span>
          </div>

          <h2 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-surface-bright max-w-3xl mb-3 leading-tight">
            El próximo paso de tu hijo comienza en el agua
          </h2>

          <p className="text-sm sm:text-base lg:text-lg text-surface-container-highest/90 max-w-2xl mb-6 sm:mb-8 font-normal leading-relaxed">
            Más que nadar, cultivamos seguridad, perseverancia y propósito.
            <br className="hidden sm:inline" /> Permítenos acompañar a tu familia en este camino de crecimiento integral.
          </p>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 sm:gap-4 w-full sm:w-auto">
            <a
              className="inline-flex items-center justify-center gap-2 bg-sun-amber hover:bg-tertiary-fixed-dim text-tertiary font-bold text-sm sm:text-base px-7 py-3.5 rounded-full shadow-xl hover:scale-105 transition-all duration-200 text-center"
              href="/inscripcion"
            >
              <span className="material-symbols-outlined text-[20px] sm:text-[22px]">how_to_reg</span>
              <span>Quiero inscribirme</span>
            </a>

            <a
              className="inline-flex items-center justify-center gap-2 bg-surface-container-lowest/20 hover:bg-surface-container-lowest/30 text-surface-bright font-semibold text-sm sm:text-base px-6 py-3.5 rounded-full transition-all border border-white/20 text-center"
              href={whatsappUrl}
              rel="noopener noreferrer"
              target="_blank"
            >
              <span className="material-symbols-outlined text-[20px] sm:text-[22px] text-sun-amber">chat</span>
              <span>Quiero información</span>
            </a>

            <a
              className="inline-flex items-center justify-center gap-2 bg-surface-container-lowest/10 hover:bg-surface-container-lowest/20 text-surface-bright font-semibold text-sm sm:text-base px-5 py-3.5 rounded-full transition-all border border-white/10 text-center"
              href="tel:+18498791012"
            >
              <span className="material-symbols-outlined text-[18px] sm:text-[20px]">call</span>
              <span>Llamar al 849-879-1012</span>
            </a>
          </div>

          <div className="pt-6 sm:pt-8 flex flex-wrap items-center justify-center gap-4 sm:gap-6 text-xs text-surface-container-highest/80">
            <span className="flex items-center gap-1.5">
              <span className="material-symbols-outlined text-[16px] text-aquatic-emerald">check_circle</span>
              Evaluación de nivel inicial sin costo
            </span>
            <span className="flex items-center gap-1.5">
              <span className="material-symbols-outlined text-[16px] text-aquatic-emerald">check_circle</span>
              Cupos por orden de solicitud
            </span>
            <span className="flex items-center gap-1.5">
              <span className="material-symbols-outlined text-[16px] text-aquatic-emerald">check_circle</span>
              Santo Domingo Oeste
            </span>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};
