(function ($) {
  "use strict";

  gsap.registerPlugin(ScrollTrigger);

  gsap.utils.toArray(".image-full").forEach((scene) => {
    const imageFrame = scene.querySelector(".image-full__scroll");
    if (!imageFrame) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      gsap.set(imageFrame, { clipPath: "inset(0% 0% 0% 0%)" });
      return;
    }

    gsap.set(imageFrame, { clipPath: "inset(0% 25% 0% 25%)" });
    gsap.timeline({
      scrollTrigger: {
        trigger: scene,
        start: "top top",
        end: () => `+=${Math.round(window.innerHeight * 1.2)}`,
        scrub: 0.6,
        pin: true,
        anticipatePin: 1,
        invalidateOnRefresh: true
      }
    }).to(imageFrame, {
      clipPath: "inset(0% 0% 0% 0%)",
      ease: "none"
    });
  });
})(jQuery);
