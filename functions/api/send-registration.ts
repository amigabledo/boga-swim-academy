interface Env {
  RESEND_API_KEY?: string;
  ACADEMY_NOTIFICATION_EMAIL?: string;
}

interface RegistrationPayload {
  parentName: string;
  whatsapp: string;
  studentName: string;
  age: string;
  birthDate: string;
  uniformSize: string;
  isFirstTime: string;
  hasCondition: string;
  conditionDetails?: string;
  referralSource?: string;
}

export const onRequestPost: PagesFunction<Env> = async (context) => {
  try {
    const { request, env } = context;

    // Verificar cabecera Content-Type
    const contentType = request.headers.get('content-type') || '';
    if (!contentType.includes('application/json')) {
      return new Response(
        JSON.stringify({ success: false, error: 'El cuerpo debe ser de tipo application/json' }),
        { status: 400, headers: { 'Content-Type': 'application/json' } }
      );
    }

    const data: RegistrationPayload = await request.json();

    // Validaciones de campos obligatorios
    if (!data.parentName || !data.whatsapp || !data.studentName || !data.age || !data.birthDate || !data.uniformSize) {
      return new Response(
        JSON.stringify({ success: false, error: 'Faltan campos obligatorios en el formulario' }),
        { status: 400, headers: { 'Content-Type': 'application/json' } }
      );
    }

    const apiKey = env.RESEND_API_KEY;
    const recipientEmail = env.ACADEMY_NOTIFICATION_EMAIL || 'bogaswimacademy@gmail.com';

    // Si aún no está configurada la clave en el panel de Cloudflare, devolvemos aviso limpio
    if (!apiKey) {
      console.warn('RESEND_API_KEY no está configurada en las variables de entorno de Cloudflare Pages.');
      return new Response(
        JSON.stringify({
          success: true,
          mode: 'simulated',
          message: 'Datos recibidos correctamente. Clave de Resend pendiente de vincular en Cloudflare Pages.',
          data,
        }),
        { status: 200, headers: { 'Content-Type': 'application/json' } }
      );
    }

    // Plantilla de correo HTML estilizada para la academia
    const emailHtml = `
      <!DOCTYPE html>
      <html lang="es">
      <head>
        <meta charset="utf-8">
        <style>
          body { font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif; background-color: #F8FAFC; color: #1E293B; margin: 0; padding: 24px; }
          .card { background-color: #FFFFFF; max-width: 600px; margin: 0 auto; border-radius: 16px; overflow: hidden; border: 1px solid #E2E8F0; box-shadow: 0 4px 12px rgba(18,66,133,0.06); }
          .header { background-color: #124285; color: #FFFFFF; padding: 28px 24px; text-align: center; }
          .header h1 { margin: 0; font-size: 22px; font-weight: 800; letter-spacing: -0.01em; }
          .header p { margin: 6px 0 0; font-size: 13px; color: #93C5FD; }
          .content { padding: 28px 24px; }
          .section-title { font-size: 12px; font-weight: 700; color: #00AEEF; text-transform: uppercase; letter-spacing: 0.05em; margin: 20px 0 8px; padding-bottom: 4px; border-bottom: 1px solid #E2E8F0; }
          .section-title:first-child { margin-top: 0; }
          .field { margin-bottom: 12px; font-size: 14px; line-height: 1.5; }
          .label { font-weight: 700; color: #334155; }
          .value { color: #0F172A; }
          .badge { display: inline-block; background-color: #F1F5F9; border-radius: 6px; padding: 2px 8px; font-weight: 600; font-size: 13px; }
          .footer { background-color: #F8FAFC; border-top: 1px solid #E2E8F0; padding: 16px 24px; text-align: center; font-size: 12px; color: #64748B; }
          .btn-wa { display: inline-block; background-color: #22C55E; color: #FFFFFF; text-decoration: none; font-weight: 700; font-size: 14px; padding: 10px 20px; border-radius: 9999px; margin-top: 12px; }
        </style>
      </head>
      <body>
        <div class="card">
          <div class="header">
            <h1>Boga Swim Academy</h1>
            <p>Nueva solicitud de inscripción en línea</p>
          </div>
          <div class="content">
            <div class="section-title">Datos del tutor</div>
            <div class="field"><span class="label">Padre, madre o tutor:</span> <span class="value">${data.parentName}</span></div>
            <div class="field"><span class="label">WhatsApp de contacto:</span> <span class="value"><strong>${data.whatsapp}</strong></span></div>
            
            <div class="section-title">Datos del alumno</div>
            <div class="field"><span class="label">Nombre del alumno(a):</span> <span class="value">${data.studentName}</span></div>
            <div class="field"><span class="label">Edad:</span> <span class="value">${data.age}</span></div>
            <div class="field"><span class="label">Fecha de nacimiento:</span> <span class="value">${data.birthDate}</span></div>
            <div class="field"><span class="label">Talla de uniforme:</span> <span class="badge">${data.uniformSize}</span></div>
            
            <div class="section-title">Historial y seguridad médica</div>
            <div class="field"><span class="label">¿Es su primera vez en natación?:</span> <span class="value">${data.isFirstTime === 'Si' ? 'Sí' : 'No'}</span></div>
            <div class="field"><span class="label">¿Padece alguna condición o enfermedad?:</span> <span class="value">${data.hasCondition === 'Si' ? 'Sí' : 'No'}</span></div>
            ${data.hasCondition === 'Si' ? `<div class="field"><span class="label">Detalles de la condición:</span> <span class="value" style="color: #DC2626; font-weight: 600;">${data.conditionDetails || 'No especificada'}</span></div>` : ''}

            <div class="section-title">Canal de procedencia</div>
            <div class="field"><span class="label">¿Cómo se enteró de la academia?:</span> <span class="value">${data.referralSource || 'No especificado'}</span></div>

            <div style="text-align: center; margin-top: 24px;">
              <a href="https://wa.me/${data.whatsapp.replace(/[^0-9]/g, '')}" class="btn-wa">Abrir chat en WhatsApp con el tutor</a>
            </div>
          </div>
          <div class="footer">
            Este mensaje fue enviado de forma automática desde el formulario oficial de inscripción en boga-swim-academy.pages.dev
          </div>
        </div>
      </body>
      </html>
    `;

    // Envío oficial vía Resend API
    const resendResponse = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: 'Boga Swim Academy <onboarding@resend.dev>',
        to: [recipientEmail],
        reply_to: data.whatsapp ? undefined : undefined,
        subject: `Nueva inscripción: ${data.studentName} (${data.age}) — Boga Swim Academy`,
        html: emailHtml,
      }),
    });

    const resendData = await resendResponse.json();

    if (!resendResponse.ok) {
      console.error('Error desde la API de Resend:', resendData);
      return new Response(
        JSON.stringify({
          success: false,
          error: 'Error al enviar el correo a través de Resend',
          details: resendData,
        }),
        { status: 502, headers: { 'Content-Type': 'application/json' } }
      );
    }

    return new Response(
      JSON.stringify({
        success: true,
        message: 'Inscripción enviada exitosamente por correo electrónico.',
        resendId: resendData.id,
      }),
      { status: 200, headers: { 'Content-Type': 'application/json' } }
    );
  } catch (error: any) {
    console.error('Error en Pages Function /api/send-registration:', error);
    return new Response(
      JSON.stringify({ success: false, error: error.message || 'Error interno del servidor' }),
      { status: 500, headers: { 'Content-Type': 'application/json' } }
    );
  }
};
