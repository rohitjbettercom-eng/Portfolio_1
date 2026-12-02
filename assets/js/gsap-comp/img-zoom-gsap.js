(function ($) {
    "use strict";

    if (!window.gsap || !window.ScrollTrigger) return;
    gsap.registerPlugin(ScrollTrigger);

    const section = document.querySelector("#home.hero1");
    const frame = section && section.querySelector(".video-popup");
    const image = frame && frame.querySelector(".title-video");
    if (!section || !frame || !image || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const movingText = section.querySelectorAll(
        ".hero1-content__desc, .hero1-content-time, .hero1-titleArea__title, .hero1-titleArea__title2, .hero1-titleArea__lists, .hero-photo-caption"
    );

    const mm = gsap.matchMedia();
    mm.add("(min-width: 1200px)", () => {
        gsap.set(section, { overflow: "visible" });
        gsap.set(section.querySelector(".video"), { position: "relative", zIndex: 70 });
        gsap.set(frame, { overflow: "visible", borderRadius: 0 });
        gsap.set(image, { maxWidth: "none", objectFit: "cover", objectPosition: "58% 43%", willChange: "transform,width,height,border-radius" });

        const animation = gsap.to(image, {
            scrollTrigger: {
                trigger: ".designer",
                start: "top 70%",
                end: "bottom -20%",
                scrub: true,
                invalidateOnRefresh: true
            },
            x: "-20%",
            y: "1060px",
            scale: 6,
            width: "1900px",
            height: "200px",
            borderRadius: 0,
            paddingLeft: 0,
            ease: "power1.out"
        });

        return () => {
            animation.scrollTrigger && animation.scrollTrigger.kill();
            animation.kill();
            gsap.set([section, section.querySelector(".video"), frame, image], { clearProps: "all" });
        };
    });

    mm.add("(max-width: 1199px)", () => {
        gsap.set(section, { overflow: "visible" });
        gsap.set(section.querySelector(".video"), { position: "relative", zIndex: 70 });
        gsap.set(frame, { display: "block", width: "100%", aspectRatio: "1200 / 410", overflow: "hidden", borderRadius: 0, transformOrigin: "center center", willChange: "width,height,transform,border-radius" });
        gsap.set(image, { display: "block", width: "100%", height: "100%", maxWidth: "none", aspectRatio: "auto", objectFit: "cover", objectPosition: "58% 43%", transform: "none" });

        const frameRect = () => frame.getBoundingClientRect();
        const topBarHeight = () => {
            const header = document.querySelector(".global-header");
            return header ? Math.min(header.getBoundingClientRect().height, 112) : 0;
        };
        const targetHeight = () => Math.max(1, window.innerHeight - topBarHeight());

        const tl = gsap.timeline({
            scrollTrigger: {
                trigger: section,
                start: "top top",
                end: () => "+=" + Math.max(window.innerHeight * 1.15, 760),
                pin: true,
                scrub: 0.7,
                anticipatePin: 1,
                invalidateOnRefresh: true,
                onRefresh: self => {
                    if (self.pinSpacer) self.pinSpacer.style.setProperty("overflow", "visible", "important");
                }
            }
        });
        if (tl.scrollTrigger && tl.scrollTrigger.pinSpacer) {
            tl.scrollTrigger.pinSpacer.style.setProperty("overflow", "visible", "important");
        }

        tl.to(movingText, { autoAlpha: 0, y: -24, duration: 0.24, ease: "none", stagger: 0.015 }, 0.04)
          .to(frame, {
              x: () => {
                  const r = frameRect();
                  return (window.innerWidth - r.width) / 2 - r.left;
              },
              y: () => {
                  const r = frameRect();
                  const top = topBarHeight();
                  return top + (targetHeight() - r.height) / 2 - r.top;
              },
              width: () => window.innerWidth,
              height: targetHeight,
              borderRadius: 0,
              duration: 0.96,
              ease: "none"
          }, 0.02);

        const refresh = () => ScrollTrigger.refresh();
        window.addEventListener("load", refresh, { once: true });
        return () => {
            window.removeEventListener("load", refresh);
            tl.scrollTrigger && tl.scrollTrigger.kill();
            tl.kill();
            gsap.set([section, section.querySelector(".video"), frame, image, movingText], { clearProps: "all" });
        };
    });
})(jQuery);
