function doPost(e) {
  var s = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
  var d = JSON.parse(e.postData.contents);
  var h = ["Timestamp","Company Name","Contact Person Name","Designation","Industry Type","Company Location","Mobile Number","Email ID","Current Software ERP","Major Business Challenges"];
  if (s.getLastRow() === 0) s.appendRow(h);
  s.appendRow(h.map(function(k){ return d[k] || ""; }));
  return ContentService.createTextOutput("ok");
}
