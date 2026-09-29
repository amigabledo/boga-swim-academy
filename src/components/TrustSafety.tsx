import React from 'react';
import { ScrollReveal } from './ScrollReveal';

export const TrustSafety: React.FC = () => {
  return (
    <section className="w-full py-16 sm:py-20 lg:py-24 bg-surface-container-low/40">
      <div className="w-full px-4 sm:px-6 lg:px-12 max-w-7xl mx-auto">
        <ScrollReveal>
          <div className="max-w-3xl mb-8 sm:mb-12">
            <span className="text-xs font-bold text-secondary tracking-normal block mb-1">Tranquilidad para los padres</span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-primary tracking-tight mb-2">
              Un entorno estructurado, afectivo y seguro
            </h2>
            <p className="text-xs sm:text-sm lg:text-base text-on-surface-variant">
              Sabemos que confiar el cuidado de un hijo en el agua es una decisión importante. En Boga Swim Academy combinamos una metodología probada con la calidez humana y la vocación docente que tu familia merece.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 items-stretch">
          <ScrollReveal delay={50} className="h-full">
            <div className="bg-surface-container-lowest border border-slate-100 p-5 sm:p-6 rounded-2xl shadow-sm flex flex-col gap-2 h-full">
              <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-secondary-fixed flex items-center justify-center text-secondary mb-1">
                <span className="material-symbols-outlined text-[22px] sm:text-[24px]">scuba_diving</span>
              </div>
              <h3 className="font-bold text-sm sm:text-base text-primary">Acompañamiento dentro del agua</h3>
              <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed">
                Nuestros instructores permanecen sumergidos guiando a los estudiantes, garantizando corrección táctil y tranquilidad total.
              </p>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={150} className="h-full">
            <div className="bg-surface-container-lowest border border-slate-100 p-5 sm:p-6 rounded-2xl shadow-sm flex flex-col gap-2 h-full">
              <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-secondary-fixed flex items-center justify-center text-secondary mb-1">
                <span className="material-symbols-outlined text-[22px] sm:text-[24px]">reduce_capacity</span>
              </div>
              <h3 className="font-bold text-sm sm:text-base text-primary">Grupos organizados por etapa</h3>
              <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed">
                Cada niño aprende con compañeros de su mismo rango de edad y nivel madurativo, fomentando la sana socialización y el respeto.
              </p>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={250} className="h-full">
            <div className="bg-surface-container-lowest border border-slate-100 p-5 sm:p-6 rounded-2xl shadow-sm flex flex-col gap-2 h-full">
              <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-secondary-fixed flex items-center justify-center text-secondary mb-1">
                <span className="material-symbols-outlined text-[22px] sm:text-[24px]">fort</span>
              </div>
              <h3 className="font-bold text-sm sm:text-base text-primary">Enfoque en salvamento acuático</h3>
              <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed">
                No solo enseñamos natación deportiva; capacitamos al nadador para saber flotar, respirar y reaccionar de forma segura ante cualquier eventualidad.
              </p>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={350} className="h-full">
            <div className="bg-surface-container-lowest border border-slate-100 p-5 sm:p-6 rounded-2xl shadow-sm flex flex-col gap-2 h-full">
              <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-secondary-fixed flex items-center justify-center text-secondary mb-1">
                <span className="material-symbols-outlined text-[22px] sm:text-[24px]">handshake</span>
              </div>
              <h3 className="font-bold text-sm sm:text-base text-primary">Alianza continua con las familias</h3>
              <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed">
                Mantenemos un canal abierto de comunicación con los padres, reportando los avances de cada alumno y celebrando juntos cada logro alcanzado.
              </p>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
};
