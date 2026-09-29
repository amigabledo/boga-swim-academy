import React, { useState, useMemo } from 'react';
import { ScrollReveal } from './ScrollReveal';

interface PrincipleItem {
  id: number;
  monthNumber: number; // 1 to 10
  calendarMonthIndex: number; // 0 = Jan, 1 = Feb, ... 10 = Nov, 11 = Dec
  month: string;
  name: string;
  subtitle: string;
  desc: string;
  practice: string;
}

const PRINCIPLES_DATA: PrincipleItem[] = [
  {
    id: 0,
    monthNumber: 1,
    calendarMonthIndex: 1, // Febrero
    month: 'Febrero',
    name: 'Fe',
    subtitle: 'Concepto: Confianza absoluta en Dios',
    desc: 'Creer firmemente en los propósitos divinos aún cuando el camino sea desafiante, superando el temor inicial a la profundidad del agua.',
    practice: 'Dar el primer paso hacia el agua con serenidad y valentía, confiando en la guía del instructor.',
  },
  {
    id: 1,
    monthNumber: 2,
    calendarMonthIndex: 2, // Marzo
    month: 'Marzo',
    name: 'Identidad',
    subtitle: 'Concepto: Hijos amados con propósito',
    desc: 'Saber quiénes somos en Dios nos da seguridad y firmeza frente a cualquier comparación o momento de duda técnica.',
    practice: 'Nadar con autenticidad y alegría, reconociendo los talentos y capacidades únicas que Dios nos ha dado.',
  },
  {
    id: 2,
    monthNumber: 3,
    calendarMonthIndex: 3, // Abril
    month: 'Abril',
    name: 'Amor',
    subtitle: 'Concepto: Entrega desinteresada y cuidado mutuo',
    desc: 'Amar a nuestro prójimo se refleja en la paciencia, amabilidad, empatía y compañerismo en cada entrenamiento.',
    practice: 'Animar a los compañeros de carril, esperar el turno con paciencia y celebrar los progresos de los demás.',
  },
  {
    id: 3,
    monthNumber: 4,
    calendarMonthIndex: 4, // Mayo
    month: 'Mayo',
    name: 'Paz',
    subtitle: 'Concepto: Serenidad y quietud interior',
    desc: 'La paz de Dios sobrepasa todo entendimiento y nos mantiene firmes y serenos frente a situaciones de cansancio o fatiga.',
    practice: 'Respiración rítmica calmada y dominio del estrés en series intensas o ejercicios de inmersión prolongada.',
  },
  {
    id: 4,
    monthNumber: 5,
    calendarMonthIndex: 5, // Junio
    month: 'Junio',
    name: 'Obediencia',
    subtitle: 'Concepto: Respeto voluntario a la autoridad',
    desc: 'Acatar las instrucciones oportunas nos protege, garantiza la seguridad acuática colectiva y nos ayuda a alcanzar la meta.',
    practice: 'Atención total a las indicaciones técnicas y de seguridad del entrenador sin adelantarse ni tomar atajos.',
  },
  {
    id: 5,
    monthNumber: 6,
    calendarMonthIndex: 6, // Julio
    month: 'Julio',
    name: 'Gratitud',
    subtitle: 'Concepto: Reconocimiento continuo de las bendiciones',
    desc: 'Un corazón agradecido transforma cada entrenamiento y desafío en una oportunidad para madurar y crecer con humildad.',
    practice: 'Agradecer a Dios y a los padres al finalizar cada sesión en la piscina, valorando el esfuerzo familiar.',
  },
  {
    id: 6,
    monthNumber: 7,
    calendarMonthIndex: 7, // Agosto
    month: 'Agosto',
    name: 'Excelencia y esfuerzo',
    subtitle: 'Concepto: Dar lo mejor para la gloria de Dios',
    desc: 'Hacer todo con esmero y disciplina, sin conformismo, buscando dar el 100% de la capacidad que Dios nos entregó.',
    practice: 'Completar cada serie y brazada con técnica prolija hasta tocar firmemente la pared de llegada.',
  },
  {
    id: 7,
    monthNumber: 8,
    calendarMonthIndex: 8, // Septiembre
    month: 'Septiembre',
    name: 'Temor de Dios',
    subtitle: 'Concepto: Reverencia, responsabilidad e integridad',
    desc: 'Comprensión de los límites sanos, respeto mutuo y honestidad al actuar con integridad dentro y fuera de la piscina.',
    practice: 'Esforzarse al máximo incluso sin supervisión directa, cumpliendo repeticiones exactas sin buscar ventajas.',
  },
  {
    id: 8,
    monthNumber: 9,
    calendarMonthIndex: 9, // Octubre
    month: 'Octubre',
    name: 'Oración',
    subtitle: 'Concepto: Comunión y dependencia diaria',
    desc: 'Aprender a buscar la guía de Dios en cada desafío, reconociendo que nuestras fuerzas provienen de Él y fomentando la serenidad.',
    practice: 'Pausa reflexiva y oración grupal antes de iniciar la clase en el agua, agradeciendo el don de la vida y nadando con entrega.',
  },
  {
    id: 9,
    monthNumber: 10,
    calendarMonthIndex: 10, // Noviembre
    month: 'Noviembre',
    name: 'Adoración',
    subtitle: 'Concepto: Vidas que exaltan al Creador',
    desc: 'Honrar a Dios con nuestros talentos, actitud deportiva, espíritu de servicio y testimonio de vida ejemplar.',
    practice: 'Expresar gozo y deportividad sana en las demostraciones, virajes y competencias de fin de ciclo.',
  },
];

