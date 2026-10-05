/**
 * Script de integración de Google Sheets para Boga Swim Academy
 * 
 * Funciones incluidas:
 * 1. doPost(e): Webhook que recibe y añade cada registro automáticamente desde la web.
 * 2. limpiarYFormatearHoja(): Función de 1 clic para borrar registros de prueba y ensanchar
 *    todas las columnas de modo que todos los títulos se lean completos y sin cortes.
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
      configurarCabecerasYAnchos(sheet);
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
    newRowRange.setWrapStrategy(SpreadsheetApp.WrapStrategy.WRAP);
    sheet.setRowHeight(lastRow, 32);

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

/**
 * Función para aplicar formato oficial, títulos en azul corporativo y anchos generosos
 */
function configurarCabecerasYAnchos(sheet) {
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
  
  var headerRange = sheet.getRange(1, 1, 1, headers.length);
  headerRange.setValues([headers]);
  headerRange.setBackground("#124285"); // Azul primario oficial Boga
  headerRange.setFontColor("#FFFFFF");
  headerRange.setFontWeight("bold");
  headerRange.setHorizontalAlignment("center");
  headerRange.setVerticalAlignment("middle");
  headerRange.setWrapStrategy(SpreadsheetApp.WrapStrategy.WRAP); // Ajuste de texto para no cortar palabras
  sheet.setRowHeight(1, 46);
  sheet.setFrozenRows(1);

  // Anchos generosos para que NINGÚN título quede cortado
  var columnWidths = [170, 200, 175, 190, 100, 160, 145, 195, 185, 230, 190];
  for (var i = 0; i < columnWidths.length; i++) {
    sheet.setColumnWidth(i + 1, columnWidths[i]);
  }
}

/**
 * Función de mantenimiento de 1 clic:
 * Borra las filas de prueba y ajusta automáticamente todos los anchos de columna
 */
function limpiarYFormatearHoja() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getActiveSheet();
  
  // 1. Eliminar filas de prueba (de la fila 2 en adelante)
  var lastRow = sheet.getLastRow();
  if (lastRow > 1) {
    sheet.deleteRows(2, lastRow - 1);
  }
  
  // 2. Reconfigurar cabeceras con formato impecable y anchos visibles
  configurarCabecerasYAnchos(sheet);
}

/**
 * Menú personalizado en Google Sheets
 * Se muestra automáticamente en la barra superior al abrir la hoja de cálculo
 */
function onOpen() {
  try {
    SpreadsheetApp.getUi()
      .createMenu("Boga Swim Academy")
      .addItem("Ajustar anchos y formato de títulos", "ajustarTitulosMenu")
      .addItem("Borrar registros de prueba y formatear", "limpiarYFormatearHoja")
      .addToUi();
  } catch (e) {
    // Modo headless / webhook
  }
}

function ajustarTitulosMenu() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getActiveSheet();
  configurarCabecerasYAnchos(sheet);
}
