import React from 'react';
import { ScrollReveal } from './ScrollReveal';

export const Storytelling: React.FC = () => {
  return (
    <section className="w-full py-16 sm:py-20 lg:py-24 bg-surface" id="filosofia">
      <div className="w-full px-4 sm:px-6 lg:px-12 max-w-7xl mx-auto">
        {/* Encabezado de la sección */}
        <ScrollReveal>
          <div className="max-w-3xl mb-8 sm:mb-12">
            <span className="text-xs font-bold text-secondary tracking-normal block mb-1">Filosofía e identidad</span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-primary tracking-tight mb-3">
              <span>No solo enseñamos a nadar.</span>
              <br />
              <span>Enseñamos a avanzar.</span>
            </h2>
            <p className="text-sm sm:text-base lg:text-lg text-on-surface-variant leading-relaxed font-normal">
              El nombre de nuestra academia proviene del pasaje de <strong>Lucas 5:4</strong>: <em>«Boga mar adentro»</em>. Bogar significa avanzar hacia lo profundo, tener la valentía de creer cuando aún no se ven los resultados y poner toda la confianza en Aquel que nos sostiene.
            </p>
          </div>
        </ScrollReveal>

        {/* Cuadrícula dividida */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-stretch">
          {/* Columna izquierda: mosaico visual doble a toda la altura de la sección */}
          <ScrollReveal delay={100} className="lg:col-span-5 h-full">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 h-full">
              <div className="relative rounded-2xl overflow-hidden shadow-sm border border-slate-100 h-full min-h-[320px] sm:min-h-[440px] lg:min-h-full group">
                <img
                  alt="Valores y fe vivencial en Boga Swim Academy"
                  className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.02]"
                  src="/assets/gallery/girls-praying-boga.webp"
                  width={990}
                  height={557}
                  loading="lazy"
                  decoding="async"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/85 via-transparent to-transparent pointer-events-none"></div>
                <div className="absolute bottom-3.5 left-3.5 right-3.5 text-surface-bright text-xs font-semibold drop-shadow">
                  Fe y valores en cada clase
                </div>
              </div>

              <div className="relative rounded-2xl overflow-hidden shadow-sm border border-slate-100 h-full min-h-[320px] sm:min-h-[440px] lg:min-h-full group">
                <img
                  alt="Acompañamiento seguro y afectivo en el agua"
                  className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.02]"
                  src="/assets/gallery/storytelling-right.webp"
                  width={680}
                  height={680}
                  loading="lazy"
                  decoding="async"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/85 via-transparent to-transparent pointer-events-none"></div>
                <div className="absolute bottom-3.5 left-3.5 right-3.5 text-surface-bright text-xs font-semibold drop-shadow">
                  Acompañamiento seguro y afectivo
                </div>
              </div>
            </div>
          </ScrollReveal>

          {/* Columna derecha: tarjetas de misión, visión y pilares */}
          <ScrollReveal delay={200} className="lg:col-span-7 flex flex-col justify-between gap-4 sm:gap-5">
            <div className="bg-surface-container-low border border-slate-200/50 p-5 sm:p-6 rounded-2xl shadow-sm">
              <div className="flex items-center gap-2.5 text-primary mb-2">
                <span className="material-symbols-outlined text-secondary">flag</span>
                <h3 className="font-bold text-base sm:text-lg text-primary">Nuestra misión</h3>
              </div>
              <p className="text-xs sm:text-sm lg:text-base text-on-surface-variant leading-relaxed">
                Levantar una generación de líderes capaces de desarrollar sus habilidades de nado con excelencia técnica, cultivando una fe activa, valentía, disciplina y un corazón de servicio para bendecir a su entorno.
              </p>
            </div>

            <div className="bg-surface-container-low border border-slate-200/50 p-5 sm:p-6 rounded-2xl shadow-sm">
              <div className="flex items-center gap-2.5 text-primary mb-2">
                <span className="material-symbols-outlined text-secondary">visibility</span>
                <h3 className="font-bold text-base sm:text-lg text-primary">Nuestra visión</h3>
              </div>
              <p className="text-xs sm:text-sm lg:text-base text-on-surface-variant leading-relaxed">
                Ser la academia acuática de referencia en Santo Domingo, reconocida como un medio de expansión para glorificar a Dios a través del deporte, la formación del carácter y el fortalecimiento del núcleo familiar.
              </p>
            </div>

            {/* Matriz de pilares de valor */}
            <div className="bg-surface-container-highest/50 border border-surface-variant/40 p-4 sm:p-6 rounded-2xl flex flex-col gap-2">
              <span className="text-xs font-bold text-primary">Pilares fundamentales</span>
              <div className="flex flex-wrap gap-2 pt-1">
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-surface-container-lowest text-primary text-xs font-semibold shadow-sm border border-slate-100">
                  <span className="material-symbols-outlined text-[15px] sm:text-[16px] text-sun-amber">auto_awesome</span>
                  Fe vivencial
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-surface-container-lowest text-primary text-xs font-semibold shadow-sm border border-slate-100">
                  <span className="material-symbols-outlined text-[15px] sm:text-[16px] text-coral-swimmer">favorite</span>
                  Amor fraternal
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-surface-container-lowest text-primary text-xs font-semibold shadow-sm border border-slate-100">
                  <span className="material-symbols-outlined text-[15px] sm:text-[16px] text-secondary">spa</span>
                  Paz y autocontrol
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-surface-container-lowest text-primary text-xs font-semibold shadow-sm border border-slate-100">
                  <span className="material-symbols-outlined text-[15px] sm:text-[16px] text-aquatic-emerald">shield</span>
                  Temor de Dios
                </span>
              </div>
              <p className="text-xs text-on-surface-variant mt-2 flex items-start gap-1.5">
                <span className="material-symbols-outlined text-[16px] text-sun-amber shrink-0 mt-0.5">lightbulb</span>
                <span>
                  Cada sesión se desarrolla con respeto al ritmo del nadador, calidad formativa y comunicación constante con los padres de familia.
                </span>
              </p>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
};
