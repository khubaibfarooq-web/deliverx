// Wait until DOM is ready
document.addEventListener("DOMContentLoaded", () => {
  // -------------------------------
  // Reusable constants
  // -------------------------------
  const revealStart = "top 80%";
  const smoothEase = "power3.out";
  const bounceEase = "back.out(1.7)";
  const drawerBtn = $(".drawer-btn");
  const sideDrawer = $(".side-drawer");

  // -------------------------------
  // Side Drawer animation
  // -------------------------------
  drawerBtn.on("click", function () {
    $(this).toggleClass("active");
    sideDrawer.toggleClass("active");
    $("body").toggleClass("no-scroll");

    if (sideDrawer.hasClass("active")) {
      ScrollTrigger.getAll().forEach((st) => st.disable());
    } else {
      ScrollTrigger.getAll().forEach((st) => st.enable());
    }
  });

  // -------------------------------
  // Header scroll animation
  // -------------------------------
  let headerTween = gsap.to(".custom-header", {
    y: -120,
    duration: 0.8,
    ease: "power3.inOut",
    paused: true,
  });

  ScrollTrigger.create({
    start: "top top",
    end: "bottom bottom",
    onUpdate: (self) => {
      self.direction === 1 ? headerTween.play() : headerTween.reverse();
    },
  });

  // Header load-in animation
  gsap.from(".custom-header .wrapper", {
    y: -100,
    opacity: 0,
    duration: 1.2,
    ease: smoothEase,
    delay: 0.2,
  });

  // -------------------------------
  // Hero floating images scroll animations
  // -------------------------------
  gsap.utils.toArray([".img-primary", ".img-secondary"]).forEach((img, i) => {
    gsap.fromTo(
      img,
      { y: i === 0 ? -40 : 40 },
      {
        y: i === 0 ? 40 : -40,
        ease: "power1.inOut",
        scrollTrigger: {
          trigger: ".hero-area",
          start: "top bottom",
          end: "bottom top",
          scrub: 4,
        },
      }
    );
  });

  // Hero timeline (text + images)
  let heroTL = gsap.timeline({
    scrollTrigger: {
      trigger: ".hero-area",
      start: "top 80%",
      once: true,
    },
    defaults: { opacity: 0, ease: smoothEase },
  });

  heroTL
    .from(".hero-text > *", { y: 40, duration: 1, stagger: 0.28 })
    .from(
      ".hero-img-area > img",
      { scale: 0.8, duration: 0.6, ease: bounceEase },
      "-=0.8"
    )
    .from(
      ".img-primary",
      { scale: 0.8, duration: 0.6, ease: bounceEase },
      "-=0.1"
    )
    .from(
      ".img-secondary",
      { scale: 0.8, duration: 0.6, ease: bounceEase },
      "-=0.2"
    );

  // -------------------------------
  // Counter boxes animation
  // -------------------------------
  gsap
    .timeline({
      scrollTrigger: {
        trigger: ".counter-grid",
        start: revealStart,
        once: true,
      },
      defaults: { y: 40, opacity: 0, duration: 0.8, ease: smoothEase },
    })
    .from(".counter-box", { stagger: 0.1 });

  // -------------------------------
  // About Us images animation
  // -------------------------------
  gsap.utils.toArray("#about-us .image-wrapper").forEach((img, i) => {
    gsap.from(img, {
      scale: 0.85,
      opacity: 0,
      duration: 0.8,
      ease: bounceEase,
      delay: i * 0.3,
      scrollTrigger: { trigger: img, start: revealStart, once: true },
    });
  });

  // -------------------------------
  // Journey cards animation
  // -------------------------------
  gsap.utils.toArray(".our-journey .card-sm").forEach((card, i) => {
    gsap.from(card, {
      scale: 0.8,
      opacity: 0,
      duration: 0.8,
      ease: bounceEase,
      delay: i * 0.25,
      scrollTrigger: {
        trigger: card,
        start: "top 65%",
        toggleActions: "play none none none",
      },
    });
  });

  // -------------------------------
  // Partners section animation
  // -------------------------------
  gsap
    .timeline({
      scrollTrigger: { trigger: "#our-partners", start: "top 20%", once: true },
    })
    .from("#our-partners .partners-box img", {
      scale: 0.5,
      opacity: 0,
      duration: 0.6,
      ease: bounceEase,
      stagger: 0.3,
    });

  // -------------------------------
  // Press section animation
  // -------------------------------
  gsap
    .timeline({
      scrollTrigger: { trigger: "#press-news", start: "top 20%", once: true },
    })
    .from("#press-news .press-wrapper", {
      scale: 0.5,
      opacity: 0,
      duration: 0.6,
    });

  // -------------------------------
  // Footer  animation
  // -------------------------------
  gsap.from("#footer", {
    opacity: 0,
    duration: 2,
    ease: "power2.out",
    scrollTrigger: {
      trigger: "#footer",
      start: "top 45%",
      once: true,
    },
  });
});
