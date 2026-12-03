let goals = 0;
document.getElementById("goalButton").addEventListener("click", function () {
  goals = goals + 1;
  document.getElementById("goals").textContent = goals;
});
document.getElementById("resetButton").addEventListener("click", function () {
  goals = 0;
  document.getElementById("goals").textContent = goals;
});
document.getElementById("themeButton").addEventListener("click", function () {
  const darkMode = document.body.classList.toggle("dark-mode");
  this.textContent = darkMode ? "Ljós stilling" : "Dökk stilling";
});