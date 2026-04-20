const ph = document.querySelector("#ph-2");
const spacePh = ph.getBoundingClientRect();

const corner = document.querySelector(".a-propos__part1-corner");

console.log(corner);

corner.style.width = spacePh.width + "px";
corner.style.height = spacePh.height + "px";
corner.style.left = spacePh.left + "px";
corner.style.top = spacePh.top + "px";
