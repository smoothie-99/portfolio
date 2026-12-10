"use strict";
const home = document.getElementById("home");
const ids = ["assessment", "iam", "application"];
const details = ids.map(id => document.getElementById(id));
const links = Array.from(document.querySelectorAll(".project-link"));
let previous = null;
function render(moveFocus) {
  const hash = location.hash.slice(1);
  // Allow the native skip link to reach the main landmark.
  if (hash === "main") return;
  const selected = ids.indexOf(hash);
  home.hidden = selected !== -1;
  details.forEach((section, i) => { section.hidden = i !== selected; });
  document.title = selected === -1
    ? "Engineering Portfolio | Backend & Security"
    : details[selected].querySelector("h1").textContent + " | Engineering Portfolio";
  if (moveFocus && ["", "home", ...ids].includes(hash)) {
    window.scrollTo(0, 0);
    if (selected !== -1) {
      details[selected].querySelector("h1").focus({preventScroll: true});
    } else if (previous !== null) {
      links[previous].focus({preventScroll: true});
    } else {
      document.getElementById("intro-title").focus({preventScroll: true});
    }
  }
  previous = selected === -1 ? null : selected;
}
window.addEventListener("hashchange", () => render(true));
links.forEach(link => {
  link.addEventListener("keydown", event => {
    if (event.key === " ") { event.preventDefault(); link.click(); }
  });
});
render(false);
