gsap.registerPlugin(ScrollTrigger, ScrollSmoother, SplitText);

function initAnimations() {
  ScrollTrigger.getAll().forEach((t) => t.kill());
  ScrollSmoother.get()?.kill();

  const hero = document.querySelector(".hero");
  const base = document.querySelector(".hero__img");
  const ph1 = document.querySelector("#ph-1");
  const ph2 = document.querySelector("#ph-2");
  const ph3 = document.querySelector("#ph-3");
  const aPropos = document.querySelector(".a-propos");
  const competences = document.querySelector(".competences");
  const projets = document.querySelector(".projets");

  let smoother = ScrollSmoother.create({
    smooth: 2,
    effects: true,
    normalizeScroll: true,
  });

  // ------------------------------------Animation Photo d'identité------------------------------------

  gsap.to(ph1, {
    y: "-50vh",
    scrollTrigger: {
      trigger: hero,
      start: "top top",
      end: "bottom top",
      scrub: true,
      /* markers: true, */
      reverse: false,
    },
  });

  gsap.to(ph2, {
    /* y: cornerRect.top - ph2Rect.top, */
    y: () =>
      hero.getBoundingClientRect().bottom - ph2.getBoundingClientRect().top,
    opacity: 0,
    scrollTrigger: {
      trigger: hero,
      start: "top top",
      end: "bottom top",
      scrub: true,
      invalidateOnRefresh: true,
      /* markers: true, */
      /* onLeave: (self) => {
      self.kill(false);
      gsap.to(ph2, { x: cornerRect.left - ph2Rect.left, duration: 1 });
    }, */
      onLeave: (self) => {
        self.kill(false);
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
      /* markers: true, */
    },
  });

  /* y: () => hero.offsetHeight - base.offsetTop + 100, */

  // ------------------------------------Animation Section À Propos------------------------------------

  const tlAproposTitle = gsap.timeline({
    scrollTrigger: {
      trigger: aPropos,
      start: "top 90%",
      end: "top+=100px top",
      scrub: true,
      /* markers: true, */
    },
  });

  tlAproposTitle
    .fromTo(
      "#a-propos__title",
      { opacity: 0, yPercent: 0 },
      { opacity: 1, yPercent: -60, duration: 0.7 },
    )
    .to("#a-propos__title", { opacity: 0, yPercent: -100, duration: 0.5 });

  const tlApropos = gsap.timeline({
    scrollTrigger: {
      trigger: hero,
      start: "bottom 50%",
      scrub: false,
      /* markers: true, */
    },
  });

  /* let typeSplit = new SplitType("#a-propos__biographie", {
  types: "lines, words, chars",
  tagName: "span",
});

gsap.from("#a-propos__biographie .word", {
  opacity: 0.3,
  duration: 0.9,
  ease: "power4.out",
  stagger: 0.1,
  scrollTrigger: {
    trigger: "#a-propos__biographie",
    start: "top 80%",
    markers: true,
  },
}); */

  const split = new SplitText("#a-propos__biographie", {
    type: "words",
  });

  gsap.from(split.words, {
    opacity: 0.3,
    duration: 1,
    ease: "power4.out",
    stagger: 0.1,
    scrollTrigger: {
      trigger: "#a-propos__biographie",
      start: "top 80%",
      /* markers: true, */
    },
  });

  tlApropos
    .to(".pfp", { opacity: 1, duration: 0.3 })
    .to("#a-propos__biographie", { opacity: 1, duration: 0.3 })
    .to(".a-propos__part1-text :nth-child(1)", { opacity: 1, duration: 0.3 })
    .to(".a-propos__part1-text :nth-child(2)", { opacity: 1, duration: 0.3 })
    .to(".a-propos__part1-text :nth-child(3)", { opacity: 1, duration: 0.3 })
    .to(".a-propos__part1-text :nth-child(4)", { opacity: 1, duration: 0.3 })
    .to(".a-propos__part1-text :nth-child(5)", { opacity: 1, duration: 0.3 })
    .to(".a-propos__part1-corner", {
      "--corner-opacity": 1,
      "--corner-scale": 1,
      duration: 0.7,
    });

  gsap.from("#gsapS1txt1", {
    yPercent: 100,
    opacity: 0,
    duration: 0.5,
    scrollTrigger: {
      trigger: "#gsapS1txt1",
      start: "top 100%",
      /* markers: true, */
    },
  });

  gsap.from("#gsapS1txt2", {
    yPercent: 100,
    opacity: 0,
    duration: 0.5,
    scrollTrigger: {
      trigger: "#gsapS1txt2",
      start: "top 100%",
    },
  });

  gsap.from("#gsapS1txt3", {
    yPercent: 100,
    opacity: 0,
    duration: 0.5,
    scrollTrigger: {
      trigger: "#gsapS1txt3",
      start: "top 100%",
    },
  });

  // ------------------------------------Animation Section Compétences------------------------------------

  const tlCompetencesTitle = gsap.timeline({
    scrollTrigger: {
      trigger: competences,
      start: "top 90%",
      end: "top+=100px top",
      scrub: true,
      /* markers: true, */
    },
  });

  tlCompetencesTitle
    .fromTo(
      "#competences__title",
      { opacity: 0, yPercent: 0 },
      { opacity: 1, yPercent: -60, duration: 0.7 },
    )
    .to("#competences__title", { opacity: 0, yPercent: -100, duration: 0.5 });

  const split2 = new SplitText(".competences-font", {
    type: "words",
    wordsClass: "word",
  });

  gsap.from(".word", {
    x: "100vw",
    transformOrigin: "50% 50% -30px",
    opacity: 0,
    duration: 1,
    ease: "power3",
    stagger: 0.1,
    scrollTrigger: {
      trigger: ".pin-height",
      start: "top 50%",
      end: "bottom bottom",
      scrub: true,
      /* markers: true, */
    },
  });

  ScrollTrigger.create({
    trigger: ".pin-height",
    /* start: () => {
      const el = document.querySelector("#competences__title");
      return "-" + el.offsetHeight / 1.3 + " top";
    }, */
    start: "top top",
    end: "bottom bottom",
    pin: true,
    invalidateOnRefresh: true,
    /* markers: true, */
  });

  // ------------------------------------Animation Section Projets------------------------------------

  const tlProjetsTitle = gsap.timeline({
    scrollTrigger: {
      trigger: projets,
      start: "top 90%",
      end: "top+=100px top",
      scrub: true,
      /* markers: true, */
    },
  });

  tlProjetsTitle
    .fromTo(
      "#projets__title",
      { opacity: 0, yPercent: 0 },
      { opacity: 1, yPercent: -60, duration: 0.7 },
    )
    .to("#projets__title", { opacity: 0, yPercent: -100, duration: 0.5 });

  const container = document.querySelector(".projets__wrapper");

  gsap.to(container, {
    /* x: () => -(container.scrollWidth - window.innerWidth) - window.innerWidth / 2, */
    x: () => -(container.scrollWidth - window.innerWidth) - 32 * 2,
    ease: "none",
    scrollTrigger: {
      trigger: ".projets",
      start: "top top",
      pin: true,
      scrub: 1,
      invalidateOnRefresh: true,
      /* markers: true, */
      /* end: () => "+=" + (container.scrollWidth - window.innerWidth), */
    },
  });

  const tlProjetsShow = gsap.timeline({
    scrollTrigger: {
      trigger: container,
      start: "top 100%",
      end: "bottom top",
      scrub: true,
      markers: true,
    },
  });

  tlProjetsShow
    .fromTo("#pr1", { yPercent: 100 }, { yPercent: 0, duration: 0.7 })
    .fromTo("#pr2", { yPercent: 100 }, { yPercent: 0, duration: 0.7 }, "-=0.4")
    .fromTo("#pr3", { yPercent: 100 }, { yPercent: 0, duration: 0.7 }, "-=0.4");

  const pr1 = document.querySelector("#pr1");

  let isOpen = false;

  function handleClick() {
    isOpen = !isOpen;

    document.body.classList.toggle("no-scroll", isOpen);
    smoother.paused(isOpen);

    gsap.to(pr1, {
      duration: 0.8,
      scale: isOpen ? 10 : 1,
      ease: "power2.inOut",
    });
  }

  pr1.addEventListener("click", handleClick);

  ScrollTrigger.refresh();

  return () => {
    // kill tous les ScrollTrigger
    ScrollTrigger.getAll().forEach((t) => t.kill());

    // kill le smoother
    smoother.kill();

    // revert SplitText
    split.revert();
    split2.revert();

    pr1.removeEventListener("click", handleClick);
  };
}

/* const aProposTitle = document.querySelector("#a-propos__title");
const hero = document.querySelector(".hero");
const space = document.querySelector(".space");

function sectionSpace() {
  const aProposTitleTop = aProposTitle.getBoundingClientRect().top;
  const heroBottom = hero.getBoundingClientRect().bottom;
  console.log(aProposTitleTop - aProposTitle.offsetHeight / 2, heroBottom);

  if (aProposTitleTop - aProposTitle.offsetHeight / 2 <= heroBottom) {
    space.classList.add("is-active");
    space.style.height = aProposTitle.offsetHeight + "px";
  } else {
    space.classList.remove("is-active");
    space.style.height = "0px";
  }
} */

let cleanup;

window.addEventListener("load", () => {
  cleanup = initAnimations();
  /* sectionSpace(); */
});

/* window.addEventListener("resize", () => {
  sectionSpace();
});
 */
window.addEventListener("beforeunload", () => {
  cleanup && cleanup();
});
