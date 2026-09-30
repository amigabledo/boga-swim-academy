import React from 'react';
import { ScrollReveal } from './ScrollReveal';

export const EditorialGallery: React.FC = () => {
  return (
    <section className="w-full py-16 sm:py-20 lg:py-24 bg-surface" id="galeria">
      <div className="w-full px-4 sm:px-6 lg:px-12 max-w-7xl mx-auto">
        <ScrollReveal>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 sm:mb-12 gap-3 sm:gap-4">
            <div>
              <span className="text-xs font-bold text-secondary tracking-normal block mb-1">Registro fotográfico real</span>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-primary tracking-tight">
                La experiencia viva de Boga en imágenes
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-on-surface-variant max-w-md">
              Momentos auténticos capturados en nuestras clases: superación, compañerismo y dedicación en el agua.
            </p>
          </div>
        </ScrollReveal>

        {/* Mosaico bento de imágenes auténticas adaptativo para móviles con animación escalonada al scroll */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
          {/* Fila 1: Retratos y momentos de aprendizaje individual */}
          <ScrollReveal delay={50}>
            <div className="relative aspect-square sm:aspect-[3/4] rounded-xl sm:rounded-2xl overflow-hidden shadow-sm border border-slate-100 group transition-all duration-300 hover:shadow-md">
              <img
                alt="Niña feliz con patitos de goma en Boga"
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                src="/assets/gallery/girl-rubber-duckies.jpg"
                width={500}
                height={667}
                loading="lazy"
                decoding="async"
              />
              <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity"></div>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={100}>
            <div className="relative aspect-square sm:aspect-[3/4] rounded-xl sm:rounded-2xl overflow-hidden shadow-sm border border-slate-100 group transition-all duration-300 hover:shadow-md">
              <img
                alt="Alumna con gorro rosa sonriendo en el agua"
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                src="/assets/gallery/girl-pink-cap-edge.jpg"
                width={500}
                height={667}
                loading="lazy"
                decoding="async"
              />
              <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity"></div>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={150}>
            <div className="relative aspect-square sm:aspect-[3/4] rounded-xl sm:rounded-2xl overflow-hidden shadow-sm border border-slate-100 group transition-all duration-300 hover:shadow-md">
              <img
                alt="Flotación serena en el agua en Boga"
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                src="/assets/gallery/girl-floating-serene.jpg"
                width={500}
                height={667}
                loading="lazy"
                decoding="async"
              />
              <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity"></div>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={200}>
            <div className="relative aspect-square sm:aspect-[3/4] rounded-xl sm:rounded-2xl overflow-hidden shadow-sm border border-slate-100 group transition-all duration-300 hover:shadow-md">
              <img
                alt="Nadador descansando en el borde de la piscina"
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                src="/assets/gallery/swimmer-rest-edge.jpg"
                width={500}
                height={667}
                loading="lazy"
                decoding="async"
              />
              <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity"></div>
            </div>
          </ScrollReveal>

          {/* Fila 2: Panorámicas con acompañamiento y valores de fe (Imagen #13 sustituida con foto real de Google Drive) */}
          <ScrollReveal delay={250} className="col-span-2">
            <div className="relative aspect-[16/9] rounded-xl sm:rounded-2xl overflow-hidden shadow-sm border border-slate-100 group transition-all duration-300 hover:shadow-md">
              <img
                alt="Acompañamiento y práctica guiada en la piscina"
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                src="/assets/gallery/gallery-panorama-left.jpg"
                width={800}
                height={450}
                loading="lazy"
                decoding="async"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/70 via-transparent to-transparent"></div>
              <span className="absolute bottom-2.5 sm:bottom-3 left-3 sm:left-4 text-xs font-semibold text-surface-bright">
                Acompañamiento cercano y técnica guiada
              </span>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={300} className="col-span-2">
            <div className="relative aspect-[16/9] rounded-xl sm:rounded-2xl overflow-hidden shadow-sm border border-slate-100 group transition-all duration-300 hover:shadow-md">
              <img
                alt="Alumnos orando juntos en el borde de la piscina"
                className="w-full h-full object-cover object-center transition-transform duration-300 group-hover:scale-105"
                src="/assets/gallery/kids-row-prayer.jpg"
                width={800}
                height={450}
                loading="lazy"
                decoding="async"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/70 via-transparent to-transparent"></div>
              <span className="absolute bottom-2.5 sm:bottom-3 left-3 sm:left-4 text-xs font-semibold text-surface-bright">
                Fe y valores antes de entrar a la piscina
              </span>
            </div>
          </ScrollReveal>

          {/* Fila 3: Nuevas fotografías reales de Boga — Destrezas y alegría acuática */}
          <ScrollReveal delay={350}>
            <div className="relative aspect-square sm:aspect-[3/4] rounded-xl sm:rounded-2xl overflow-hidden shadow-sm border border-slate-100 group transition-all duration-300 hover:shadow-md">
              <img
                alt="Práctica de respiración y confianza acuática"
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                src="/assets/gallery/gallery-extra-1.jpg"
                width={500}
                height={667}
                loading="lazy"
                decoding="async"
              />
              <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity"></div>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={400}>
            <div className="relative aspect-square sm:aspect-[3/4] rounded-xl sm:rounded-2xl overflow-hidden shadow-sm border border-slate-100 group transition-all duration-300 hover:shadow-md">
              <img
                alt="Progreso y concentración en los estilos de natación"
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                src="/assets/gallery/gallery-extra-3.jpg"
                width={500}
                height={667}
                loading="lazy"
                decoding="async"
              />
              <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity"></div>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={450}>
            <div className="relative aspect-square sm:aspect-[3/4] rounded-xl sm:rounded-2xl overflow-hidden shadow-sm border border-slate-100 group transition-all duration-300 hover:shadow-md">
              <img
                alt="Desarrollo de habilidades y autonomía en la piscina"
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                src="/assets/gallery/gallery-extra-4.jpg"
                width={500}
                height={667}
                loading="lazy"
                decoding="async"
              />
              <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity"></div>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={500}>
            <div className="relative aspect-square sm:aspect-[3/4] rounded-xl sm:rounded-2xl overflow-hidden shadow-sm border border-slate-100 group transition-all duration-300 hover:shadow-md">
              <img
                alt="Sonrisas y compañerismo en las sesiones de Boga"
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                src="/assets/gallery/gallery-extra-5.jpg"
                width={500}
                height={667}
                loading="lazy"
                decoding="async"
              />
              <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity"></div>
            </div>
          </ScrollReveal>

          {/* Fila 4: Panorámicas de equipo y avance técnico */}
          <ScrollReveal delay={550} className="col-span-2">
            <div className="relative aspect-[16/9] rounded-xl sm:rounded-2xl overflow-hidden shadow-sm border border-slate-100 group transition-all duration-300 hover:shadow-md">
              <img
                alt="Alumno de Boga disfrutando de la flotación de espaldas con flotador tubular"
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                src="/assets/gallery/child-floating-backstroke.jpg"
                width={800}
                height={450}
                loading="lazy"
                decoding="async"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/70 via-transparent to-transparent"></div>
              <span className="absolute bottom-2.5 sm:bottom-3 left-3 sm:left-4 text-xs font-semibold text-surface-bright">
                Confianza y alegría en la flotación de espaldas
              </span>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={600} className="col-span-2">
            <div className="relative aspect-[16/9] rounded-xl sm:rounded-2xl overflow-hidden shadow-sm border border-slate-100 group transition-all duration-300 hover:shadow-md">
              <img
                alt="Dedicación y avance técnico en el agua"
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                src="/assets/gallery/gallery-extra-6.jpg"
                width={800}
                height={450}
                loading="lazy"
                decoding="async"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/70 via-transparent to-transparent"></div>
              <span className="absolute bottom-2.5 sm:bottom-3 left-3 sm:left-4 text-xs font-semibold text-surface-bright">
                Perseverancia y destreza en cada estilo
              </span>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
};
