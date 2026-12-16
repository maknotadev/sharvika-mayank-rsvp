/**
 * Sharvika & Mayank Wedding RSVP
 * Bind this Apps Script project to a NEW, PRIVATE Google Sheet.
 */
const RESPONSE_SHEET = "RSVP Responses";
const DASHBOARD_SHEET = "Dashboard";
const HEADERS = ["Timestamp", "Guest Name", "Number of Guests", "Attendance", "Note"];

function doGet() {
  return json_({ ok: true, service: "Sharvika & Mayank RSVP" });
}

function doPost(e) {
  try {
    const p = (e && e.parameter) || {};
    if (p.website) return json_({ ok: true }); // honeypot
    const name = String(p.guestName || "").trim().slice(0, 100);
    const count = Number(p.guestCount);
    const attendance = String(p.attendance || "");
    const note = String(p.reason || "").trim().slice(0, 500);
    if (!name || !Number.isInteger(count) || count < 1 || count > 10 || !["Yes", "No"].includes(attendance)) {
      return json_({ ok: false, error: "Invalid submission" });
    }

    const lock = LockService.getScriptLock();
    lock.waitLock(10000);
    try {
      const ss = SpreadsheetApp.getActiveSpreadsheet();
      let sheet = ss.getSheetByName(RESPONSE_SHEET);
      if (!sheet) sheet = ss.insertSheet(RESPONSE_SHEET);
      if (sheet.getLastRow() === 0) {
        sheet.appendRow(HEADERS);
        sheet.setFrozenRows(1);
        sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight("bold").setBackground("#2f604c").setFontColor("#fff8e9");
      }
      sheet.appendRow([new Date(), name, count, attendance, note]);
      sheet.getRange(sheet.getLastRow(), 1).setNumberFormat("dd mmm yyyy, hh:mm");
      sheet.autoResizeColumns(1, HEADERS.length);
      createOrRefreshDashboard_(ss);
    } finally {
      lock.releaseLock();
    }
    return json_({ ok: true });
  } catch (err) {
    return json_({ ok: false, error: "Unable to save response" });
  }
}

function createOrRefreshDashboard_(ss) {
  let dash = ss.getSheetByName(DASHBOARD_SHEET);
  if (!dash) dash = ss.insertSheet(DASHBOARD_SHEET, 0);
  dash.clear();
  dash.getRange("A1:B1").merge().setValue("SHARVIKA & MAYANK — RSVP DASHBOARD");
  dash.getRange("A1:B1").setFontWeight("bold").setFontSize(14).setBackground("#2f604c").setFontColor("#fff8e9");
  dash.getRange("A3:B6").setValues([["Measure", "Total"], ["Total responses", ""], ["Joyfully yes", ""], ["Regretfully no", ""]]);
  dash.getRange("B4").setFormula(`=COUNTA('${RESPONSE_SHEET}'!B2:B)`);
  dash.getRange("B5").setFormula(`=COUNTIF('${RESPONSE_SHEET}'!D2:D,"Yes")`);
  dash.getRange("B6").setFormula(`=COUNTIF('${RESPONSE_SHEET}'!D2:D,"No")`);
  dash.getRange("A8:B8").setValues([["Guests attending", ""]]);
  dash.getRange("B8").setFormula(`=SUMIF('${RESPONSE_SHEET}'!D2:D,"Yes",'${RESPONSE_SHEET}'!C2:C)`);
  dash.getRange("A3:B3").setFontWeight("bold").setBackground("#e4b33e");
  dash.setColumnWidths(1, 2, 190);
  dash.getRange("A1:B8").setVerticalAlignment("middle");
}

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
