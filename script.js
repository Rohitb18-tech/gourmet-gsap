document.addEventListener('DOMContentLoaded', () => {
  gsap.registerPlugin(ScrollTrigger);

  // Hero Animation
  gsap.from('.hero-content h2', { opacity: 0, y: -50, duration: 1, ease: 'power3.out' });
  gsap.from('.hero-content p', { opacity: 0, y: 50, duration: 1, ease: 'power3.out', delay: 0.2 });

  // About Image Animation
  gsap.from('.about-img', {
    scrollTrigger: {
      trigger: '.about-img',
      start: 'top 80%',
      toggleActions: 'play none none none'
    },
    opacity: 0,
    x: -100,
    duration: 1
  });

  // Menu Cards Animation
  gsap.utils.toArray('.service-card').forEach((card, i) => {
    gsap.from(card, {
      scrollTrigger: {
        trigger: card,
        start: 'top 85%',
        toggleActions: 'play none none none'
      },
      opacity: 0,
      y: 50,
      duration: 1,
      delay: i * 0.2,
      ease: 'power3.out'
    });

    // Tilt Animation on Hover
    card.addEventListener('mouseenter', () => {
      gsap.to(card, { rotateX: 5, rotateY: 5, scale: 1.05, duration: 0.3 });
    });
    card.addEventListener('mouseleave', () => {
      gsap.to(card, { rotateX: 0, rotateY: 0, scale: 1, duration: 0.3 });
    });
  });

  // Featured Dishes Animation
  gsap.utils.toArray('.project-gallery img').forEach((img, i) => {
    gsap.from(img, {
      scrollTrigger: {
        trigger: img,
        start: 'top 85%',
        toggleActions: 'play none none none'
      },
      opacity: 0,
      y: 50,
      scale: 0.9,
      duration: 1,
      delay: i * 0.2,
      ease: 'power3.out'
    });

    // Tilt + scale hover
    img.addEventListener('mouseenter', () => {
      gsap.to(img, { scale: 1.05, rotate: 1, duration: 0.3 });
    });
    img.addEventListener('mouseleave', () => {
      gsap.to(img, { scale: 1, rotate: 0, duration: 0.3 });
    });
  });

  // Contact Form Animation
  gsap.from('#contact-form', {
    scrollTrigger: {
      trigger: '#contact-form',
      start: 'top 80%',
      toggleActions: 'play none none none'
    },
    opacity: 0,
    y: 50,
    duration: 1
  });

  document.getElementById('contact-form').addEventListener('submit', (e) => {
    e.preventDefault();
    gsap.to('#contact-form', { scale: 1.05, duration: 0.2, yoyo: true, repeat: 1 });
    setTimeout(() => {
      alert('Thank you! Your message has been sent.');
      e.target.reset();
    }, 400);
  });
});
