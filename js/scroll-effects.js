gsap.registerPlugin(ScrollTrigger);

gsap.to(".hero-gradient, .hero-nav, .hero-text-overlay", {
    opacity: 0,
    scrollTrigger: {
        trigger: "#hero",
        start: "top top",
        end: "20% top",
        scrub: true,
        markers: true
    }
});
gsap.to(".about-content", {
    opacity: 1,
    x: 0,
    scrollTrigger: {
        trigger: "#hero",
        start: "17% top",
        end: "40% top",
        scrub: true,
        markers:true
    }
});

gsap.to(".customize-content", {
    opacity: 1,
    x: 0,
    scrollTrigger: {
        trigger: "#hero",
        start: "17% top",
        end: "40% top",
        scrub: true
    }
});