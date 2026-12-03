// Function 1: change the page background colour (pastel buttons in the navbar)
function changeColor(color) {
  document.body.style.backgroundColor = color;
}

// Function 2: show or hide the output of a SQL query
function toggleOutput(id) {
  var box = document.getElementById(id);
  if (box.style.display == "block") {
    box.style.display = "none";
  } else {
    box.style.display = "block";
  }
}

// Function 3: search the hospital table while typing
function searchHospital() {
  var text = document.getElementById("search").value.toLowerCase();
  var rows = document.getElementById("hospBody").getElementsByTagName("tr");
  for (var i = 0; i < rows.length; i++) {
    var rowText = rows[i].textContent.toLowerCase();
    if (rowText.indexOf(text) > -1) {
      rows[i].style.display = "";
    } else {
      rows[i].style.display = "none";
    }
  }
}
