interface Env {
  RESEND_API_KEY?: string;
  ACADEMY_NOTIFICATION_EMAIL?: string;
  GOOGLE_SHEETS_WEBHOOK_URL?: string;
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
    const sheetsWebhookUrl =
      env.GOOGLE_SHEETS_WEBHOOK_URL ||
      'https://script.google.com/macros/s/AKfycbzSsHQN5vXQBYLJDKY3lVpeLa6WqNBE93MqACws5i4tQ7BLAihAA2leSYru6KrCxL1h/exec';

    let sheetsSuccess = false;
    let sheetsError: string | null = null;
    let emailSuccess = false;
    let emailError: string | null = null;
    let resendId: string | null = null;

    // 1. Envío a Google Sheets (si está configurado el webhook)
    if (sheetsWebhookUrl) {
      try {
        const sheetsPayload = {
          parentName: data.parentName,
          whatsapp: data.whatsapp,
          studentName: data.studentName,
          age: data.age,
          birthDate: data.birthDate,
          uniformSize: data.uniformSize,
          isFirstTime: data.isFirstTime === 'Si' ? 'Sí' : (data.isFirstTime === 'No' ? 'No' : data.isFirstTime),
          hasCondition: data.hasCondition === 'Si' ? 'Sí' : (data.hasCondition === 'No' ? 'No' : data.hasCondition),
          conditionDetails: data.hasCondition === 'Si' ? (data.conditionDetails || 'No especificada') : 'Ninguna',
          referralSource: data.referralSource || 'No especificado',
        };

        const sheetsResponse = await fetch(sheetsWebhookUrl, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(sheetsPayload),
          redirect: 'follow',
        });

        if (sheetsResponse.ok) {
          sheetsSuccess = true;
        } else {
          sheetsError = `Error HTTP ${sheetsResponse.status} desde Google Sheets`;
        }
      } catch (err: any) {
        console.error('Error al conectar con Google Sheets:', err);
        sheetsError = err.message || 'Error de conexión con Google Sheets';
      }
    }

    // 2. Envío por correo vía Resend API (si está configurada la clave)
    if (apiKey) {
      try {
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

        const resendResponse = await fetch('https://api.resend.com/emails', {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${apiKey}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            from: 'Boga Swim Academy <onboarding@resend.dev>',
            to: [recipientEmail],
            subject: `Nueva inscripción: ${data.studentName} (${data.age}) — Boga Swim Academy`,
            html: emailHtml,
          }),
        });

        const resendData: any = await resendResponse.json();
        if (resendResponse.ok) {
          emailSuccess = true;
          resendId = resendData.id;
        } else {
          emailError = resendData.message || 'Error en respuesta de Resend';
        }
      } catch (err: any) {
        console.error('Error al enviar correo con Resend:', err);
        emailError = err.message || 'Fallo de conexión con Resend';
      }
    }

    // 3. Evaluar respuesta general
    const hasAnyIntegration = Boolean(apiKey || sheetsWebhookUrl);

    if (!hasAnyIntegration) {
      console.warn('Ni RESEND_API_KEY ni GOOGLE_SHEETS_WEBHOOK_URL están configuradas en Cloudflare Pages.');
      return new Response(
        JSON.stringify({
          success: true,
          mode: 'simulated',
          message: 'Datos recibidos correctamente. Integraciones pendientes de vincular en Cloudflare Pages.',
          data,
        }),
        { status: 200, headers: { 'Content-Type': 'application/json' } }
      );
    }

    const anySuccess = sheetsSuccess || emailSuccess;

    return new Response(
      JSON.stringify({
        success: anySuccess,
        message: anySuccess
          ? 'Inscripción procesada y registrada exitosamente.'
          : 'Error al enviar a los servicios de destino.',
        sheets: {
          configured: Boolean(sheetsWebhookUrl),
          success: sheetsSuccess,
          error: sheetsError,
        },
        email: {
          configured: Boolean(apiKey),
          success: emailSuccess,
          error: emailError,
          resendId,
        },
      }),
      { status: anySuccess ? 200 : 502, headers: { 'Content-Type': 'application/json' } }
    );
  } catch (error: any) {
    console.error('Error en Pages Function /api/send-registration:', error);
    return new Response(
      JSON.stringify({ success: false, error: error.message || 'Error interno del servidor' }),
      { status: 500, headers: { 'Content-Type': 'application/json' } }
    );
  }
};
