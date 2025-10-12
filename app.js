function calculateNotes() {
  var salary = document.getElementById("salaryInput").value;
  var resultBox = document.getElementById("result");

  if (!salary || salary <= 0) {
    resultBox.innerHTML = "<b>Please enter a valid amount.</b>";
    return;
  }

  var output = "";

  // 1000 notes
  var thousandCal = parseInt(salary / 1000);
  output += "1000 notes: " + thousandCal + " = " + (thousandCal * 1000) + "<br>";
  var leftthousad = salary % 1000;

  // 500 notes
  var fivehund = parseInt(leftthousad / 500);
  output += "500 notes: " + fivehund + " = " + (fivehund * 500) + "<br>";
  var fivehleft = leftthousad % 500;

  // 100 notes
  var hund = parseInt(fivehleft / 100);
  output += "100 notes: " + hund + " = " + (hund * 100) + "<br>";
  var hundleft = fivehleft % 100;

  // 50 notes
  var fifty = parseInt(hundleft / 50);
  output += "50 notes: " + fifty + " = " + (fifty * 50) + "<br>";
  var fiftyleft = hundleft % 50;

  // 10 notes
  var ten = parseInt(fiftyleft / 10);
  output += "10 notes: " + ten + " = " + (ten * 10) + "<br>";

  resultBox.innerHTML = output;
}
