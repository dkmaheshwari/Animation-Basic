window.onload = function () {
  const tl = gsap.timeline();

  function revealShoe(shoePrefix) {
    const back = `#${shoePrefix}-back`;
    const mid = `#${shoePrefix}-mid`;
    const front = `#${shoePrefix}-front`;
    const allLayers = `${back}, ${mid}, ${front}`;

    tl.to(back, {
      opacity: 0.3,
      scale: 1.4,
      duration: 0.5,
      ease: "power2.out",
    });
    tl.to(
      mid,
      { opacity: 0.6, scale: 1.2, duration: 0.5, ease: "power2.out" },
      "-=0.3"
    );
    tl.to(
      front,
      { opacity: 1, scale: 1, duration: 0.5, ease: "power2.out" },
      "-=0.3"
    );

    tl.to(allLayers, { opacity: 0, duration: 0.4, delay: 0.8 });
  }

  revealShoe("shoe1");
  revealShoe("shoe2");
  revealShoe("shoe3");
  revealShoe("shoe4");

  tl.to("#logo", {
    top: "50%",
    left: "50%",
    xPercent: -50,
    yPercent: -50,
    scale: 1.2,
    duration: 1,
    ease: "power2.inOut",
  });
};
