import React from 'react';
import { ScrollReveal } from './ScrollReveal';

export const LocationSection: React.FC = () => {
  const googleMapsUrl =
    'https://www.google.com/maps/search/?api=1&query=' +
    encodeURIComponent('Calle 10 de Arroyo Bonito de Manoguayabo #16, Santo Domingo Oeste, República Dominicana');
  const whatsappUrl =
    'https://wa.me/18498791012?text=' +
    encodeURIComponent('Hola, deseo consultar disponibilidad y horarios en Boga Swim Academy');

  return (
    <section className="w-full py-16 sm:py-20 lg:py-24 bg-surface-container-low/40" id="ubicacion">
      <div className="w-full px-4 sm:px-6 lg:px-12 max-w-7xl mx-auto">
        <ScrollReveal>
          <div className="max-w-2xl mb-8 sm:mb-12">
            <span className="text-xs font-bold text-secondary tracking-normal block mb-1">Sede e instalaciones</span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-primary tracking-tight mb-2">
              Ven a visitarnos
              <br />
              en Santo Domingo Oeste
            </h2>
            <p className="text-xs sm:text-sm lg:text-base text-on-surface-variant">
              Un espacio acondicionado para la enseñanza acuática en un entorno accesible y protegido para toda la familia.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-stretch">
          {/* Tarjeta de información oficial */}
          <ScrollReveal delay={100} className="lg:col-span-5 h-full">
            <div className="bg-primary text-surface-bright p-5 sm:p-8 rounded-2xl sm:rounded-3xl shadow-lg border border-primary-container flex flex-col justify-between h-full">
              <div className="flex flex-col gap-4 sm:gap-5">
                <div>
                  <span className="text-xs font-semibold text-sun-amber block mb-1">Dirección oficial</span>
                  <h3 className="text-lg sm:text-xl font-bold text-surface-bright leading-snug">
                    Calle 10 de Arroyo Bonito de Manoguayabo #16
                  </h3>
                  <p className="text-xs sm:text-sm text-surface-container-highest/80 mt-1">
                    Santo Domingo Oeste, República Dominicana
                  </p>
                </div>

                <div className="flex flex-col gap-2.5 sm:gap-3 pt-2">
                  <div className="flex items-center gap-2.5 text-xs sm:text-sm">
                    <span className="material-symbols-outlined text-secondary-container text-[18px] sm:text-[20px] shrink-0">calendar_today</span>
                    <span>Febrero a noviembre (43 semanas)</span>
                  </div>
                  <div className="flex items-start gap-2.5 text-xs sm:text-sm">
                    <span className="material-symbols-outlined text-secondary-container text-[18px] sm:text-[20px] shrink-0 mt-0.5">schedule</span>
                    <div className="flex flex-col">
                      <span className="font-semibold text-surface-bright">Horario de clases:</span>
                      <span>Miércoles: 4:30 pm – 7:00 pm</span>
                      <span>Sábados: 8:30 am – 2:00 pm</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2.5 text-xs sm:text-sm">
                    <span className="material-symbols-outlined text-aquatic-emerald text-[18px] sm:text-[20px] shrink-0">chat</span>
                    <span>
                      Atención directa por WhatsApp: <strong>849-879-1012</strong>
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex flex-col gap-2.5 pt-5 sm:pt-6">
                <a
                  className="inline-flex items-center justify-center gap-2 bg-surface-bright text-primary font-bold text-xs sm:text-sm px-5 py-3 rounded-full shadow hover:bg-surface-container-low transition-all text-center"
                  href={googleMapsUrl}
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  <span className="material-symbols-outlined text-[18px]">navigation</span>
                  <span>Cómo llegar con Google Maps</span>
                </a>

                <a
                  className="inline-flex items-center justify-center gap-2 bg-primary-container text-surface-bright font-semibold text-xs sm:text-sm px-5 py-3 rounded-full hover:bg-primary-container/80 transition-all border border-white/10 text-center"
                  href={whatsappUrl}
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  <span className="material-symbols-outlined text-[18px]">chat</span>
                  <span>Consultar disponibilidad y horarios</span>
                </a>
              </div>
            </div>
          </ScrollReveal>

          {/* Sección de mapa visual optimizada para scroll suave sin lagueo */}
          <ScrollReveal delay={200} className="lg:col-span-7 h-full transform-gpu">
            <div className="bg-surface-container-lowest border border-slate-100 rounded-2xl sm:rounded-3xl p-2.5 sm:p-3 shadow-sm flex flex-col justify-between overflow-hidden h-full">
              <a
                href={googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Abrir ubicación de Boga Swim Academy en Google Maps"
                className="w-full h-64 sm:h-80 lg:h-full min-h-[260px] sm:min-h-[320px] rounded-xl sm:rounded-2xl relative flex items-center justify-center shadow-inner overflow-hidden bg-slate-200 group cursor-pointer"
              >
                <img
                  src="/assets/branding/map-preview.jpg"
                  alt="Mapa de ubicación de Boga Swim Academy en Arroyo Bonito de Manoguayabo"
                  className="w-full h-full object-cover object-center absolute inset-0 transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                  decoding="async"
                  width={600}
                  height={400}
                />
                <div className="absolute inset-0 bg-primary/15 transition-colors group-hover:bg-primary/10"></div>

                {/* Pin flotante adaptativo con renderizado nativo sin filtros pesados */}
                <div className="relative bg-surface-container-lowest border border-slate-200/90 p-3.5 sm:p-4 rounded-xl sm:rounded-2xl shadow-xl flex items-center gap-3 sm:gap-3.5 max-w-xs mx-4 transition-transform group-hover:scale-[1.02]">
                  <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-sun-amber text-tertiary flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined text-[18px] sm:text-[20px]">location_on</span>
                  </div>
                  <div className="flex flex-col">
                    <span className="font-bold text-xs sm:text-sm text-primary">Boga Swim Academy</span>
                    <span className="text-[11px] sm:text-xs text-on-surface-variant">Arroyo Bonito de Manoguayabo</span>
                    <span className="text-[10px] sm:text-[11px] text-aquatic-emerald font-semibold mt-0.5">
                      ● Abierto para visitas previa cita
                    </span>
                  </div>
                </div>
              </a>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
};
