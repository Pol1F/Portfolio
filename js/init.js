import { initPreLoader } from "./preLoader.js";
import { initAnimations } from "./anim.js";

let cleanupAnimations;

function resetScrollPosition() {
  window.scrollTo(0, 0);
  document.documentElement.scrollTop = 0;
  document.body.scrollTop = 0;
}

if ("scrollRestoration" in history) {
  history.scrollRestoration = "manual";
}

document.addEventListener("DOMContentLoaded", () => {
  resetScrollPosition();
  initPreLoader();
});

window.addEventListener("load", () => {
  resetScrollPosition();
  cleanupAnimations = initAnimations();
  requestAnimationFrame(() => {
    resetScrollPosition();
  });
});

window.addEventListener("beforeunload", () => {
  resetScrollPosition();
  cleanupAnimations && cleanupAnimations();
});

window.addEventListener("pageshow", () => {
  resetScrollPosition();
});
