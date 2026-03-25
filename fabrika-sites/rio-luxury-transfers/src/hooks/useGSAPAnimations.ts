import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export const useGSAPAnimations = () => {
  useEffect(() => {
    // Hero entrance
    gsap.set('.hero-word', { y: 60, opacity: 0 });
    gsap.set('.hero-subtitle', { y: 30, opacity: 0 });
    gsap.set('.hero-cta', { y: 30, opacity: 0 });
    gsap.set('.hero-logo span', { scale: 0, opacity: 0 });

    const tl = gsap.timeline({ delay: 0.3 });
    tl.to('.hero-logo span', {
      opacity: 1, scale: 1, duration: 0.8, ease: 'elastic.out(1, 0.5)',
    })
    .to('.hero-word', {
      opacity: 1, y: 0, duration: 0.6, stagger: 0.15, ease: 'power3.out',
    }, '-=0.3')
    .to('.hero-subtitle', {
      opacity: 1, y: 0, duration: 0.5, ease: 'power2.out',
    }, '-=0.2')
    .to('.hero-cta', {
      opacity: 1, y: 0, duration: 0.5, ease: 'power2.out',
    }, '-=0.2');

    // Scroll-triggered generic fade-in — more dramatic
    gsap.utils.toArray('.gsap-fade').forEach((el: any) => {
      gsap.fromTo(el, { y: 60, opacity: 0 }, {
        y: 0, opacity: 1, duration: 0.8, ease: 'power3.out',
        scrollTrigger: { trigger: el, start: 'top 88%', toggleActions: 'play none none none' }
      });
    });

    // Service cards — stagger with scale
    gsap.utils.toArray('.service-card').forEach((el: any, i: number) => {
      gsap.fromTo(el, { y: 80, opacity: 0, scale: 0.9, rotateX: 10 }, {
        y: 0, opacity: 1, scale: 1, rotateX: 0, duration: 0.7, delay: i * 0.1,
        ease: 'power3.out',
        scrollTrigger: { trigger: el, start: 'top 90%', toggleActions: 'play none none none' }
      });
    });

    // Service card hover
    document.querySelectorAll('.service-card').forEach(card => {
      card.addEventListener('mouseenter', () => {
        gsap.to(card, { y: -8, scale: 1.02, duration: 0.3, ease: 'power2.out' });
      });
      card.addEventListener('mouseleave', () => {
        gsap.to(card, { y: 0, scale: 1, duration: 0.3, ease: 'power2.out' });
      });
    });

    // Gallery photos — reveal with stagger
    gsap.utils.toArray('.polaroid-card').forEach((el: any, i: number) => {
      gsap.fromTo(el, { scale: 0.85, opacity: 0, y: 50 }, {
        scale: 1, opacity: 1, y: 0, duration: 0.7, delay: i * 0.08,
        ease: 'power3.out',
        scrollTrigger: { trigger: el, start: 'top 92%', toggleActions: 'play none none none' }
      });
    });

    // Step cards — dramatic stagger with slide up
    gsap.utils.toArray('.step-card').forEach((el: any, i: number) => {
      gsap.fromTo(el, { y: 100, opacity: 0, scale: 0.9 }, {
        y: 0, opacity: 1, scale: 1, duration: 0.8, delay: i * 0.2,
        ease: 'power3.out',
        scrollTrigger: { trigger: el, start: 'top 88%', toggleActions: 'play none none none' }
      });
    });

    // Process line draw
    gsap.utils.toArray('.process-line').forEach((el: any) => {
      gsap.fromTo(el, { scaleX: 0 }, {
        scaleX: 1, duration: 1.2, ease: 'power2.inOut',
        scrollTrigger: { trigger: el, start: 'top 85%', toggleActions: 'play none none none' }
      });
    });

    // Fleet cards
    gsap.utils.toArray('.fleet-card-left').forEach((el: any) => {
      gsap.fromTo(el, { x: -120, opacity: 0 }, {
        x: 0, opacity: 1, duration: 0.9, ease: 'power3.out',
        scrollTrigger: { trigger: el, start: 'top 85%', toggleActions: 'play none none none' }
      });
    });
    gsap.utils.toArray('.fleet-card-right').forEach((el: any) => {
      gsap.fromTo(el, { x: 120, opacity: 0 }, {
        x: 0, opacity: 1, duration: 0.9, ease: 'power3.out',
        scrollTrigger: { trigger: el, start: 'top 85%', toggleActions: 'play none none none' }
      });
    });

    // Fleet badge pulse
    gsap.to('.fleet-badge', {
      scale: 1.06, duration: 0.8, repeat: -1, yoyo: true, ease: 'power1.inOut',
    });

    // Fleet card hover
    document.querySelectorAll('.fleet-card').forEach(card => {
      card.addEventListener('mouseenter', () => {
        gsap.to(card, { y: -10, duration: 0.3, ease: 'power2.out' });
      });
      card.addEventListener('mouseleave', () => {
        gsap.to(card, { y: 0, duration: 0.3, ease: 'power2.out' });
      });
    });

    // Destination cards with clip-path
    gsap.utils.toArray('.dest-card').forEach((el: any, i: number) => {
      gsap.fromTo(el, { y: 80, opacity: 0, clipPath: 'inset(100% 0 0 0)' }, {
        y: 0, opacity: 1, clipPath: 'inset(0% 0 0 0)', duration: 0.8, delay: i * 0.12,
        ease: 'power3.out',
        scrollTrigger: { trigger: el, start: 'top 90%', toggleActions: 'play none none none' }
      });
    });

    // Differential items — stagger with scale
    gsap.utils.toArray('.diff-item').forEach((el: any, i: number) => {
      gsap.fromTo(el, { y: 60, opacity: 0, scale: 0.9 }, {
        y: 0, opacity: 1, scale: 1, duration: 0.7, delay: i * 0.1,
        ease: 'power3.out',
        scrollTrigger: { trigger: el, start: 'top 90%', toggleActions: 'play none none none' }
      });
    });

    // Diff item hover
    document.querySelectorAll('.diff-item').forEach(card => {
      card.addEventListener('mouseenter', () => {
        gsap.to(card, { y: -6, scale: 1.03, duration: 0.3, ease: 'power2.out' });
      });
      card.addEventListener('mouseleave', () => {
        gsap.to(card, { y: 0, scale: 1, duration: 0.3, ease: 'power2.out' });
      });
    });

    // Testimonial cards
    gsap.utils.toArray('.testimonial-card').forEach((el: any, i: number) => {
      gsap.fromTo(el, { y: 60, opacity: 0, scale: 0.95 }, {
        y: 0, opacity: 1, scale: 1, duration: 0.7, delay: i * 0.15,
        ease: 'power3.out',
        scrollTrigger: { trigger: el, start: 'top 90%', toggleActions: 'play none none none' }
      });
    });

    // Counter animation — numbers count up on scroll
    gsap.utils.toArray('.counter-number').forEach((el: any) => {
      const target = parseInt(el.dataset.target);
      gsap.fromTo(el, { innerText: 0 }, {
        innerText: target, duration: 2.5, ease: 'power2.out',
        snap: { innerText: 1 },
        scrollTrigger: { trigger: el, start: 'top 90%', toggleActions: 'play none none none' }
      });
    });

    // Counter items fade-in with stagger
    gsap.utils.toArray('.counter-item').forEach((el: any, i: number) => {
      gsap.fromTo(el, { y: 40, opacity: 0, scale: 0.9 }, {
        y: 0, opacity: 1, scale: 1, duration: 0.6, delay: i * 0.12,
        ease: 'power3.out',
        scrollTrigger: { trigger: el, start: 'top 92%', toggleActions: 'play none none none' }
      });
    });

    // CTA pulse
    gsap.to('.cta-pulse', {
      scale: 1.05, duration: 0.8, repeat: -1, yoyo: true, ease: 'power1.inOut',
    });

    // Wave animation
    gsap.utils.toArray('.wave-svg').forEach((el: any) => {
      gsap.to(el, { x: '-50%', duration: 8, repeat: -1, ease: 'none' });
    });

    // Parallax gold decorative elements
    gsap.utils.toArray('.section-title').forEach((el: any) => {
      gsap.fromTo(el, { y: 30, opacity: 0 }, {
        y: 0, opacity: 1, duration: 0.8, ease: 'power3.out',
        scrollTrigger: { trigger: el, start: 'top 90%', toggleActions: 'play none none none' }
      });
    });

    return () => {
      ScrollTrigger.getAll().forEach(t => t.kill());
    };
  }, []);
};
