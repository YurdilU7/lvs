document.addEventListener("DOMContentLoaded", function () {
  const menuBtn = document.getElementById("menuBtn");
  const navMenu = document.getElementById("navMenu");

  if (menuBtn && navMenu) {
    menuBtn.addEventListener("click", function () {
      menuBtn.classList.toggle("active");
      navMenu.classList.toggle("active");
    });
  }
});
