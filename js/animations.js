"use strict";
gsap.registerPlugin(ScrollTrigger);

const motion = gsap.matchMedia();
motion.add("(prefers-reduced-motion: no-preference)", () => {
  gsap.from(".hero-text > .eyebrow, h1 > *, .hero-sub, .hero-text .actions, .proof", {
    opacity: 0, y: 18, stagger: .075, duration: .7, ease: "power3.out", clearProps: "opacity,transform"
  });
  gsap.from(".hero-photo img", { scale: 1.035, duration: 2.4, ease: "power2.out" });
  $$("[data-reveal], [data-stagger]").forEach(group => {
    const stagger = group.hasAttribute("data-stagger");
    gsap.from(stagger ? group.children : group, {
      y: 22, opacity: 0, duration: .65, stagger: stagger ? .085 : 0,
      ease: "power2.out", clearProps: "opacity,transform",
      scrollTrigger: {trigger: group, start: "top 94%", once: true}
    });
  });
  const values = $$("[data-number]").map(el => {
    const final = Number(el.textContent.replace(",", "."));
    return {el, final, value: final === 2006 ? 1998 : 0};
  });
  const draw = item => item.el.textContent = item.value.toFixed(item.final % 1 ? 1 : 0).replace(".", ",");
  values.forEach(item => {
    gsap.to(item, {
      value: item.final, duration: 1.25, ease: "power3.out", onUpdate: () => draw(item),
      scrollTrigger: {trigger: ".numbers", start: "top 90%", once: true}
    });
  });
  return () => values.forEach(item => draw({...item, value: item.final}));
});

motion.add("(min-width: 960px) and (prefers-reduced-motion: no-preference)", () => {
  gsap.to(".hero-photo", {
    yPercent: 5, ease: "none",
    scrollTrigger: {trigger: ".hero", start: "top top", end: "bottom top", scrub: true}
  });
  gsap.to(".campaign > img", {
    yPercent: 7, ease: "none",
    scrollTrigger: {trigger: ".campaign", start: "top bottom", end: "bottom top", scrub: true}
  });
});