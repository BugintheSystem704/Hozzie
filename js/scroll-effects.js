gsap.registerPlugin(ScrollTrigger);


gsap.to(".hero-gradient, .hero-nav, .hero-text-overlay", {
    opacity: 0,
    scrollTrigger: {
        trigger: "#hero",
        start: "top top",
        end: "25% top",
        scrub: true,
        markers: true
    }
});