import React from 'react';
import { RegistrationForm } from './RegistrationForm';
import { ScrollReveal } from './ScrollReveal';

interface RegistrationPageProps {
  onBackToHome?: () => void;
}

export const RegistrationPage: React.FC<RegistrationPageProps> = ({ onBackToHome }) => {
  const whatsappInfoUrl =
    'https://wa.me/18498791012?text=' +
    encodeURIComponent('Hola, quiero información sobre las clases de natación en Boga Swim Academy.');

  const handleBackClick = (e: React.MouseEvent) => {
    if (onBackToHome) {
      e.preventDefault();
      onBackToHome();
    }
  };

  return (
    <div className="w-full bg-surface min-h-screen py-8 sm:py-12">
      <div className="w-full px-4 sm:px-6 lg:px-12 max-w-5xl mx-auto">
        {/* Barra superior de navegación y retorno */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <a
            href="/"
            onClick={handleBackClick}
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-secondary hover:text-primary transition-colors py-2 px-3.5 rounded-full bg-surface-container-low hover:bg-surface-container border border-slate-200"
          >
            <span className="material-symbols-outlined text-[18px]">arrow_back</span>
            <span>Volver a la página principal</span>
          </a>

          <a
            href={whatsappInfoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-tertiary hover:text-tertiary/80 transition-colors py-2 px-3.5 rounded-full bg-sun-amber/15 hover:bg-sun-amber/25 border border-sun-amber/30"
          >
            <span className="material-symbols-outlined text-[18px]">chat</span>
            <span>¿Tienes dudas? Escríbenos por WhatsApp</span>
          </a>
        </div>

        {/* Formulario de inscripción oficial */}
        <RegistrationForm />

        {/* Información complementaria y de soporte */}
        <ScrollReveal delay={150}>
          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-surface-container-lowest border border-slate-200/80 rounded-2xl p-5 shadow-sm flex items-start gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-secondary/10 text-secondary flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-[22px]">schedule</span>
              </div>
              <div className="flex flex-col gap-1">
                <h4 className="text-xs font-bold text-primary">Horario regular</h4>
                <p className="text-xs text-on-surface-variant leading-relaxed">
                  Miércoles de 4:30 pm a 7:00 pm y sábados de 8:30 am a 2:00 pm.
                </p>
              </div>
            </div>

            <div className="bg-surface-container-lowest border border-slate-200/80 rounded-2xl p-5 shadow-sm flex items-start gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-aquatic-emerald/10 text-aquatic-emerald flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-[22px]">location_on</span>
              </div>
              <div className="flex flex-col gap-1">
                <h4 className="text-xs font-bold text-primary">Sede principal</h4>
                <p className="text-xs text-on-surface-variant leading-relaxed">
                  Calle 10 de Arroyo Bonito de Manoguayabo #16, Santo Domingo Oeste.
                </p>
              </div>
            </div>

            <div className="bg-surface-container-lowest border border-slate-200/80 rounded-2xl p-5 shadow-sm flex items-start gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-sun-amber/10 text-sun-amber flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-[22px]">verified</span>
              </div>
              <div className="flex flex-col gap-1">
                <h4 className="text-xs font-bold text-primary">Confirmación ágil</h4>
                <p className="text-xs text-on-surface-variant leading-relaxed">
                  Recibirás respuesta de confirmación y asignación de nivel por parte del equipo.
                </p>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </div>
  );
};
