let scor = 0
const button = document.getElementById("buttons")
const count = document.getElementById("clicks")
count.textContent = "Clicks: " + scor;

button.addEventListener("click", function () {
  scor++
  count.textContent = "Clicks: " + scor;
});