import React, { useState } from 'react';
import { ScrollReveal } from './ScrollReveal';

type ProgramId = 'mekaddesh' | 'hidekel' | 'maranatha' | 'ebenezer';

interface ProgramDetail {
  id: ProgramId;
  name: string;
  badge: string;
  age: string;
  symbol: string;
  symbolEmoji?: string;
  title: string;
  description: string;
  skills: string[];
  image: string;
  imageAlt: string;
  tagLeft: string;
  tagRight: string;
  whatsappMessage: string;
}

const programs: ProgramDetail[] = [
  {
    id: 'mekaddesh',
    name: 'Mekaddesh',
    badge: 'Bebés y maternal',
    age: '1 a 3 años',
    symbol: 'Foca',
    title: 'Programa Mekaddesh',
    description:
      'En este primer grupo guiamos al bebé a interactuar de forma positiva con el agua. El acompañamiento constante permite superar el miedo natural, estimulando su bienestar físico y emocional a través del juego y el afecto.',
    skills: [
      'Desensibilización y desplazamiento suave',
      'Control de respiración e inicio de inmersión',
      'Flotación ventral y dorsal guiada',
      'Posturas corporales y seguridad acuática',
    ],
    image: '/assets/gallery/baby-coach-shoulder.jpg',
    imageAlt: 'Bebé con coach en Boga Swim Academy',
    tagLeft: 'Estimulación temprana',
    tagRight: '100% personalizada',
    whatsappMessage: 'Hola, deseo consultar cupo en el programa Mekaddesh (1 a 3 años)',
  },
  {
    id: 'hidekel',
    name: 'Hidékel',
    badge: 'Infantil / iniciación',
    age: '4 a 7 años',
    symbol: '🐬 Delfín',
    title: 'Programa Hidékel',
    description:
      'Orientado a niños en pleno desarrollo motriz. Aprenden independencia en el agua, patada eficiente, respiración rítmica lateral y los primeros pasos del estilo crol y dorso con enfoque en autoconfianza y obediencia a las instrucciones del coach.',
    skills: [
      'Propulsión independiente con tabla y fideos',
      'Respiración bilateral rítmica sin apoyo',
      'Autonomía y recuperación al borde',
      'Desarrollo de camaradería y respeto a normas',
    ],
    image: '/assets/gallery/toddler-boy-noodle.jpg',
    imageAlt: 'Iniciación y fundamentos infantiles Hidékel',
    tagLeft: 'Programa Hidékel (4-7 años)',
    tagRight: 'Delfín',
    whatsappMessage: 'Hola, deseo consultar cupo en el programa Hidékel (4 a 7 años)',
  },
  {
    id: 'maranatha',
    name: 'Maranatha',
    badge: 'Juvenil y técnica',
    age: '8 a 13 años',
    symbol: '🦈 Tiburón',
    title: 'Programa Maranatha',
    description:
      'Perfeccionamiento técnico en los cuatro estilos: crol, dorso, pecho y mariposa. Fortalecimiento de la capacidad aeróbica, virajes, salidas y formación del temple deportivo mediante metas claras y disciplina constante.',
    skills: [
      'Eficiencia mecánica en los 4 estilos',
      'Resistencia física y cadencia de brazada',
      'Salidas de banco y virajes de campana',
      'Espíritu de equipo y liderazgo de servicio',
    ],
    image: '/assets/gallery/swimmer-girl-goggles.jpg',
    imageAlt: 'Juvenil y técnica de cuatro estilos Maranatha',
    tagLeft: 'Programa Maranatha (8-13 años)',
    tagRight: 'Tiburón',
    whatsappMessage: 'Hola, deseo consultar cupo en el programa Maranatha (8 a 13 años)',
  },
  {
    id: 'ebenezer',
    name: 'Ebenezer',
    badge: 'Avanzado / adultos',
    age: '14+ años y adultos',
    symbol: '🐟 Pez vela',
    title: 'Programa Ebenezer',
    description:
      'Para jóvenes y adultos que buscan acondicionamiento físico de alto impacto, corrección técnica minuciosa o preparación para pruebas competitivas y salvamento. Un entorno estimulante donde cada brazada honra la constancia.',
    skills: [
      'Optimización hidrodinámica y análisis de ciclo',
      'Entrenamiento por zonas de frecuencia cardíaca',
      'Rescate acuático y primeros auxilios básicos',
      'Mentalidad de resiliencia y superación personal',
    ],
    image: '/assets/gallery/teen-swimmer-boga.jpg',
    imageAlt: 'Avanzado y acondicionamiento Ebenezer',
    tagLeft: 'Programa Ebenezer (14+ y adultos)',
    tagRight: 'Pez vela',
    whatsappMessage: 'Hola, deseo consultar cupo en el programa Ebenezer (14+ años y adultos)',
  },
];

