import React from 'react';

export const TestimonialsPlaceholder: React.FC = () => {
  return (
    <section className="w-full py-16 sm:py-20 lg:py-24 bg-surface">
      <div className="w-full px-4 sm:px-6 lg:px-12 max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-12">
          <span className="text-xs font-bold text-secondary tracking-normal block mb-1">Comunidad y familias</span>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-primary tracking-tight mb-2">
            Creciendo juntos en el agua y en valores
          </h2>
          <p className="text-xs sm:text-sm lg:text-base text-on-surface-variant">
            Historias reales de padres que confían el desarrollo, la seguridad acuática y la formación en valores de sus hijos a nuestra academia.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
          {/* Testimonio 1 */}
          <div className="bg-surface-container-low border border-slate-200/50 p-5 sm:p-6 rounded-2xl sm:rounded-3xl shadow-sm flex flex-col justify-between">
            <div className="flex flex-col gap-3">
              <div className="flex text-sun-amber">
                <span className="material-symbols-outlined text-[18px]" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                <span className="material-symbols-outlined text-[18px]" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                <span className="material-symbols-outlined text-[18px]" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                <span className="material-symbols-outlined text-[18px]" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                <span className="material-symbols-outlined text-[18px]" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
              </div>
              <p className="text-xs sm:text-sm lg:text-base text-on-surface-variant italic leading-relaxed">
                «Nuestra prioridad es que cada padre y madre sienta la certeza de que su hijo está en las mejores manos; aprendiendo a nadar con paciencia pedagógica y principios que edifican su vida.»
              </p>
            </div>
            <div className="flex items-center gap-3 pt-5 border-t border-slate-200/40 mt-4">
              <div className="w-10 h-10 rounded-full bg-secondary-fixed text-secondary flex items-center justify-center font-bold text-sm shrink-0">
                EB
              </div>
              <div className="flex flex-col">
                <span className="text-sm font-bold text-primary">Espacio de familia Boga</span>
                <span className="text-xs text-on-surface-variant">Padres de alumnos etapa Hidékel</span>
              </div>
            </div>
          </div>

          {/* Testimonio 2 */}
          <div className="bg-surface-container-low border border-slate-200/50 p-5 sm:p-6 rounded-2xl sm:rounded-3xl shadow-sm flex flex-col justify-between">
            <div className="flex flex-col gap-3">
              <div className="flex text-sun-amber">
                <span className="material-symbols-outlined text-[18px]" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                <span className="material-symbols-outlined text-[18px]" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                <span className="material-symbols-outlined text-[18px]" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                <span className="material-symbols-outlined text-[18px]" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                <span className="material-symbols-outlined text-[18px]" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
              </div>
              <p className="text-xs sm:text-sm lg:text-base text-on-surface-variant italic leading-relaxed">
                «Mi hija le tenía pánico a meter la cara al agua. En apenas tres semanas no solo aprendió a sumergirse sonriendo, sino que cada clase comienza orando con su instructora. No cambio esto por nada.»
              </p>
            </div>
            <div className="flex items-center gap-3 pt-5 border-t border-slate-200/40 mt-4">
              <div className="w-10 h-10 rounded-full bg-secondary-fixed text-secondary flex items-center justify-center font-bold text-sm shrink-0">
                RM
              </div>
              <div className="flex flex-col">
                <span className="text-sm font-bold text-primary">Rosaura Martínez</span>
                <span className="text-xs text-on-surface-variant">Mamá de Sofía (5 años)</span>
              </div>
            </div>
          </div>

          {/* Testimonio 3 */}
          <div className="bg-surface-container-low border border-slate-200/50 p-5 sm:p-6 rounded-2xl sm:rounded-3xl shadow-sm flex flex-col justify-between">
            <div className="flex flex-col gap-3">
              <div className="flex text-sun-amber">
                <span className="material-symbols-outlined text-[18px]" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                <span className="material-symbols-outlined text-[18px]" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                <span className="material-symbols-outlined text-[18px]" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                <span className="material-symbols-outlined text-[18px]" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                <span className="material-symbols-outlined text-[18px]" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
              </div>
              <p className="text-xs sm:text-sm lg:text-base text-on-surface-variant italic leading-relaxed">
                «La disciplina y el respeto que inculcan se nota en casa y en la escuela. Los reconocimientos Fares y Josué motivan a los muchachos a dar lo mejor de sí sin envidia ni arrogancia.»
              </p>
            </div>
            <div className="flex items-center gap-3 pt-5 border-t border-slate-200/40 mt-4">
              <div className="w-10 h-10 rounded-full bg-secondary-fixed text-secondary flex items-center justify-center font-bold text-sm shrink-0">
                CL
              </div>
              <div className="flex flex-col">
                <span className="text-sm font-bold text-primary">Carlos Ledesma</span>
                <span className="text-xs text-on-surface-variant">Papá de Mateo (10 años)</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
