import React from 'react';
import { ScrollReveal } from './ScrollReveal';

export const Methodology: React.FC = () => {
  return (
    <section className="w-full py-16 sm:py-20 lg:py-24 bg-surface" id="metodologia">
      <div className="w-full px-4 sm:px-6 lg:px-12 max-w-7xl mx-auto">
        <ScrollReveal>
          <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12">
            <span className="text-xs font-bold text-secondary tracking-normal block mb-1">Estructura académica</span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-primary tracking-tight mb-2">
              ¿Qué hace diferente a Boga Swim Academy?
            </h2>
            <p className="text-sm sm:text-base text-on-surface-variant">
              Un modelo pedagógico que combina el rigor técnico de la natación con la formación del carácter, respetando el tiempo madurativo de cada estudiante.
            </p>
          </div>
        </ScrollReveal>

        {/* Fila superior de estadísticas y métricas (armonizada y equilibrada con la fila inferior) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 mb-8 sm:mb-10 items-stretch">
          {/* Métrica 1: Formación anual */}
          <ScrollReveal delay={50} className="h-full">
            <div className="bg-surface-container-lowest border border-slate-200/80 p-5 rounded-2xl shadow-sm hover:shadow-md transition-all duration-300 h-full flex flex-col justify-between group">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-semibold text-secondary">Formación anual</span>
                  <div className="w-8 h-8 rounded-lg bg-surface-container-high/70 flex items-center justify-center text-secondary">
                    <span className="material-symbols-outlined text-[19px]">calendar_month</span>
                  </div>
                </div>
                <div className="text-3xl sm:text-4xl font-extrabold text-primary tracking-tight leading-none mb-1">
                  43
                </div>
                <h4 className="font-bold text-sm text-primary leading-snug mb-1.5">
                  Semanas de instrucción
                </h4>
              </div>
              <p className="text-xs text-on-surface-variant leading-relaxed pt-2 border-t border-slate-100">
                Continuidad todo el año escolar sin pérdidas de ritmo ni retrocesos técnicos.
              </p>
            </div>
          </ScrollReveal>

          {/* Métrica 2: Frecuencia semanal */}
          <ScrollReveal delay={150} className="h-full">
            <div className="bg-surface-container-lowest border border-slate-200/80 p-5 rounded-2xl shadow-sm hover:shadow-md transition-all duration-300 h-full flex flex-col justify-between group">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-semibold text-secondary">Frecuencia semanal</span>
                  <div className="w-8 h-8 rounded-lg bg-surface-container-high/70 flex items-center justify-center text-secondary">
                    <span className="material-symbols-outlined text-[19px]">timer</span>
                  </div>
                </div>
                <div className="flex items-baseline gap-1.5 text-3xl sm:text-4xl font-extrabold text-primary tracking-tight leading-none mb-1">
                  <span>1</span>
                  <span className="text-lg font-bold text-secondary">hora</span>
                </div>
                <h4 className="font-bold text-sm text-primary leading-snug mb-1.5">
                  De desarrollo por sesión
                </h4>
              </div>
              <p className="text-xs text-on-surface-variant leading-relaxed pt-2 border-t border-slate-100">
                Calentamiento en seco, instrucción técnica y cierre reflexivo en valores.
              </p>
            </div>
          </ScrollReveal>

          {/* Métrica 3: Dimensión espiritual */}
          <ScrollReveal delay={250} className="h-full">
            <div className="bg-surface-container-lowest border border-slate-200/80 p-5 rounded-2xl shadow-sm hover:shadow-md transition-all duration-300 h-full flex flex-col justify-between group">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-semibold text-secondary">Dimensión espiritual</span>
                  <div className="w-8 h-8 rounded-lg bg-surface-container-high/70 flex items-center justify-center text-secondary">
                    <span className="material-symbols-outlined text-[19px]">menu_book</span>
                  </div>
                </div>
                <div className="text-3xl sm:text-4xl font-extrabold text-primary tracking-tight leading-none mb-1">
                  10
                </div>
                <h4 className="font-bold text-sm text-primary leading-snug mb-1.5">
                  Principios bíblicos
                </h4>
              </div>
              <p className="text-xs text-on-surface-variant leading-relaxed pt-2 border-t border-slate-100">
                Un principio por cada mes del año escolar, asimilado de forma práctica en cada sesión.
              </p>
            </div>
          </ScrollReveal>

          {/* Métrica 4: Seguridad máxima */}
          <ScrollReveal delay={350} className="h-full">
            <div className="bg-surface-container-lowest border border-slate-200/80 p-5 rounded-2xl shadow-sm hover:shadow-md transition-all duration-300 h-full flex flex-col justify-between group">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-semibold text-secondary">Seguridad máxima</span>
                  <div className="w-8 h-8 rounded-lg bg-surface-container-high/70 flex items-center justify-center text-secondary">
                    <span className="material-symbols-outlined text-[19px]">health_and_safety</span>
                  </div>
                </div>
                <div className="text-3xl sm:text-4xl font-extrabold text-primary tracking-tight leading-none mb-1">
                  1:5
                </div>
                <h4 className="font-bold text-sm text-primary leading-snug mb-1.5">
                  Ratio entrenador / alumnos
                </h4>
              </div>
              <p className="text-xs text-on-surface-variant leading-relaxed pt-2 border-t border-slate-100">
                Atención minuciosa para que ningún infante quede fuera de la vista y guía del coach.
              </p>
            </div>
          </ScrollReveal>
        </div>

        {/* Fila inferior: Evolución metódica paso a paso (equilibrada con la fila superior) */}
        <ScrollReveal delay={200}>
          <div className="bg-surface-container-low border border-slate-200/50 p-5 sm:p-7 lg:p-8 rounded-2xl sm:rounded-3xl">
            <div className="mb-5 sm:mb-6">
              <h3 className="text-lg sm:text-xl font-bold text-primary mb-1">Evolución metódica paso a paso</h3>
              <p className="text-xs sm:text-sm text-on-surface-variant">
                Los 4 peldaños esenciales que cada nadador recorre en Boga: inmersión, respiración, flotación, autonomía y estilo.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 items-stretch">
              <ScrollReveal delay={250} className="h-full">
                <div className="bg-surface-container-lowest border border-slate-200/80 p-5 rounded-2xl shadow-sm hover:shadow-md transition-all duration-300 h-full flex flex-col justify-between group">
                  <div>
                    <div className="w-8 h-8 rounded-lg bg-secondary/10 text-secondary font-extrabold text-sm flex items-center justify-center mb-3">
                      01
                    </div>
                    <h4 className="font-bold text-sm text-primary mb-1.5 leading-snug">
                      Adaptación y seguridad
                    </h4>
                  </div>
                  <p className="text-xs text-on-surface-variant leading-relaxed pt-2 border-t border-slate-100">
                    Superación del miedo al agua, inmersiones lúdicas y orientación espacial sin elementos restrictivos.
                  </p>
                </div>
              </ScrollReveal>

              <ScrollReveal delay={350} className="h-full">
                <div className="bg-surface-container-lowest border border-slate-200/80 p-5 rounded-2xl shadow-sm hover:shadow-md transition-all duration-300 h-full flex flex-col justify-between group">
                  <div>
                    <div className="w-8 h-8 rounded-lg bg-secondary/10 text-secondary font-extrabold text-sm flex items-center justify-center mb-3">
                      02
                    </div>
                    <h4 className="font-bold text-sm text-primary mb-1.5 leading-snug">
                      Alineación y fundamentos
                    </h4>
                  </div>
                  <p className="text-xs text-on-surface-variant leading-relaxed pt-2 border-t border-slate-100">
                    Dominio del equilibrio horizontal, patada sostenida y respiración lateral rítmica sin tensión en la nuca.
                  </p>
                </div>
              </ScrollReveal>

              <ScrollReveal delay={450} className="h-full">
                <div className="bg-surface-container-lowest border border-slate-200/80 p-5 rounded-2xl shadow-sm hover:shadow-md transition-all duration-300 h-full flex flex-col justify-between group">
                  <div>
                    <div className="w-8 h-8 rounded-lg bg-secondary/10 text-secondary font-extrabold text-sm flex items-center justify-center mb-3">
                      03
                    </div>
                    <h4 className="font-bold text-sm text-primary mb-1.5 leading-snug">
                      Desarrollo de estilos
                    </h4>
                  </div>
                  <p className="text-xs text-on-surface-variant leading-relaxed pt-2 border-t border-slate-100">
                    Coordinación de brazos y respiración en crol y dorso, seguida de introducción a pecho y mariposa.
                  </p>
                </div>
              </ScrollReveal>

              <ScrollReveal delay={550} className="h-full">
                <div className="bg-surface-container-lowest border border-slate-200/80 p-5 rounded-2xl shadow-sm hover:shadow-md transition-all duration-300 h-full flex flex-col justify-between group">
                  <div>
                    <div className="w-8 h-8 rounded-lg bg-secondary/10 text-secondary font-extrabold text-sm flex items-center justify-center mb-3">
                      04
                    </div>
                    <h4 className="font-bold text-sm text-primary mb-1.5 leading-snug">
                      Optimización y liderazgo
                    </h4>
                  </div>
                  <p className="text-xs text-on-surface-variant leading-relaxed pt-2 border-t border-slate-100">
                    Eficiencia energética, velocidad, técnicas de salvamento y vivencia de virtudes en el podio de la vida.
                  </p>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};
