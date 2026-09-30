import React, { useEffect } from 'react';

interface Props {
  isOpen: boolean;
  onClose: () => void;
}

export const TermsOfServiceModal: React.FC<Props> = ({ isOpen, onClose }) => {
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
      aria-labelledby="terms-title"
    >
      <div
        className="relative w-full max-w-3xl max-h-[85vh] bg-surface-container-lowest rounded-2xl sm:rounded-3xl shadow-2xl border border-slate-200/80 flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Cabecera del modal */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 bg-surface-container-low/50 shrink-0">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-primary/10 text-primary flex items-center justify-center">
              <span className="material-symbols-outlined text-[18px]">gavel</span>
            </div>
            <div>
              <h2 id="terms-title" className="text-base sm:text-lg font-bold text-primary">
                Términos de servicio
              </h2>
              <span className="text-[11px] text-on-surface-variant">Boga Swim Academy, SRL • República Dominicana</span>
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
            Última actualización: septiembre de 2026. Vigente para todas las sedes, programas e inscripciones.
          </p>

          <section className="space-y-2">
            <h3 className="font-bold text-sm sm:text-base text-primary">1. Identidad institucional y marco legal</h3>
            <p>
              El presente documento establece los términos y condiciones de contratación de servicios formativos aplicables a <strong>Boga Swim Academy, SRL</strong> (en lo adelante, «la academia»), sociedad comercial debidamente constituida bajo las leyes de la <strong>República Dominicana</strong>, con domicilio principal en la Calle 10 de Arroyo Bonito de Manoguayabo #16, municipio Santo Domingo Oeste, provincia Santo Domingo.
            </p>
            <p>
              La relación contractual se rige por la legislación de la República Dominicana, en especial la <strong>Ley No. 358-05</strong> General de Protección de los Derechos del Consumidor o Usuario, la <strong>Ley No. 126-02</strong> sobre Comercio Electrónico, Documentos y Firmas Digitales, y las normativas deportivas y de seguridad acuática vigentes.
            </p>
          </section>

          <section className="space-y-2">
            <h3 className="font-bold text-sm sm:text-base text-primary">2. Aceptación de los términos</h3>
            <p>
              Al completar el formulario de inscripción, realizar el pago de la matrícula o mensualidad, o ingresar a las instalaciones de la academia, el padre, madre, tutor legal o alumno mayor de edad declara haber leído, comprendido y aceptado en su totalidad estos términos de servicio y las normativas internas del programa.
            </p>
          </section>

          <section className="space-y-2">
            <h3 className="font-bold text-sm sm:text-base text-primary">3. Servicios formativos y programas</h3>
            <p>
              La academia ofrece instrucción técnica acuática y formación integral del carácter a través de sus programas oficiales:
            </p>
            <ul className="list-disc pl-5 space-y-1">
              <li><strong>Mekaddesh (1 a 3 años):</strong> estimulación e iniciación acuática temprana.</li>
              <li><strong>Hidékel (4 a 7 años):</strong> autonomía, confianza y fundamentos técnicos.</li>
              <li><strong>Maranatha (8 a 13 años):</strong> perfeccionamiento de los 4 estilos de natación.</li>
              <li><strong>Ebenezer (14+ años y adultos):</strong> acondicionamiento físico, técnica avanzada y salvamento.</li>
            </ul>
            <p>
              Las clases se imparten durante la temporada de febrero a noviembre (43 semanas lectivas), en sesiones semanales de 1 hora según los horarios oficiales asignados al momento de la admisión.
            </p>
          </section>

          <section className="space-y-2">
            <h3 className="font-bold text-sm sm:text-base text-primary">4. Declaración de salud y aptitud médica</h3>
            <p>
              El tutor o participante certifica que el alumno goza de condiciones físicas y de salud aptas para la práctica de actividades acuáticas. Es obligación ineludible declarar cualquier afección previa, alergia, epilepsia, afección cardíaca, asma o cualquier otra condición especial al momento de llenar el formulario de admisión. La academia se reserva el derecho de solicitar un certificado médico de aptitud física cuando lo considere prudente por seguridad.
            </p>
          </section>

          <section className="space-y-2">
            <h3 className="font-bold text-sm sm:text-base text-primary">5. Normas de seguridad y permanencia</h3>
            <p>
              Por la seguridad de todos los estudiantes y el personal:
            </p>
            <ul className="list-disc pl-5 space-y-1">
              <li>Ningún estudiante podrá ingresar a la piscina sin la autorización explícita y presencia activa del instructor responsable en el agua.</li>
              <li>Es obligatorio el uso de uniforme reglamentario (traje de baño adecuado, gorro de natación y gafas).</li>
              <li>Los menores de edad deben ser entregados y recogidos puntualmente por sus padres o tutores autorizados en las zonas delimitadas.</li>
              <li>Se prohíbe correr alrededor del borde de la piscina, empujarse o realizar maniobras peligrosas.</li>
            </ul>
          </section>

          <section className="space-y-2">
            <h3 className="font-bold text-sm sm:text-base text-primary">6. Pagos, reservas y cancelaciones</h3>
            <p>
              Las mensualidades deben ser abonadas dentro de los primeros 5 días de cada mes calendario para garantizar el cupo en el grupo y horario asignado. Las inasistencias por causas atribuibles al estudiante no son reembolsables. En casos de fuerza mayor o condiciones meteorológicas adversas (tormentas o alertas de COE), la academia coordinará las sesiones de recuperación correspondientes.
            </p>
          </section>

          <section className="space-y-2">
            <h3 className="font-bold text-sm sm:text-base text-primary">7. Registro audiovisual y derechos de imagen</h3>
            <p>
              Con fines estrictamente pedagógicos, institucionales y de difusión de los logros deportivos de la academia en su sitio web y redes sociales oficiales (@bogaswimacademy), el tutor autoriza la captura respetuosa de fotografías y videos de las sesiones y premiaciones. Si algún padre o tutor prefiere que la imagen de su hijo no sea difundida, deberá manifestarlo por escrito al momento de la matrícula.
            </p>
          </section>

          <section className="space-y-2">
            <h3 className="font-bold text-sm sm:text-base text-primary">8. Jurisdicción y resolución de controversias</h3>
            <p>
              Para cualquier controversia derivada del presente contrato que no pueda resolverse amigablemente, las partes se someten expresamente a la jurisdicción de los tribunales ordinarios de la República Dominicana correspondientes a la provincia de Santo Domingo y el Distrito Nacional.
            </p>
          </section>
        </div>

        {/* Pie del modal */}
        <div className="flex items-center justify-end px-6 py-3.5 border-t border-slate-100 bg-surface-container-low/50 shrink-0">
          <button
            onClick={onClose}
            className="bg-primary hover:bg-primary-container text-surface-bright font-semibold text-xs sm:text-sm px-5 py-2.5 rounded-full transition-all"
          >
            Entendido y aceptado
          </button>
        </div>
      </div>
    </div>
  );
};
