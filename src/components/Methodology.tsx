import React from 'react';

export const Methodology: React.FC = () => {
  return (
    <section className="w-full py-16 sm:py-20 lg:py-24 bg-surface" id="metodologia">
      <div className="w-full px-4 sm:px-6 lg:px-12 max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12">
          <span className="text-xs font-bold text-secondary tracking-normal block mb-1">Estructura académica</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-primary tracking-tight mb-2">
            ¿Qué hace diferente a Boga Swim Academy?
          </h2>
          <p className="text-sm sm:text-base text-on-surface-variant">
            Un modelo pedagógico que combina el rigor técnico de la natación con la formación del carácter, respetando el tiempo madurativo de cada estudiante.
          </p>
        </div>

        {/* Fila bento de estadísticas y métricas (cubos con espaciado natural y homogéneo) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-10 sm:mb-12">
          {/* Cubo 1: Formación anual */}
          <div className="bg-primary text-surface-bright p-5 sm:p-6 rounded-2xl sm:rounded-3xl shadow-sm border border-primary-container flex flex-col justify-start transition-all hover:shadow-lg duration-300 hover:scale-[1.01]">
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs font-semibold text-sun-amber">Formación anual</span>
              <span className="material-symbols-outlined text-secondary-container text-[22px]">calendar_month</span>
            </div>
            <div className="text-4xl sm:text-5xl font-extrabold leading-none text-surface-bright mb-1.5">
              43
            </div>
            <h4 className="font-bold text-sm sm:text-base text-surface-bright leading-snug mb-1.5">
              Semanas de instrucción
            </h4>
            <p className="text-xs sm:text-sm text-surface-container-highest/80 leading-relaxed">
              Continuidad todo el año escolar sin pérdidas de ritmo ni retrocesos técnicos.
            </p>
          </div>

          {/* Cubo 2: Frecuencia semanal */}
          <div className="bg-surface-container-lowest border border-slate-100 p-5 sm:p-6 rounded-2xl sm:rounded-3xl shadow-sm flex flex-col justify-start transition-all duration-300 hover:shadow-lg hover:scale-[1.01]">
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs font-semibold text-secondary">Frecuencia semanal</span>
              <span className="material-symbols-outlined text-secondary text-[22px]">timer</span>
            </div>
            <div className="flex items-baseline gap-1.5 text-4xl sm:text-5xl font-extrabold leading-none text-primary mb-1.5">
              <span>1</span>
              <span className="text-xl sm:text-2xl font-bold text-secondary">hora</span>
            </div>
            <h4 className="font-bold text-sm sm:text-base text-primary leading-snug mb-1.5">
              De desarrollo por sesión
            </h4>
            <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed">
              Calentamiento en seco, instrucción técnica y cierre reflexivo en valores.
            </p>
          </div>

          {/* Cubo 3: Dimensión espiritual */}
          <div className="bg-surface-container-lowest border border-slate-100 p-5 sm:p-6 rounded-2xl sm:rounded-3xl shadow-sm flex flex-col justify-start transition-all duration-300 hover:shadow-lg hover:scale-[1.01]">
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs font-semibold text-secondary">Dimensión espiritual</span>
              <span className="material-symbols-outlined text-secondary text-[22px]">menu_book</span>
            </div>
            <div className="text-4xl sm:text-5xl font-extrabold leading-none text-primary mb-1.5">
              10
            </div>
            <h4 className="font-bold text-sm sm:text-base text-primary leading-snug mb-1.5">
              Principios bíblicos
            </h4>
            <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed">
              Un principio por cada mes del año escolar, asimilado de forma práctica en cada sesión.
            </p>
          </div>

          {/* Cubo 4: Seguridad máxima */}
          <div className="bg-surface-container-lowest border border-slate-100 p-5 sm:p-6 rounded-2xl sm:rounded-3xl shadow-sm flex flex-col justify-start transition-all duration-300 hover:shadow-lg hover:scale-[1.01]">
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs font-semibold text-secondary">Seguridad máxima</span>
              <span className="material-symbols-outlined text-secondary text-[22px]">health_and_safety</span>
            </div>
            <div className="text-4xl sm:text-5xl font-extrabold leading-none text-primary mb-1.5">
              1:5
            </div>
            <h4 className="font-bold text-sm sm:text-base text-primary leading-snug mb-1.5">
              Ratio entrenador / alumnos
            </h4>
            <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed">
              Atención minuciosa para que ningún infante quede fuera de la vista y guía del coach.
            </p>
          </div>
        </div>

        {/* Paso a paso metodológico */}
        <div className="bg-surface-container-low border border-slate-200/50 p-5 sm:p-8 lg:p-10 rounded-2xl sm:rounded-3xl">
          <h3 className="text-xl sm:text-2xl font-bold text-primary mb-1">Evolución metódica paso a paso</h3>
          <p className="text-xs sm:text-sm text-on-surface-variant mb-6">
            Los 4 peldaños esenciales que cada nadador recorre en Boga: inmersión, respiración, flotación, autonomía y estilo.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
            <div className="flex flex-col bg-surface-container-lowest border border-slate-100 p-4 sm:p-5 rounded-2xl shadow-sm h-full transition-all hover:shadow-md duration-300">
              <span className="text-2xl sm:text-3xl font-extrabold text-secondary leading-none mb-2 sm:mb-3">01</span>
              <h4 className="font-bold text-sm sm:text-[15px] text-primary mb-1.5 leading-snug">
                Adaptación y seguridad
              </h4>
              <p className="text-xs text-on-surface-variant leading-relaxed mt-auto">
                Superación del miedo al agua, inmersiones lúdicas y orientación espacial sin elementos restrictivos.
              </p>
            </div>

            <div className="flex flex-col bg-surface-container-lowest border border-slate-100 p-4 sm:p-5 rounded-2xl shadow-sm h-full transition-all duration-300 hover:shadow-md">
              <span className="text-2xl sm:text-3xl font-extrabold text-secondary leading-none mb-2 sm:mb-3">02</span>
              <h4 className="font-bold text-sm sm:text-[15px] text-primary mb-1.5 leading-snug">
                Alineación y fundamentos
              </h4>
              <p className="text-xs text-on-surface-variant leading-relaxed mt-auto">
                Dominio del equilibrio horizontal, patada sostenida y respiración lateral rítmica sin tensión en la nuca.
              </p>
            </div>

            <div className="flex flex-col bg-surface-container-lowest border border-slate-100 p-4 sm:p-5 rounded-2xl shadow-sm h-full transition-all duration-300 hover:shadow-md">
              <span className="text-2xl sm:text-3xl font-extrabold text-secondary leading-none mb-2 sm:mb-3">03</span>
              <h4 className="font-bold text-sm sm:text-[15px] text-primary mb-1.5 leading-snug">
                Desarrollo de estilos
              </h4>
              <p className="text-xs text-on-surface-variant leading-relaxed mt-auto">
                Coordinación de brazos y respiración en crol y dorso, seguida de introducción a pecho y mariposa.
              </p>
            </div>

            <div className="flex flex-col bg-surface-container-lowest border border-slate-100 p-4 sm:p-5 rounded-2xl shadow-sm h-full transition-all duration-300 hover:shadow-md">
              <span className="text-2xl sm:text-3xl font-extrabold text-secondary leading-none mb-2 sm:mb-3">04</span>
              <h4 className="font-bold text-sm sm:text-[15px] text-primary mb-1.5 leading-snug">
                Optimización y liderazgo
              </h4>
              <p className="text-xs text-on-surface-variant leading-relaxed mt-auto">
                Eficiencia energética, velocidad, técnicas de salvamento y vivencia de virtudes en el podio de la vida.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
