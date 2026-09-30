import React, { useEffect } from 'react';

interface Props {
  isOpen: boolean;
  onClose: () => void;
}

export const PrivacyPolicyModal: React.FC<Props> = ({ isOpen, onClose }) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = 'auto';
    }
    return () => {
      document.body.style.overflow = 'auto';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-primary/60 backdrop-blur-sm animate-in fade-in duration-200"
      role="dialog"
      aria-modal="true"
      aria-labelledby="privacy-title"
    >
      <div
        className="relative w-full max-w-3xl max-h-[85vh] bg-surface-container-lowest rounded-2xl sm:rounded-3xl shadow-2xl border border-slate-200/80 flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Cabecera del modal */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 bg-surface-container-low/50 shrink-0">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-secondary/10 text-secondary flex items-center justify-center">
              <span className="material-symbols-outlined text-[18px]">verified_user</span>
            </div>
            <div>
              <h2 id="privacy-title" className="text-base sm:text-lg font-bold text-primary">
                Política de privacidad
              </h2>
              <span className="text-[11px] text-on-surface-variant">Conforme a la Ley No. 172-13 • República Dominicana</span>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-full text-on-surface-variant hover:text-primary hover:bg-surface-container-high transition-colors focus:outline-none"
            aria-label="Cerrar ventana"
          >
            <span className="material-symbols-outlined text-[20px]">close</span>
          </button>
        </div>

        {/* Contenido con scroll */}
        <div className="p-6 sm:p-8 overflow-y-auto space-y-5 text-xs sm:text-sm text-on-surface-variant leading-relaxed">
          <p className="text-xs text-on-surface-variant/80 italic">
            Última actualización: septiembre de 2026. Vigente para todas las plataformas digitales de Boga Swim Academy.
          </p>

          <section className="space-y-2">
            <h3 className="font-bold text-sm sm:text-base text-primary">1. Responsable del tratamiento de datos</h3>
            <p>
              El responsable del tratamiento de los datos personales recabados a través de esta plataforma web es <strong>Boga Swim Academy, SRL</strong>, empresa constituida conforme a las leyes de la <strong>República Dominicana</strong>, con domicilio en la Calle 10 de Arroyo Bonito de Manoguayabo #16, Santo Domingo Oeste, R.D., teléfono 849-879-1012.
            </p>
          </section>

          <section className="space-y-2">
            <h3 className="font-bold text-sm sm:text-base text-primary">2. Marco legal aplicable</h3>
            <p>
              Esta política se rige de manera estricta por la <strong>Ley No. 172-13</strong> sobre la Protección Integral de los Datos Personales de la República Dominicana, la cual tiene por objeto la protección de los datos de carácter personal asentados en registros o bancos de datos públicos o privados, garantizando el respeto al derecho a la intimidad y al honor.
            </p>
          </section>

          <section className="space-y-2">
            <h3 className="font-bold text-sm sm:text-base text-primary">3. Datos personales que recopilamos</h3>
            <p>
              A través de nuestro formulario oficial de admisión e interacción digital recopilamos exclusivamente:
            </p>
            <ul className="list-disc pl-5 space-y-1">
              <li><strong>Datos de contacto del tutor:</strong> nombre completo, parentesco y número de WhatsApp o teléfono móvil.</li>
              <li><strong>Datos del estudiante:</strong> nombre completo, edad, fecha de nacimiento y talla de indumentaria.</li>
              <li><strong>Datos de salud y seguridad preventiva:</strong> información sobre afecciones médicas, alergias o condiciones físicas relevantes para la seguridad acuática del participante.</li>
              <li><strong>Datos de procedencia:</strong> canal a través del cual conoció la academia.</li>
            </ul>
          </section>

          <section className="space-y-2">
            <h3 className="font-bold text-sm sm:text-base text-primary">4. Finalidad del tratamiento</h3>
            <p>
              Los datos personales son tratados con las siguientes finalidades legítimas:
            </p>
            <ul className="list-disc pl-5 space-y-1">
              <li>Gestionar la preinscripción, asignación de grupos por etapa de edad y confección de listas de clase.</li>
              <li>Establecer comunicación directa por WhatsApp o correo electrónico con las familias sobre horarios, fechas de inicio y novedades académicas.</li>
              <li>Garantizar la integridad física y médica del nadador durante el desarrollo de las prácticas en la piscina.</li>
              <li>Cumplir con las obligaciones legales y contables aplicables en la República Dominicana.</li>
            </ul>
          </section>

          <section className="space-y-2">
            <h3 className="font-bold text-sm sm:text-base text-primary">5. Principio de confidencialidad y no cesión a terceros</h3>
            <p>
              En Boga Swim Academy valoramos profundamente la confianza familiar. <strong>Bajo ninguna circunstancia vendemos, alquilamos, comercializamos ni cedemos</strong> sus datos personales o los de sus hijos a terceras empresas con fines publicitarios o lucrativos. Los datos solo son accesibles por el personal docente y administrativo debidamente autorizado de la academia.
            </p>
          </section>

          <section className="space-y-2">
            <h3 className="font-bold text-sm sm:text-base text-primary">6. Medidas de seguridad y almacenamiento</h3>
            <p>
              Adoptamos rigurosas medidas técnicas y administrativas para proteger los datos personales contra pérdida, alteración, acceso no autorizado o uso ilícito. La transmisión de datos se realiza a través de conexiones cifradas (HTTPS/TLS) alojadas en infraestructuras seguras de Cloudflare Pages y servicios transaccionales protegidos.
            </p>
          </section>

          <section className="space-y-2">
            <h3 className="font-bold text-sm sm:text-base text-primary">7. Derechos ARCO (acceso, rectificación, cancelación y oposición)</h3>
            <p>
              Conforme a la Ley No. 172-13, todo titular de datos o su representante legal tiene derecho a acceder a sus datos personales en nuestro poder, rectificarlos en caso de inexactitud, cancelarlos oponerse a su tratamiento. Para ejercer cualquiera de estos derechos, puede comunicarse directamente al número <strong>849-879-1012</strong> o remitir una solicitud a través de nuestros canales oficiales.
            </p>
          </section>
        </div>

        {/* Pie del modal */}
        <div className="flex items-center justify-end px-6 py-3.5 border-t border-slate-100 bg-surface-container-low/50 shrink-0">
          <button
            onClick={onClose}
            className="bg-primary hover:bg-primary-container text-surface-bright font-semibold text-xs sm:text-sm px-5 py-2.5 rounded-full transition-all"
          >
            Cerrar política
          </button>
        </div>
      </div>
    </div>
  );
};
