import React from 'react';

export const FinalCTA: React.FC = () => {
  const whatsappUrl =
    'https://wa.me/18496791032?text=' +
    encodeURIComponent('Hola, deseo solicitar información e inscribirme en Boga Swim Academy');

  return (
    <section
      className="w-full py-20 lg:py-24 bg-gradient-to-br from-primary via-primary-container to-secondary text-surface-bright relative overflow-hidden"
      id="inscripcion"
    >
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <svg className="w-full h-full" preserveAspectRatio="none" viewBox="0 0 100 100">
          <path d="M0,50 Q25,30 50,50 T100,50 L100,100 L0,100 Z" fill="currentColor"></path>
        </svg>
      </div>

      <div className="w-full px-6 lg:px-12 max-w-5xl mx-auto relative z-10 text-center flex flex-col items-center">
        <div className="inline-flex items-center gap-2 bg-surface-container-lowest/15 backdrop-blur-md px-4 py-1.5 rounded-full mb-4 border border-white/10">
          <span className="material-symbols-outlined text-sun-amber text-[18px]">how_to_reg</span>
          <span className="text-xs font-semibold text-surface-bright">Inicia el proceso de admisión</span>
        </div>

        <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-surface-bright max-w-3xl mb-3 leading-tight">
          El próximo paso de tu hijo comienza en el agua
        </h2>

        <p className="text-base sm:text-lg text-surface-container-highest/90 max-w-2xl mb-8 font-normal leading-relaxed">
          Más que nadar, cultivamos seguridad, perseverancia y propósito.
          <br className="hidden sm:inline" /> Permítenos acompañar a tu familia en este camino de crecimiento integral.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4">
          <a
            className="inline-flex items-center gap-2 bg-sun-amber hover:bg-tertiary-fixed-dim text-tertiary font-bold text-base px-8 py-3.5 rounded-full shadow-xl hover:scale-105 transition-all duration-200"
            href={whatsappUrl}
            rel="noopener noreferrer"
            target="_blank"
          >
            <span className="material-symbols-outlined text-[22px]">chat</span>
            <span>Quiero información e inscripción</span>
          </a>

          <a
            className="inline-flex items-center gap-2 bg-surface-container-lowest/20 hover:bg-surface-container-lowest/30 text-surface-bright font-semibold text-base px-6 py-3.5 rounded-full transition-all border border-white/20"
            href="tel:+18496791032"
          >
            <span className="material-symbols-outlined text-[20px]">call</span>
            <span>Llamar al 849-679-1032</span>
          </a>
        </div>

        <div className="pt-8 flex flex-wrap items-center justify-center gap-6 text-xs text-surface-container-highest/80">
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
      </div>
    </section>
  );
};
