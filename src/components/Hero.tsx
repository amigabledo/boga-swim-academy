import React from 'react';

export const Hero: React.FC = () => {
  const whatsappUrl =
    'https://wa.me/18498791012?text=' +
    encodeURIComponent('Hola, quiero información sobre las clases de natación en Boga Swim Academy.');

  return (
    <section
      className="relative w-full overflow-hidden bg-gradient-to-b from-surface-ice/70 via-surface to-background pt-24 sm:pt-28 pb-12 sm:pb-16 lg:py-24"
      id="inicio"
    >
      <div className="w-full px-4 sm:px-6 lg:px-12 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Columna izquierda de texto y llamados a la acción */}
          <div className="lg:col-span-7 flex flex-col gap-5 sm:gap-6 z-10">
            <div className="inline-flex items-center gap-2 bg-surface-container-high/90 border border-surface-variant/40 px-3 py-1.5 rounded-full self-start shadow-sm">
              <span className="w-2.5 h-2.5 rounded-full bg-aquatic-emerald animate-pulse"></span>
              <span className="text-xs font-semibold text-primary tracking-normal">
                Inscripciones abiertas • Santo Domingo Oeste
              </span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-primary tracking-tight leading-[1.15] sm:leading-[1.12]">
              Natación que <span className="text-secondary">desarrolla habilidades</span>, forma carácter y{' '}
              <span className="relative inline-block text-primary">
                despierta propósito
                <span className="absolute -bottom-1 left-0 w-full h-2 bg-sun-amber/35 -rotate-1 rounded-full"></span>
              </span>
              .
            </h1>

            <p className="text-base sm:text-lg text-on-surface-variant leading-relaxed max-w-xl font-normal">
              En Boga Swim Academy acompañamos a cada nadador a descubrir su potencial en el agua. Unimos la enseñanza técnica de alto nivel con principios bíblicos y valores de vida, en un entorno seguro y familiar en Santo Domingo Oeste.
            </p>

            {/* Botones de acción directa con comportamiento adaptativo móvil */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1 w-full sm:w-auto">
              <a
                href="/inscripcion"
                className="inline-flex items-center justify-center gap-2 bg-sun-amber hover:bg-tertiary-fixed-dim text-tertiary font-bold text-sm px-6 py-3.5 rounded-full shadow-[0_4px_14px_rgba(245,158,11,0.25)] hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 text-center"
              >
                <span className="material-symbols-outlined text-[20px]">how_to_reg</span>
                <span>Quiero inscribirme</span>
              </a>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-surface-container-lowest hover:bg-surface-container-low text-primary font-semibold text-sm px-5 py-3.5 rounded-full border border-slate-200/80 shadow-sm transition-all duration-200 text-center"
              >
                <span className="material-symbols-outlined text-[20px] text-aquatic-emerald">chat</span>
                <span>Quiero información</span>
              </a>

              <a
                href="tel:+18498791012"
                className="inline-flex items-center justify-center gap-2 bg-surface-container-lowest hover:bg-surface-container-low text-primary font-semibold text-sm px-4 py-3.5 rounded-full border border-slate-200/80 shadow-sm transition-all duration-200 text-center"
                aria-label="Llamar al teléfono 849-879-1012"
              >
                <span className="material-symbols-outlined text-[20px] text-secondary">call</span>
                <span className="hidden xl:inline">849-879-1012</span>
              </a>
            </div>

            {/* Insignias de confianza */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 sm:gap-3 pt-2">
              <div className="flex items-center gap-3 bg-surface-container-lowest/90 border border-slate-100 p-3 rounded-2xl shadow-sm">
                <div className="w-9 h-9 rounded-xl bg-surface-container-highest/80 flex items-center justify-center shrink-0 text-secondary">
                  <span className="material-symbols-outlined text-[20px]">verified_user</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-xs font-bold text-primary">Entorno protegido</span>
                  <span className="text-[11px] text-on-surface-variant">100% supervisado</span>
                </div>
              </div>

              <div className="flex items-center gap-3 bg-surface-container-lowest/90 border border-slate-100 p-3 rounded-2xl shadow-sm">
                <div className="w-9 h-9 rounded-xl bg-surface-container-highest/80 flex items-center justify-center shrink-0 text-secondary">
                  <span className="material-symbols-outlined text-[20px]">groups</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-xs font-bold text-primary">Atención dedicada</span>
                  <span className="text-[11px] text-on-surface-variant">4-6 alumnos por coach</span>
                </div>
              </div>

              <div className="flex items-center gap-3 bg-surface-container-lowest/90 border border-slate-100 p-3 rounded-2xl shadow-sm">
                <div className="w-9 h-9 rounded-xl bg-surface-container-highest/80 flex items-center justify-center shrink-0 text-secondary">
                  <span className="material-symbols-outlined text-[20px]">workspace_premium</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-xs font-bold text-primary">Formación integral</span>
                  <span className="text-[11px] text-on-surface-variant">Técnica y valores de fe</span>
                </div>
              </div>
            </div>
          </div>

          {/* Columna derecha con fotografía principal optimizada para móviles */}
          <div className="lg:col-span-5 relative mt-4 lg:mt-0">
            <div className="relative w-full aspect-[4/5] rounded-2xl sm:rounded-3xl overflow-hidden shadow-xl border border-slate-200/60 bg-surface-container group">
              <img
                alt="Alumnos de Boga Swim Academy en práctica acuática"
                className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.02]"
                src="/assets/gallery/hero-kids-kicking.jpg"
                loading="eager"
                fetchPriority="high"
                decoding="async"
                width={800}
                height={1000}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/85 via-transparent to-transparent pointer-events-none"></div>

              <div className="absolute bottom-3 sm:bottom-4 left-3 sm:left-4 right-3 sm:right-4 z-20 flex flex-col gap-2">
                <div className="flex items-center justify-between gap-2 bg-surface-container-lowest/95 backdrop-blur-md border border-white/70 py-2 px-3 rounded-2xl shadow-md">
                  <div className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-sun-amber text-[18px]">pool</span>
                    <span className="text-xs font-bold text-primary">Iniciación técnica y valores de vida</span>
                  </div>
                  <div className="flex items-center gap-1 bg-amber-50 px-2 py-0.5 rounded-full border border-amber-200/50 shrink-0">
                    <span className="material-symbols-outlined text-sun-amber text-[13px]" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                    <span className="text-xs font-bold text-tertiary">5.0</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
