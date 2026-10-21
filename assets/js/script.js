'use strict';



// glow that follows the pointer on each tile
const tiles = document.querySelectorAll(".tile");

for (let i = 0; i < tiles.length; i++) {
  tiles[i].addEventListener("pointermove", function (e) {
    const rect = this.getBoundingClientRect();
    this.style.setProperty("--mx", (e.clientX - rect.left) + "px");
    this.style.setProperty("--my", (e.clientY - rect.top) + "px");
  });
}



// copy email button
const copyBtn = document.querySelector("[data-copy-mail]");
const mailText = document.querySelector("[data-mail]");

copyBtn.addEventListener("click", function () {
  navigator.clipboard.writeText(mailText.textContent)
    .then(function () {
      copyBtn.textContent = "Copied ✓";
      setTimeout(function () { copyBtn.textContent = "Copy email"; }, 1600);
    })
    .catch(function () {
      const range = document.createRange();
      range.selectNodeContents(mailText);
      getSelection().removeAllRanges();
      getSelection().addRange(range);
    });
});



// highlight the menu link for the section in view
const navLinks = document.querySelectorAll("[data-nav-link]");
const sections = ["top", "work", "experience", "contact"].map(function (id) { return document.getElementById(id); });

window.addEventListener("scroll", function () {
  let current = 0;
  for (let i = 0; i < sections.length; i++) {
    if (sections[i].getBoundingClientRect().top < 140) current = i;
  }
  for (let i = 0; i < navLinks.length; i++) {
    navLinks[i].classList.toggle("on", i === current);
  }
}, { passive: true });
