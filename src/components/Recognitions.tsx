import React from 'react';
import { ScrollReveal } from './ScrollReveal';

export const Recognitions: React.FC = () => {
  return (
    <section className="w-full py-16 sm:py-20 lg:py-24 bg-surface" id="reconocimientos">
      <div className="w-full px-4 sm:px-6 lg:px-12 max-w-7xl mx-auto">
        <ScrollReveal>
          <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
            <span className="text-xs font-bold text-secondary tracking-normal block mb-1">Distinciones de mérito</span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-primary tracking-tight mb-2">
              <span>Reconocimientos oficiales</span>
              <br />
              <span>de Boga Swim Academy</span>
            </h2>
            <p className="text-xs sm:text-sm lg:text-base text-on-surface-variant">
              En nuestra academia premiamos de manera integral dos pilares esenciales: la aptitud técnica en el agua y la actitud ejemplar del carácter.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 items-stretch">
          {/* Distinción Honor Fares */}
          <ScrollReveal delay={100} className="h-full">
            <div className="bg-surface-container-lowest border border-slate-100 p-6 sm:p-8 rounded-2xl sm:rounded-3xl shadow-sm flex flex-col justify-between h-full transition-all duration-300 hover:shadow-md">
              <div>
                <div className="flex items-start justify-between mb-4">
                  <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-amber-100/70 text-amber-700 flex items-center justify-center">
                    <span className="material-symbols-outlined text-[28px] sm:text-[32px]">military_tech</span>
                  </div>
                  <span className="px-3 py-1 rounded-full bg-surface-container-high text-xs font-semibold text-primary">
                    Distinción especial
                  </span>
                </div>
                <div className="flex flex-col gap-1.5 sm:gap-2">
                  <h3 className="text-xl sm:text-2xl font-bold text-primary">Honor Fares</h3>
                  <span className="text-xs font-bold text-secondary">Hombres de brecha</span>
                  <p className="text-xs sm:text-sm lg:text-base text-on-surface-variant leading-relaxed mt-1">
                    Por ser abridores de brechas. Reconoce al nadador que muestra un nivel avanzado en los estilos de natación, combinando una sobresaliente aptitud técnica con una actitud valiente de determinación frente a los desafíos en el agua.
                  </p>
                </div>
              </div>
              <div className="bg-surface-container-low border border-slate-200/40 p-3 sm:p-3.5 rounded-xl mt-5 sm:mt-6 text-xs text-on-surface-variant flex items-center gap-2">
                <span className="material-symbols-outlined text-secondary text-[18px] shrink-0">verified</span>
                <span>Criterio: Aptitud técnica en estilos y actitud de apertura de brecha con determinación constante.</span>
              </div>
            </div>
          </ScrollReveal>

          {/* Distinción Honor Josué */}
          <ScrollReveal delay={200} className="h-full">
            <div className="bg-surface-container-lowest border border-slate-100 p-6 sm:p-8 rounded-2xl sm:rounded-3xl shadow-sm flex flex-col justify-between h-full transition-all duration-300 hover:shadow-md">
              <div>
                <div className="flex items-start justify-between mb-4">
                  <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-secondary-fixed text-secondary flex items-center justify-center">
                    <span className="material-symbols-outlined text-[28px] sm:text-[32px]">shield_with_heart</span>
                  </div>
                  <span className="px-3 py-1 rounded-full bg-surface-container-high text-xs font-semibold text-primary">
                    Distinción especial
                  </span>
                </div>
                <div className="flex flex-col gap-1.5 sm:gap-2">
                  <h3 className="text-xl sm:text-2xl font-bold text-primary">Honor Josué</h3>
                  <span className="text-xs font-bold text-secondary">Esfuerzo y valentía</span>
                  <p className="text-xs sm:text-sm lg:text-base text-on-surface-variant leading-relaxed mt-1">
                    Por mostrar esfuerzo y valentía. Reconoce al nadador que muestra buenos niveles de dominio en natación, reflejando aptitud técnica continua y una actitud ejemplar de perseverancia, respeto a sus instructores y compañerismo.
                  </p>
                </div>
              </div>
              <div className="bg-surface-container-low border border-slate-200/40 p-3 sm:p-3.5 rounded-xl mt-5 sm:mt-6 text-xs text-on-surface-variant flex items-center gap-2">
                <span className="material-symbols-outlined text-secondary text-[18px] shrink-0">verified</span>
                <span>Criterio: Dominio de nado comprobado, actitud de valentía, perseverancia y respeto fraternal.</span>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
};
