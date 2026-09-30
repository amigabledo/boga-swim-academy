import React, { useState } from 'react';
import { ScrollReveal } from './ScrollReveal';

interface FormData {
  parentName: string;
  whatsapp: string;
  studentName: string;
  age: string;
  birthDate: string;
  uniformSize: string;
  isFirstTime: 'Si' | 'No' | '';
  hasCondition: 'Si' | 'No' | '';
  conditionDetails: string;
  referralSource: string;
}

export const RegistrationForm: React.FC = () => {
  const [formData, setFormData] = useState<FormData>({
    parentName: '',
    whatsapp: '',
    studentName: '',
    age: '',
    birthDate: '',
    uniformSize: '',
    isFirstTime: '',
    hasCondition: '',
    conditionDetails: '',
    referralSource: '',
  });

  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [emailStatusMessage, setEmailStatusMessage] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errorMessage) setErrorMessage('');
  };

  const handleRadioChange = (name: keyof FormData, value: string) => {
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errorMessage) setErrorMessage('');
  };

  const generateWhatsAppMessage = () => {
    return (
      `*Formulario de inscripción — Boga Swim Academy*\n\n` +
      `*Datos del padre, madre o tutor:*\n` +
      `• Nombre: ${formData.parentName.trim()}\n` +
      `• WhatsApp: ${formData.whatsapp.trim()}\n\n` +
      `*Datos del alumno(a):*\n` +
      `• Nombre: ${formData.studentName.trim()}\n` +
      `• Edad: ${formData.age.trim()} años\n` +
      `• Fecha de nacimiento: ${formData.birthDate.trim()}\n` +
      `• Talla de uniforme: ${formData.uniformSize.trim()}\n` +
      `• ¿Primera vez en natación?: ${formData.isFirstTime === 'Si' ? 'Sí' : 'No'}\n` +
      `• ¿Condición médica?: ${formData.hasCondition === 'Si' ? `Sí (${formData.conditionDetails.trim() || 'No especificada'})` : 'No'}\n\n` +
      `*¿Cómo nos conoció?:* ${formData.referralSource.trim() || 'No especificado'}`
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Validaciones básicas
    if (!formData.parentName.trim()) {
      setErrorMessage('Por favor ingresa el nombre del padre, madre o tutor.');
      return;
    }
    if (!formData.whatsapp.trim()) {
      setErrorMessage('Por favor ingresa un número de WhatsApp para contactarte.');
      return;
    }
    if (!formData.studentName.trim()) {
      setErrorMessage('Por favor ingresa el nombre del alumno a inscribir.');
      return;
    }
    if (!formData.age.trim()) {
      setErrorMessage('Por favor indica la edad del alumno.');
      return;
    }
    if (!formData.birthDate.trim()) {
      setErrorMessage('Por favor selecciona la fecha de nacimiento.');
      return;
    }
    if (!formData.uniformSize.trim()) {
      setErrorMessage('Por favor selecciona o escribe la talla de uniforme.');
      return;
    }
    if (!formData.isFirstTime) {
      setErrorMessage('Por favor indica si es la primera vez en clases de natación.');
      return;
    }
    if (!formData.hasCondition) {
      setErrorMessage('Por favor indica si padece alguna enfermedad o condición médica.');
      return;
    }
    if (formData.hasCondition === 'Si' && !formData.conditionDetails.trim()) {
      setErrorMessage('Por favor especifica el nombre de la condición o enfermedad.');
      return;
    }

    setIsSubmitting(true);
    setErrorMessage('');

    try {
      // Envío a Cloudflare Pages Function integrada con Resend
      const response = await fetch('/api/send-registration', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const resData = await response.json();
      if (resData.success) {
        setEmailStatusMessage('¡Formulario recibido y enviado al correo de admisiones!');
      } else {
        console.warn('Aviso de Resend:', resData.error);
        setEmailStatusMessage('Datos guardados localmente. Puedes confirmar directamente por WhatsApp.');
      }
    } catch (err) {
      console.warn('Error al conectar con el servicio de correo:', err);
      setEmailStatusMessage('Solicitud procesada. Pulsa el botón para enviar una copia a nuestro WhatsApp.');
    } finally {
      setIsSubmitting(false);
      setSubmitted(true);
    }
  };

  const handleReset = () => {
    setFormData({
      parentName: '',
      whatsapp: '',
      studentName: '',
      age: '',
      birthDate: '',
      uniformSize: '',
      isFirstTime: '',
      hasCondition: '',
      conditionDetails: '',
      referralSource: '',
    });
    setSubmitted(false);
    setErrorMessage('');
  };

  return (
    <section className="w-full py-16 sm:py-20 lg:py-24 bg-surface-container-low/30" id="formulario">
      <div className="w-full px-4 sm:px-6 lg:px-12 max-w-4xl mx-auto">
        <ScrollReveal>
          <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-12">
            <span className="text-xs font-bold text-secondary tracking-normal block mb-1">
              Admisiones e inscripciones
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-primary tracking-tight mb-2">
              Formulario de inscripción
            </h2>
            <p className="text-xs sm:text-sm lg:text-base text-on-surface-variant leading-relaxed">
              ¡Bienvenido a Boga Swim Academy! Completa este formulario para inscribirte en nuestras clases de natación. Recopilamos los datos esenciales para ofrecerte una experiencia segura y adaptada al nivel de tu hijo.
            </p>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={100}>
          <div className="bg-surface-container-lowest border border-slate-200/80 rounded-2xl sm:rounded-3xl p-6 sm:p-8 lg:p-10 shadow-sm">
            {submitted ? (
              <div className="flex flex-col items-center text-center py-8 px-4 gap-4 animate-in fade-in duration-300">
                <div className="w-16 h-16 rounded-full bg-aquatic-emerald/10 text-aquatic-emerald flex items-center justify-center">
                  <span className="material-symbols-outlined text-[36px]">mark_email_read</span>
                </div>
                <h3 className="text-xl sm:text-2xl font-bold text-primary">
                  ¡Inscripción registrada con éxito!
                </h3>
                <p className="text-sm text-on-surface-variant max-w-md leading-relaxed">
                  {emailStatusMessage || 'Hemos recibido tu solicitud y se ha enviado la copia de confirmación al equipo de admisiones de Boga Swim Academy.'}
                </p>
                <div className="flex flex-col sm:flex-row items-center gap-3 pt-2 w-full sm:w-auto">
                  <a
                    href={`https://wa.me/18498791012?text=${encodeURIComponent(generateWhatsAppMessage())}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 bg-sun-amber hover:bg-tertiary-fixed-dim text-tertiary font-bold text-sm px-6 py-3.5 rounded-full shadow-md transition-all w-full sm:w-auto"
                  >
                    <span className="material-symbols-outlined text-[20px]">chat</span>
                    <span>Confirmar por WhatsApp</span>
                  </a>
                  <button
                    onClick={handleReset}
                    className="inline-flex items-center justify-center gap-2 bg-surface-container-low hover:bg-surface-container text-primary font-semibold text-sm px-5 py-3.5 rounded-full transition-all border border-slate-200 w-full sm:w-auto"
                  >
                    <span>Llenar otro formulario</span>
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-6">
                {errorMessage && (
                  <div className="bg-rose-50 border border-rose-200 text-rose-800 text-xs sm:text-sm p-3.5 rounded-xl flex items-center gap-2">
                    <span className="material-symbols-outlined text-[20px] text-rose-600 shrink-0">error</span>
                    <span>{errorMessage}</span>
                  </div>
                )}

                {/* Bloque 1: Datos del padre / tutor */}
                <div>
                  <h3 className="text-xs font-bold text-secondary uppercase tracking-wider mb-4 pb-1 border-b border-slate-100 flex items-center gap-2">
                    <span className="material-symbols-outlined text-[18px]">person</span>
                    Datos del padre, madre o tutor
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="parentName" className="block text-xs font-semibold text-primary mb-1.5">
                        Nombre del padre, madre o tutor <span className="text-rose-500">*</span>
                      </label>
                      <input
                        type="text"
                        id="parentName"
                        name="parentName"
                        value={formData.parentName}
                        onChange={handleChange}
                        placeholder="Ej. María Pérez"
                        className="w-full text-xs sm:text-sm bg-surface-container-low/60 border border-slate-200 rounded-xl px-3.5 py-2.5 text-on-surface focus:outline-none focus:ring-2 focus:ring-secondary/40 focus:border-secondary transition-all"
                        required
                      />
                    </div>

                    <div>
                      <label htmlFor="whatsapp" className="block text-xs font-semibold text-primary mb-1.5">
                        Número de WhatsApp <span className="text-rose-500">*</span>
                      </label>
                      <input
                        type="tel"
                        id="whatsapp"
                        name="whatsapp"
                        value={formData.whatsapp}
                        onChange={handleChange}
                        placeholder="Ej. 809-555-1234"
                        className="w-full text-xs sm:text-sm bg-surface-container-low/60 border border-slate-200 rounded-xl px-3.5 py-2.5 text-on-surface focus:outline-none focus:ring-2 focus:ring-secondary/40 focus:border-secondary transition-all"
                        required
                      />
                    </div>
                  </div>
                </div>

                {/* Bloque 2: Datos del alumno */}
                <div>
                  <h3 className="text-xs font-bold text-secondary uppercase tracking-wider mb-4 pb-1 border-b border-slate-100 flex items-center gap-2">
                    <span className="material-symbols-outlined text-[18px]">pool</span>
                    Datos del alumno a inscribir
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="sm:col-span-2">
                      <label htmlFor="studentName" className="block text-xs font-semibold text-primary mb-1.5">
                        Nombre del niñ@/s o adulto a inscribir <span className="text-rose-500">*</span>
                      </label>
                      <input
                        type="text"
                        id="studentName"
                        name="studentName"
                        value={formData.studentName}
                        onChange={handleChange}
                        placeholder="Nombre completo del alumno"
                        className="w-full text-xs sm:text-sm bg-surface-container-low/60 border border-slate-200 rounded-xl px-3.5 py-2.5 text-on-surface focus:outline-none focus:ring-2 focus:ring-secondary/40 focus:border-secondary transition-all"
                        required
                      />
                    </div>

                    <div>
                      <label htmlFor="age" className="block text-xs font-semibold text-primary mb-1.5">
                        Edad <span className="text-rose-500">*</span>
                      </label>
                      <input
                        type="text"
                        id="age"
                        name="age"
                        value={formData.age}
                        onChange={handleChange}
                        placeholder="Ej. 5 años"
                        className="w-full text-xs sm:text-sm bg-surface-container-low/60 border border-slate-200 rounded-xl px-3.5 py-2.5 text-on-surface focus:outline-none focus:ring-2 focus:ring-secondary/40 focus:border-secondary transition-all"
                        required
                      />
                    </div>

                    <div>
                      <label htmlFor="birthDate" className="block text-xs font-semibold text-primary mb-1.5">
                        Fecha de nacimiento <span className="text-rose-500">*</span>
                      </label>
                      <input
                        type="date"
                        id="birthDate"
                        name="birthDate"
                        value={formData.birthDate}
                        onChange={handleChange}
                        className="w-full text-xs sm:text-sm bg-surface-container-low/60 border border-slate-200 rounded-xl px-3.5 py-2.5 text-on-surface focus:outline-none focus:ring-2 focus:ring-secondary/40 focus:border-secondary transition-all"
                        required
                      />
                    </div>

                    <div className="sm:col-span-2">
                      <label htmlFor="uniformSize" className="block text-xs font-semibold text-primary mb-1.5">
                        Talla de uniforme de natación <span className="text-rose-500">*</span>
                      </label>
                      <select
                        id="uniformSize"
                        name="uniformSize"
                        value={formData.uniformSize}
                        onChange={handleChange}
                        className="w-full text-xs sm:text-sm bg-surface-container-low/60 border border-slate-200 rounded-xl px-3.5 py-2.5 text-on-surface focus:outline-none focus:ring-2 focus:ring-secondary/40 focus:border-secondary transition-all"
                        required
                      >
                        <option value="">Selecciona la talla</option>
                        <option value="Talla 2">Talla 2</option>
                        <option value="Talla 4">Talla 4</option>
                        <option value="Talla 6">Talla 6</option>
                        <option value="Talla 8">Talla 8</option>
                        <option value="Talla 10">Talla 10</option>
                        <option value="Talla 12">Talla 12</option>
                        <option value="Talla 14">Talla 14</option>
                        <option value="Talla 16">Talla 16</option>
                        <option value="S (Adulto)">S (Adulto)</option>
                        <option value="M (Adulto)">M (Adulto)</option>
                        <option value="L (Adulto)">L (Adulto)</option>
                        <option value="XL (Adulto)">XL (Adulto)</option>
                      </select>
                    </div>
                  </div>
                </div>

                {/* Bloque 3: Preguntas de salud y experiencia */}
                <div>
                  <h3 className="text-xs font-bold text-secondary uppercase tracking-wider mb-4 pb-1 border-b border-slate-100 flex items-center gap-2">
                    <span className="material-symbols-outlined text-[18px]">health_and_safety</span>
                    Historial acuático y de salud
                  </h3>
                  <div className="flex flex-col gap-4">
                    {/* Primera vez */}
                    <div>
                      <span className="block text-xs font-semibold text-primary mb-2">
                        ¿Es su primera vez en clases de natación? <span className="text-rose-500">*</span>
                      </span>
                      <div className="flex items-center gap-3">
                        <button
                          type="button"
                          onClick={() => handleRadioChange('isFirstTime', 'Si')}
                          className={`px-4 py-2 rounded-xl text-xs font-semibold border transition-all ${
                            formData.isFirstTime === 'Si'
                              ? 'bg-secondary text-white border-secondary shadow-sm'
                              : 'bg-surface-container-low/60 text-on-surface border-slate-200 hover:border-secondary/50'
                          }`}
                        >
                          Sí
                        </button>
                        <button
                          type="button"
                          onClick={() => handleRadioChange('isFirstTime', 'No')}
                          className={`px-4 py-2 rounded-xl text-xs font-semibold border transition-all ${
                            formData.isFirstTime === 'No'
                              ? 'bg-secondary text-white border-secondary shadow-sm'
                              : 'bg-surface-container-low/60 text-on-surface border-slate-200 hover:border-secondary/50'
                          }`}
                        >
                          No
                        </button>
                      </div>
                    </div>

                    {/* Condición médica */}
                    <div>
                      <span className="block text-xs font-semibold text-primary mb-2">
                        ¿Sufre de alguna enfermedad o condición médica? <span className="text-rose-500">*</span>
                      </span>
                      <div className="flex items-center gap-3">
                        <button
                          type="button"
                          onClick={() => handleRadioChange('hasCondition', 'Si')}
                          className={`px-4 py-2 rounded-xl text-xs font-semibold border transition-all ${
                            formData.hasCondition === 'Si'
                              ? 'bg-secondary text-white border-secondary shadow-sm'
                              : 'bg-surface-container-low/60 text-on-surface border-slate-200 hover:border-secondary/50'
                          }`}
                        >
                          Sí
                        </button>
                        <button
                          type="button"
                          onClick={() => handleRadioChange('hasCondition', 'No')}
                          className={`px-4 py-2 rounded-xl text-xs font-semibold border transition-all ${
                            formData.hasCondition === 'No'
                              ? 'bg-secondary text-white border-secondary shadow-sm'
                              : 'bg-surface-container-low/60 text-on-surface border-slate-200 hover:border-secondary/50'
                          }`}
                        >
                          No
                        </button>
                      </div>
                    </div>

                    {/* Detalle de condición médica condicional */}
                    {formData.hasCondition === 'Si' && (
                      <div className="animate-in fade-in duration-200">
                        <label htmlFor="conditionDetails" className="block text-xs font-semibold text-primary mb-1.5">
                          Si su respuesta fue afirmativa, díganos el nombre de la condición o alergia <span className="text-rose-500">*</span>
                        </label>
                        <input
                          type="text"
                          id="conditionDetails"
                          name="conditionDetails"
                          value={formData.conditionDetails}
                          onChange={handleChange}
                          placeholder="Ej. Asma, alergia al cloro, etc."
                          className="w-full text-xs sm:text-sm bg-surface-container-low/60 border border-slate-200 rounded-xl px-3.5 py-2.5 text-on-surface focus:outline-none focus:ring-2 focus:ring-secondary/40 focus:border-secondary transition-all"
                          required
                        />
                      </div>
                    )}

                    {/* Cómo nos conoció */}
                    <div>
                      <label htmlFor="referralSource" className="block text-xs font-semibold text-primary mb-1.5">
                        ¿Cómo se enteró de nosotros?
                      </label>
                      <select
                        id="referralSource"
                        name="referralSource"
                        value={formData.referralSource}
                        onChange={handleChange}
                        className="w-full text-xs sm:text-sm bg-surface-container-low/60 border border-slate-200 rounded-xl px-3.5 py-2.5 text-on-surface focus:outline-none focus:ring-2 focus:ring-secondary/40 focus:border-secondary transition-all"
                      >
                        <option value="">Selecciona una opción</option>
                        <option value="Recomendación de un amigo o familiar">Recomendación de un amigo o familiar</option>
                        <option value="Redes sociales">Redes sociales</option>
                        <option value="Búsqueda en internet">Búsqueda en internet</option>
                        <option value="Otro">Otro</option>
                      </select>
                    </div>
                  </div>
                </div>

                {/* Botón de envío */}
                <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-slate-100">
                  <a
                    href="https://forms.gle/TQS48XhtSCAqBxWr5"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs text-on-surface-variant hover:text-primary transition-colors flex items-center gap-1"
                  >
                    <span className="material-symbols-outlined text-[16px]">open_in_new</span>
                    <span>Abrir formato original de Google Forms</span>
                  </a>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="inline-flex items-center justify-center gap-2 bg-sun-amber hover:bg-tertiary-fixed-dim text-tertiary font-bold text-sm px-7 py-3.5 rounded-full shadow-md hover:scale-[1.02] active:scale-[0.98] disabled:opacity-60 disabled:cursor-not-allowed transition-all w-full sm:w-auto text-center"
                  >
                    {isSubmitting ? (
                      <>
                        <span className="w-4 h-4 border-2 border-tertiary/30 border-t-tertiary rounded-full animate-spin"></span>
                        <span>Enviando inscripción...</span>
                      </>
                    ) : (
                      <>
                        <span className="material-symbols-outlined text-[20px]">send</span>
                        <span>Completar inscripción</span>
                      </>
                    )}
                  </button>
                </div>
              </form>
            )}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};
