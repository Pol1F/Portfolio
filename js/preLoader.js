function initPreLoader() {
  let pageLoaded = false;
  let beforeDone = false;
  let afterStarted = false; //empeche que ca se lance 2 fois

  function startLoaderAfterIfReady() {
    if (pageLoaded && beforeDone && !afterStarted) {
      afterStarted = true;
      tlLoaderAfter.play();
    }
  }

  const tlLoaderBefore = gsap.timeline({
    delay: 1,
    onComplete: () => {
      beforeDone = true;
      startLoaderAfterIfReady();
    },
  });

  const tlLoaderAfter = gsap.timeline({
    paused: true,
    onComplete: () => {
      document.querySelector(".pre-loader").classList.add("hidden");
    },
  });

  gsap.set("#bar1, #bar3, #bar5, #bar7, #bar9", { yPercent: -100 });
  gsap.set("#bar2, #bar4, #bar6, #bar8, #bar10", { yPercent: 100 });

  const bars1 = gsap.utils.toArray([
    "#bar5",
    "#bar9",
    "#bar3",
    "#bar7",
    "#bar1",
  ]);
  const bars2 = gsap.utils.toArray([
    "#bar10",
    "#bar4",
    "#bar8",
    "#bar2",
    "#bar6",
  ]);

  function updateText(text) {
    document.querySelector("#bar1 p").innerText = text;
  }

  function changeBackground() {
    document.querySelector(".pre-loader__container").style.background = "none";
  }

  const steps = [
    { text: "20", value: 80 },
    { text: "40", value: 60 },
    { text: "60", value: 40 },
    { text: "80", value: 20 },
  ];

  steps.forEach(({ text, value, pause }) => {
    tlLoaderBefore
      .to("#bar1, #bar3, #bar5", {
        yPercent: -value,
        duration: 0.3,
        ease: "power1.out",
        onStart: () => updateText(text),
      })
      .to(
        "#bar2, #bar4",
        {
          yPercent: value,
          duration: 0.3,
          ease: "power1.out",
        },
        "<",
      );
  });

  tlLoaderAfter
    .to("#bar1, #bar3, #bar5", {
      yPercent: 0,
      duration: 0.3,
      ease: "power1.out",
      onStart: () => updateText("100"),
    })
    .to(
      "#bar2, #bar4",
      {
        yPercent: 0,
        duration: 0.3,
        ease: "power1.out",
      },
      "<",
    )
    .to("#bar7, #bar9", {
      yPercent: 0,
      duration: 1,
      ease: "bounce.out",
    })
    .to(
      "#bar6, #bar8, #bar10",
      {
        yPercent: 0,
        duration: 1,
        ease: "bounce.out",
      },
      "<",
    )
    .call(() => changeBackground())
    .to(bars1, {
      delay: 0.2,
      yPercent: -100,
      stagger: 0.1,
      ease: "power1.out",
    })
    .to(
      bars2,
      {
        yPercent: 100,
        stagger: 0.1,
        ease: "power1.out",
      },
      "<",
    );

  window.addEventListener("load", () => {
    pageLoaded = true;
    startLoaderAfterIfReady();
  });
}

export { initPreLoader };
