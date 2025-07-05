document.addEventListener("DOMContentLoaded", function () {
  const button = document.getElementById("myButton");
  const modal = document.getElementById("customAlert");
  const close = document.getElementById("closeAlert");

  button.addEventListener("click", function () {
    modal.style.display = "flex";
  });

  close.addEventListener("click", function () {
    modal.style.display = "none";
  });
});
