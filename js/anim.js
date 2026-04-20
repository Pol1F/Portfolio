gsap.registerPlugin(ScrollTrigger, ScrollSmoother);

let smoother = ScrollSmoother.create({
  smooth: 2,
  effects: true,
  normalizeScroll: true,
});

/* const tlHero = gsap.timeline({
  scrollTrigger: {
    trigger: hero,
    start: "10 top",
    end: "bottom bottom",
    scrub: true,
    markers: true,
  },
});

tlHero.to(ph1, { y: 200 });
tlHero.to(ph2, { y: -150 }, "<");
tlHero.to(ph3, { y: 100 }, "<"); */

const hero = document.querySelector(".hero");
const base = document.querySelector(".hero__img");
const ph1 = document.querySelector("#ph-1");
const ph2 = document.querySelector("#ph-2");
const ph3 = document.querySelector("#ph-3");

// Retourne un objet contenant des valeurs sur la position de l'element par rapport au viewport
const spacePh2 = ph2.getBoundingClientRect();

gsap.to(ph1, {
  y: "-50vh",
  scrollTrigger: {
    trigger: hero,
    start: "top top",
    end: "bottom top",
    scrub: true,
    markers: true,
    reverse: false,
  },
});

gsap.to(ph2, {
  y: () => hero.offsetHeight - spacePh2.top,
  scrollTrigger: {
    trigger: hero,
    start: "top top",
    end: "bottom top",
    scrub: true,
    markers: true,
    onLeave: (self) => {
      self.kill(false);
      gsap.to(ph2, { x: -spacePh2.left + 32, duration: 1 });
    },
  },
});

gsap.to(ph3, {
  y: "-20vh",
  scrollTrigger: {
    trigger: hero,
    start: "top top",
    end: "bottom top",
    scrub: true,
    markers: true,
  },
});

/* y: () => hero.offsetHeight - base.offsetTop + 100, */
