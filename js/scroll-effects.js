gsap.registerPlugin(ScrollTrigger);


ScrollTrigger.create({
    trigger: "#hero",
    start: "top top",
    end: "center top",
    pin: ".hero-pin-wrapper",
    pinSpacing: false
});
gsap.to(".hero-gradient", {
    opacity: 0,
    scrollTrigger: {
        trigger: "#hero",
        start: "top top",
        end: "center top",
        scrub: true,
        markers: true
    }
});
gsap.to(".hero-text-overlay", {
    opacity: 0,
    scrollTrigger: {
        trigger: "#hero",
        start: "top top",
        end: "center top",
        scrub: true,
        markers:true
    }
});