export const ProgramsExperience: React.FC = () => {
  const [activeProgram, setActiveProgram] = useState<ProgramId>('mekaddesh');
  const current = programs.find((p) => p.id === activeProgram) || programs[0];

  return (
    <section className="w-full py-16 sm:py-20 lg:py-24 bg-surface-container-low/40" id="programas">
      <div className="w-full px-4 sm:px-6 lg:px-12 max-w-7xl mx-auto">
        <ScrollReveal>
          <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-10">
            <span className="text-xs font-bold text-secondary tracking-normal block mb-1">Trayectoria formativa</span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-primary tracking-tight mb-2">
              <span>Programas diseñados para</span>
              <br />
              <span>cada etapa de crecimiento</span>
            </h2>
            <p className="text-xs sm:text-sm lg:text-base text-on-surface-variant">
              Una ruta progresiva que acompaña al estudiante desde sus primeros juegos en el agua hasta el dominio técnico integral de los cuatro estilos olímpicos.
            </p>
          </div>
        </ScrollReveal>

        {/* Controles segmentados tipo pestaña optimizados para deslizamiento táctil en móviles */}
        <ScrollReveal delay={100}>
          <div className="flex items-center justify-start sm:justify-center mb-8 sm:mb-10 overflow-x-auto pb-2 -mx-4 px-4 sm:mx-0">
            <div className="inline-flex p-1.5 bg-surface-container-high rounded-full shadow-inner gap-1 shrink-0">
              <button
                onClick={() => setActiveProgram('mekaddesh')}
                className={`px-3.5 sm:px-4 py-2 rounded-full font-semibold text-xs sm:text-sm transition-all duration-200 shrink-0 whitespace-nowrap ${
                  activeProgram === 'mekaddesh'
                    ? 'bg-surface-container-lowest text-primary shadow-sm'
                    : 'text-on-surface-variant hover:text-primary'
                }`}
              >
                <span className="inline-flex items-center gap-1.5">
                  <svg className="w-4 h-4 shrink-0 inline-block text-secondary" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M19.5 12c-1.3 0-2.3.8-2.7 1.9C15.4 13.3 14 13 12 13s-3.4.3-4.8.9C6.8 12.8 5.8 12 4.5 12 3.1 12 2 13.1 2 14.5c0 1.2.8 2.2 2 2.4.2 2.2 2 4.1 4.5 4.8.6.2 1.3.3 2 .3h3c.7 0 1.4-.1 2-.3 2.5-.7 4.3-2.6 4.5-4.8 1.2-.2 2-1.2 2-2.4 0-1.4-1.1-2.5-2.5-2.5zM12 4a4.5 4.5 0 0 0-4.5 4.5c0 1.1.4 2.1 1 2.9C9.7 11.1 10.8 11 12 11s2.3.1 3.5.4c.6-.8 1-1.8 1-2.9A4.5 4.5 0 0 0 12 4zm-1.5 4a.75.75 0 1 1 0-1.5.75.75 0 0 1 0 1.5zm3 0a.75.75 0 1 1 0-1.5.75.75 0 0 1 0 1.5z"></path>
                  </svg>
                  <span>Mekaddesh</span>
                </span>{' '}
                <span className="text-xs text-secondary font-normal ml-1">(1 - 3 años)</span>
              </button>

              <button
                onClick={() => setActiveProgram('hidekel')}
                className={`px-3.5 sm:px-4 py-2 rounded-full font-semibold text-xs sm:text-sm transition-all duration-200 shrink-0 whitespace-nowrap ${
                  activeProgram === 'hidekel'
                    ? 'bg-surface-container-lowest text-primary shadow-sm'
                    : 'text-on-surface-variant hover:text-primary'
                }`}
              >
                🐬 Hidékel <span className="text-xs text-on-surface-variant font-normal ml-1">(4 - 7 años)</span>
              </button>

              <button
                onClick={() => setActiveProgram('maranatha')}
                className={`px-3.5 sm:px-4 py-2 rounded-full font-semibold text-xs sm:text-sm transition-all duration-200 shrink-0 whitespace-nowrap ${
                  activeProgram === 'maranatha'
                    ? 'bg-surface-container-lowest text-primary shadow-sm'
                    : 'text-on-surface-variant hover:text-primary'
                }`}
              >
                🦈 Maranatha <span className="text-xs text-on-surface-variant font-normal ml-1">(8 - 13 años)</span>
              </button>

              <button
                onClick={() => setActiveProgram('ebenezer')}
                className={`px-3.5 sm:px-4 py-2 rounded-full font-semibold text-xs sm:text-sm transition-all duration-200 shrink-0 whitespace-nowrap ${
                  activeProgram === 'ebenezer'
                    ? 'bg-surface-container-lowest text-primary shadow-sm'
                    : 'text-on-surface-variant hover:text-primary'
                }`}
              >
                🐟 Ebenezer <span className="text-xs text-on-surface-variant font-normal ml-1">(14+ y adultos)</span>
              </button>
            </div>
          </div>
        </ScrollReveal>

        {/* Panel de contenido activo */}
        <ScrollReveal delay={200}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-center bg-surface-container-lowest p-5 sm:p-8 lg:p-10 rounded-2xl sm:rounded-3xl border border-slate-100 shadow-sm transition-all duration-300">
            <div className="lg:col-span-7 flex flex-col gap-3 sm:gap-4 order-2 lg:order-1">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="bg-secondary-fixed text-on-secondary-fixed text-xs font-semibold px-3 py-1 rounded-full">
                  {current.badge}
                </span>
                <span className="bg-surface-container text-primary text-xs font-semibold px-3 py-1 rounded-full">
                  {current.age}
                </span>
                <span className="text-xs text-on-surface-variant flex items-center gap-1.5 font-medium">
                  {current.id === 'mekaddesh' ? (
                    <>
                      <svg className="w-4 h-4 shrink-0 inline-block text-secondary" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M19.5 12c-1.3 0-2.3.8-2.7 1.9C15.4 13.3 14 13 12 13s-3.4.3-4.8.9C6.8 12.8 5.8 12 4.5 12 3.1 12 2 13.1 2 14.5c0 1.2.8 2.2 2 2.4.2 2.2 2 4.1 4.5 4.8.6.2 1.3.3 2 .3h3c.7 0 1.4-.1 2-.3 2.5-.7 4.3-2.6 4.5-4.8 1.2-.2 2-1.2 2-2.4 0-1.4-1.1-2.5-2.5-2.5zM12 4a4.5 4.5 0 0 0-4.5 4.5c0 1.1.4 2.1 1 2.9C9.7 11.1 10.8 11 12 11s2.3.1 3.5.4c.6-.8 1-1.8 1-2.9A4.5 4.5 0 0 0 12 4zm-1.5 4a.75.75 0 1 1 0-1.5.75.75 0 0 1 0 1.5zm3 0a.75.75 0 1 1 0-1.5.75.75 0 0 1 0 1.5z"></path>
                      </svg>
                      <span>Símbolo: Foca</span>
                    </>
                  ) : (
                    <span>Símbolo: {current.symbol}</span>
                  )}
                </span>
              </div>

              <h3 className="text-xl sm:text-2xl lg:text-3xl font-bold text-primary">{current.title}</h3>
              <p className="text-xs sm:text-sm lg:text-base text-on-surface-variant leading-relaxed">
                {current.description}
              </p>

              <div className="bg-surface-container-low border border-slate-200/50 p-4 sm:p-5 rounded-xl sm:rounded-2xl flex flex-col gap-2 my-1">
                <h4 className="text-xs font-bold text-primary">Objetivos formativos y destrezas:</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs sm:text-sm text-on-surface-variant">
                  {current.skills.map((skill, idx) => (
                    <div key={idx} className="flex items-center gap-2">
                      <span className="material-symbols-outlined text-[17px] text-secondary shrink-0">check_circle</span>
                      <span>{skill}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
                <a
                  className="inline-flex items-center justify-center gap-2 bg-sun-amber hover:bg-tertiary-fixed-dim text-tertiary font-bold text-sm px-5 py-3 rounded-full shadow-sm hover:shadow transition-all text-center"
                  href={`https://wa.me/18498791012?text=${encodeURIComponent(current.whatsappMessage)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span>Consultar cupo en {current.title}</span>
                  <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
                </a>
                <span className="text-xs text-on-surface-variant text-center sm:text-left">Piscina y ambiente seguro</span>
              </div>
            </div>

            <div className="lg:col-span-5 relative order-1 lg:order-2">
              <div className="relative w-full aspect-[4/3] sm:aspect-square rounded-2xl overflow-hidden shadow-md border border-slate-100 group">
                <img
                  alt={current.imageAlt}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                  src={current.image}
                  width={600}
                  height={600}
                  loading="lazy"
                  decoding="async"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-transparent to-transparent"></div>
                <div className="absolute bottom-3 sm:bottom-4 left-3 sm:left-4 right-3 sm:right-4 flex flex-wrap items-center justify-between gap-2">
                  <span className="bg-surface-container-lowest/90 backdrop-blur-md px-3 py-1.5 rounded-full text-xs font-bold text-primary shadow-sm">
                    {current.tagLeft}
                  </span>
                  <span className="bg-sun-amber text-tertiary px-2.5 py-1 rounded-full text-xs font-bold shadow-sm">
                    {current.tagRight}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};
