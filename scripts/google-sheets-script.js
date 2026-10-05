/**
 * Script de integración de Google Sheets para Boga Swim Academy
 * 
 * Instrucciones de instalación:
 * 1. Crea una hoja de cálculo en blanco en Google Sheets (ejemplo: "Inscripciones — Boga Swim Academy").
 * 2. En el menú superior, ve a: Extensiones > Apps Script.
 * 3. Borra todo el código que aparezca y pega este archivo completo.
 * 4. Haz clic en "Guardar" (icono de disquete).
 * 5. Haz clic en el botón azul superior: "Implementar" > "Nueva implementación".
 * 6. En el engranaje (tipo de implementación), selecciona: "Aplicación web".
 * 7. Configura exactamente:
 *    - Descripción: "Webhook de inscripciones Boga Swim Academy"
 *    - Ejecutar como: "Yo" (tu cuenta de Google)
 *    - Quién tiene acceso: "Cualquier persona" (Anyone)
 * 8. Haz clic en "Implementar", autoriza los permisos con tu cuenta de Google.
 * 9. Copia la "URL de la aplicación web" (termina en /exec) y pégala en las variables de entorno de Cloudflare Pages:
 *    GOOGLE_SHEETS_WEBHOOK_URL
 */

function doPost(e) {
  var lock = LockService.getScriptLock();
  // Esperar hasta 30 segundos si entran registros simultáneos para no sobreescribir celdas
  lock.tryLock(30000);

  try {
    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var sheet = ss.getActiveSheet();

    // 1. Si la hoja está completamente vacía, crear cabeceras profesionales oficiales
    if (sheet.getLastRow() === 0) {
      var headers = [
        "Marca temporal",
        "Tutor (padre/madre)",
        "WhatsApp de contacto",
        "Alumno(a)",
        "Edad",
        "Fecha de nacimiento",
        "Talla de uniforme",
        "¿Primera vez en natación?",
        "¿Condición médica?",
        "Detalle de condición médica",
        "Canal de procedencia"
      ];
      
      sheet.appendRow(headers);
      
      var headerRange = sheet.getRange(1, 1, 1, headers.length);
      headerRange.setBackground("#124285"); // Azul primario Boga
      headerRange.setFontColor("#FFFFFF");
      headerRange.setFontWeight("bold");
      headerRange.setHorizontalAlignment("center");
      headerRange.setVerticalAlignment("middle");
      sheet.setRowHeight(1, 38);
      sheet.setFrozenRows(1);
    }

    // 2. Parsear los datos recibidos del formulario
    var data = {};
    if (e && e.postData && e.postData.contents) {
      data = JSON.parse(e.postData.contents);
    } else {
      throw new Error("No se recibieron datos en el cuerpo de la petición.");
    }

    // 3. Formatear marca temporal en hora oficial de República Dominicana (GMT-4)
    var timestamp = Utilities.formatDate(new Date(), "America/Santo_Domingo", "yyyy-MM-dd HH:mm:ss");

    var row = [
      timestamp,
      data.parentName || "",
      data.whatsapp || "",
      data.studentName || "",
      data.age || "",
      data.birthDate || "",
      data.uniformSize || "",
      data.isFirstTime || "",
      data.hasCondition || "",
      data.conditionDetails || "Ninguna",
      data.referralSource || "No especificado"
    ];

    sheet.appendRow(row);

    // Formato de texto y alineación en la nueva fila
    var lastRow = sheet.getLastRow();
    var newRowRange = sheet.getRange(lastRow, 1, 1, row.length);
    newRowRange.setVerticalAlignment("middle");
    sheet.setRowHeight(lastRow, 28);

    // Ajustar columnas automáticamente para legibilidad óptima
    for (var col = 1; col <= 11; col++) {
      sheet.autoResizeColumn(col);
    }

    return ContentService.createTextOutput(JSON.stringify({
      success: true,
      message: "Registro añadido exitosamente en Google Sheets",
      row: lastRow
    })).setMimeType(ContentService.MimeType.JSON);

  } catch (err) {
    return ContentService.createTextOutput(JSON.stringify({
      success: false,
      error: err.toString()
    })).setMimeType(ContentService.MimeType.JSON);

  } finally {
    lock.releaseLock();
  }
}

// Función para probar localmente desde el editor de Apps Script
function testScript() {
  var dummyPayload = {
    postData: {
      contents: JSON.stringify({
        parentName: "María Pérez",
        whatsapp: "8095551234",
        studentName: "Lucas Pérez",
        age: "5 años",
        birthDate: "2021-03-15",
        uniformSize: "Talla 6",
        isFirstTime: "Sí",
        hasCondition: "No",
        conditionDetails: "Ninguna",
        referralSource: "Instagram"
      })
    }
  };

  var res = doPost(dummyPayload);
  Logger.log(res.getContent());
}