export const PrinciplesSection: React.FC = () => {
  // Determinación dinámica de la fecha actual
  const currentCalendarMonth = useMemo(() => new Date().getMonth(), []);
  const currentYear = useMemo(() => new Date().getFullYear(), []);

  // Encontrar el principio que corresponde al mes actual en curso
  const activeMonthPrinciple = useMemo(() => {
    const found = PRINCIPLES_DATA.find((p) => p.calendarMonthIndex === currentCalendarMonth);
    if (found) return found;
    if (currentCalendarMonth > 10) return PRINCIPLES_DATA[9];
    return PRINCIPLES_DATA[0];
  }, [currentCalendarMonth]);

  // Estado para permitir al usuario explorar otros principios haciendo clic
  const [selectedId, setSelectedId] = useState<number>(activeMonthPrinciple.id);
  const selectedPrinciple = PRINCIPLES_DATA.find((p) => p.id === selectedId) || activeMonthPrinciple;

  return (
    <section className="w-full py-16 sm:py-20 lg:py-24 bg-primary text-surface-bright" id="valores">
      <div className="w-full px-4 sm:px-6 lg:px-12 max-w-7xl mx-auto">
        {/* Encabezado */}
        <ScrollReveal>
          <div className="max-w-3xl mb-8 sm:mb-10">
            <span className="text-xs font-bold text-sun-amber tracking-normal block mb-1">Formación de carácter</span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-surface-bright tracking-tight mb-2">
              10 principios bíblicos,
              <br />
              uno para cada mes del año escolar
            </h2>
            <p className="text-xs sm:text-sm lg:text-base text-surface-container-highest/85 leading-relaxed font-normal">
              La formación en Boga Swim Academy trasciende la técnica del estilo.
              <br className="hidden sm:inline" /> En cada clase sembramos principios que acompañan a nuestros nadadores para toda la vida.
            </p>
          </div>
        </ScrollReveal>

        {/* Barra horizontal interactiva optimizada para scroll táctil */}
        <ScrollReveal delay={100}>
          <div className="flex flex-nowrap overflow-x-auto items-center gap-2 mb-8 sm:mb-10 pb-2 -mx-4 px-4 sm:mx-0">
            {PRINCIPLES_DATA.map((item) => {
              const isSelected = selectedPrinciple.id === item.id;
              const isActualCurrentMonth = item.calendarMonthIndex === currentCalendarMonth;

              return (
                <button
                  key={item.id}
                  onClick={() => setSelectedId(item.id)}
                  className={`shrink-0 whitespace-nowrap text-xs transition-all duration-200 cursor-pointer ${
                    isSelected
                      ? 'active-pill px-3.5 py-1.5 rounded-full bg-sun-amber font-bold text-tertiary shadow-sm'
                      : 'px-3 py-1.5 rounded-full bg-surface-container-lowest/10 font-medium text-surface-container-highest hover:bg-surface-container-lowest/20'
                  }`}
                >
                  <span>
                    {item.monthNumber}. {item.name}
                  </span>
                  {isActualCurrentMonth && (
                    <span className="ml-1 text-[11px] opacity-90">(Mes activo)</span>
                  )}
                </button>
              );
            })}
          </div>
        </ScrollReveal>

        {/* Tarjeta destacada con grid adaptativa móvil */}
        <ScrollReveal delay={200}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-center bg-primary-container/80 border border-white/10 backdrop-blur-md p-5 sm:p-8 lg:p-10 rounded-2xl sm:rounded-3xl">
            <div className="lg:col-span-8 flex flex-col gap-3">
              <div className="flex items-center gap-2 text-sun-amber">
                <span className="material-symbols-outlined text-[20px] sm:text-[22px]">verified</span>
                <span className="text-xs font-bold">
                  {selectedPrinciple.calendarMonthIndex === currentCalendarMonth
                    ? `Principio activo de ${selectedPrinciple.month}`
                    : `Principio de ${selectedPrinciple.month}`}
                </span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-bold text-surface-bright">{selectedPrinciple.name}</h3>

              <p className="font-semibold text-sm sm:text-base text-secondary-container">
                {selectedPrinciple.subtitle}
              </p>

              <p className="text-xs sm:text-sm lg:text-base text-surface-container-highest/90 leading-relaxed font-normal">
                {selectedPrinciple.desc}
              </p>

              <div className="bg-primary/90 border border-white/5 p-3.5 sm:p-4 rounded-xl sm:rounded-2xl flex items-start gap-3 mt-2">
                <span className="material-symbols-outlined text-sun-amber shrink-0 mt-0.5 text-[18px] sm:text-[20px]">
                  water_drop
                </span>
                <div className="flex flex-col">
                  <span className="text-xs font-bold text-surface-bright">Aplicación práctica en el agua:</span>
                  <p className="text-xs sm:text-sm text-surface-container-highest/80 leading-relaxed mt-0.5">
                    {selectedPrinciple.practice}
                  </p>
                </div>
              </div>
            </div>

            {/* Columna lateral: lista mensual del ciclo dinámico */}
            <div className="lg:col-span-4 bg-primary-container/90 border border-white/10 p-4 sm:p-5 rounded-xl sm:rounded-2xl flex flex-col gap-2">
              <div className="text-xs font-bold text-surface-bright flex items-center justify-between pb-1 border-b border-white/10">
                <span>Ciclo de valores {currentYear}</span>
                <span className="material-symbols-outlined text-[18px] text-sun-amber">sync</span>
              </div>

              <div className="flex flex-col gap-1 text-xs text-surface-container-highest/80 pt-1.5 max-h-[320px] overflow-y-auto sm:max-h-none">
                {PRINCIPLES_DATA.map((item) => {
                  let statusLabel = 'Próximo';
                  let rowClass = 'flex justify-between py-1 px-2 rounded text-surface-container-highest/50 cursor-pointer hover:bg-white/5 transition-colors';

                  if (item.calendarMonthIndex < currentCalendarMonth) {
                    statusLabel = 'Completado';
                    rowClass = 'flex justify-between py-1 bg-primary/40 px-2 rounded text-surface-container-highest/80 cursor-pointer hover:bg-primary/60 transition-colors';
                  } else if (item.calendarMonthIndex === currentCalendarMonth) {
                    statusLabel = 'En curso';
                    rowClass = 'flex justify-between py-1 bg-sun-amber/20 px-2 rounded font-bold text-sun-amber cursor-pointer';
                  }

                  if (selectedPrinciple.id === item.id && item.calendarMonthIndex !== currentCalendarMonth) {
                    rowClass += ' ring-1 ring-white/30';
                  }

                  return (
                    <div
                      key={item.id}
                      onClick={() => setSelectedId(item.id)}
                      className={rowClass}
                    >
                      <span>
                        {item.month}: {item.name}
                      </span>
                      <span className={item.calendarMonthIndex < currentCalendarMonth ? 'text-secondary-fixed' : ''}>
                        {statusLabel}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};
