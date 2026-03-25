import React, { useEffect, useRef, useState } from "react";

import client1 from "@/assets/clients/client-1.png";
import client2 from "@/assets/clients/client-2.png";
import client3 from "@/assets/clients/client-3.png";
import client4 from "@/assets/clients/client-4.png";
import client5 from "@/assets/clients/client-5.png";
import client6 from "@/assets/clients/client-6.png";
import client7 from "@/assets/clients/client-7.png";
import exec1 from "@/assets/fleet/exec-1.png";
import exec2 from "@/assets/fleet/exec-2.png";
import exec3 from "@/assets/fleet/exec-3.png";
import exec4 from "@/assets/fleet/exec-4.png";
import fam1 from "@/assets/fleet/fam-1.png";
import fam2 from "@/assets/fleet/fam-2.png";
import fam3 from "@/assets/fleet/fam-3.png";
import fam4 from "@/assets/fleet/fam-4.png";
import heroBg from "@/assets/logo.png";
import destination1 from "@/assets/destinations/rio-janeiro.jpg";
import destination2 from "@/assets/destinations/buzios.jpg";
import destination3 from "@/assets/destinations/arraial-cabo.jpg";
import destination4 from "@/assets/destinations/angra.webp";
import destination5 from "@/assets/destinations/ilha-grande.jpeg";
import destionation6 from "@/assets/destinations/cabo-frio.jpeg";

const WA_LINK = "https://api.whatsapp.com/send/?phone=5521972338974&text=Ol%C3%A1%2C+quero+mais+informa%C3%A7%C3%B5es.&type=phone_number&app_absent=0";

const WhatsAppIcon = ({ size = 24 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
  </svg>
);

const FacebookIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" /></svg>
);
const InstagramIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" /></svg>
);
const TikTokIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z" /></svg>
);

export const WaveSeparator = ({ flip = false }: { flip?: boolean }) => (
  <div className={`relative w-full overflow-hidden ${flip ? 'rotate-180' : ''}`} style={{ height: '80px', marginTop: '-1px', marginBottom: '-1px' }}>
    <svg className="wave-svg absolute bottom-0 w-[200%]" viewBox="0 0 1440 80" preserveAspectRatio="none" style={{ height: '100%' }}>
      <path d="M0,40 C360,80 720,0 1080,40 C1260,60 1380,20 1440,40 L1440,80 L0,80 Z" fill="hsl(213 65% 11% / 0.7)" />
      <path d="M0,50 C320,10 640,70 960,30 C1120,10 1280,60 1440,50 L1440,80 L0,80 Z" fill="hsl(213 65% 11% / 0.4)" />
    </svg>
  </div>
);

export const Navbar = () => {
  const navRef = useRef<HTMLElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const [menuOpen, setMenuOpen] = React.useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (navRef.current) {
        if (window.scrollY > 100) {
          navRef.current.style.background = 'hsl(213 65% 11% / 0.95)';
          navRef.current.style.backdropFilter = 'blur(12px)';
        } else {
          navRef.current.style.background = 'transparent';
          navRef.current.style.backdropFilter = 'none';
        }
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
    if (menuRef.current) {
      const { gsap } = window as any;
      if (gsap) {
        if (!menuOpen) {
          gsap.fromTo(menuRef.current, { x: '100%' }, { x: '0%', duration: 0.4, ease: 'power3.out' });
        } else {
          gsap.to(menuRef.current, { x: '100%', duration: 0.3, ease: 'power3.in' });
        }
      }
    }
  };

  const links = [
    { label: 'Serviços', href: '#servicos' },
    { label: 'Frota', href: '#frota' },
    { label: 'Destinos', href: '#destinos' },
    { label: 'Contato', href: '#contato' },
  ];

  return (
    <nav ref={navRef} className="fixed top-0 left-0 right-0 z-50 transition-all duration-300" style={{ background: 'transparent' }}>
      <div className="container mx-auto flex items-center justify-between px-4 py-4">
        <a href="#" className="font-display text-3xl tracking-widest text-gold">STAR TRANSFER</a>

        <div className="hidden md:flex items-center gap-8">
          {links.map(l => (
            <a key={l.href} href={l.href} className="text-foreground/80 hover:text-gold transition-colors font-medium text-sm tracking-wide">{l.label}</a>
          ))}
          <a href={WA_LINK} target="_blank" rel="noopener" className="btn-gold text-sm py-2 px-6" aria-label="Reservar agora pelo WhatsApp">
            Reservar agora →
          </a>
        </div>

        <div className="hidden lg:flex items-center gap-3 text-foreground/60">
          <a href="https://facebook.com/traslado.rio" target="_blank" rel="noopener" aria-label="Facebook"><FacebookIcon /></a>
          <a href="https://www.instagram.com/star_transfer__/" target="_blank" rel="noopener" aria-label="Instagram"><InstagramIcon /></a>
          <a href="https://www.tiktok.com/@star_transfer_rio" target="_blank" rel="noopener" aria-label="TikTok"><TikTokIcon /></a>
        </div>

        <button onClick={toggleMenu} className="md:hidden text-gold z-50 relative" aria-label="Abrir menu">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            {menuOpen ? <path d="M18 6L6 18M6 6l12 12" /> : <><line x1="3" y1="6" x2="21" y2="6" /><line x1="3" y1="12" x2="21" y2="12" /><line x1="3" y1="18" x2="21" y2="18" /></>}
          </svg>
        </button>
      </div>

      <div ref={menuRef} className={`fixed top-0 right-0 h-screen w-72 bg-navy z-40 flex flex-col items-center justify-center gap-8 md:hidden ${menuOpen ? '' : 'translate-x-full'}`}>
        {links.map(l => (
          <a key={l.href} href={l.href} onClick={() => setMenuOpen(false)} className="font-display text-2xl text-gold tracking-wider">{l.label}</a>
        ))}
        <a href={WA_LINK} target="_blank" rel="noopener" className="btn-gold mt-4" onClick={() => setMenuOpen(false)}>Reservar agora</a>
        <div className="flex gap-4 text-gold/60 mt-4">
          <a href="https://facebook.com/traslado.rio" target="_blank" rel="noopener" aria-label="Facebook"><FacebookIcon /></a>
          <a href="https://www.instagram.com/star_transfer__/" target="_blank" rel="noopener" aria-label="Instagram"><InstagramIcon /></a>
          <a href="https://www.tiktok.com/@star_transfer_rio" target="_blank" rel="noopener" aria-label="TikTok"><TikTokIcon /></a>
        </div>
      </div>
    </nav>
  );
};

export const HeroSection = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resize = () => { canvas.width = canvas.offsetWidth; canvas.height = canvas.offsetHeight; };
    resize();
    window.addEventListener('resize', resize);

    const particles: { x: number; y: number; vx: number; vy: number; size: number; opacity: number }[] = [];
    for (let i = 0; i < 40; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.3,
        vy: -Math.random() * 0.5 - 0.1,
        size: Math.random() * 2 + 0.5,
        opacity: Math.random() * 0.4 + 0.1,
      });
    }

    let animId: number;
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach(p => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.y < -10) { p.y = canvas.height + 10; p.x = Math.random() * canvas.width; }
        if (p.x < -10) p.x = canvas.width + 10;
        if (p.x > canvas.width + 10) p.x = -10;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(212, 160, 23, ${p.opacity})`;
        ctx.fill();
      });
      animId = requestAnimationFrame(animate);
    };
    animate();
    return () => { cancelAnimationFrame(animId); window.removeEventListener('resize', resize); };
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20 pb-20">
      <div className="absolute inset-0" style={{
        background: 'linear-gradient(180deg, hsl(213 65% 6%) 0%, hsl(213 65% 12%) 50%, hsl(213 50% 14%) 100%)'
      }} />
      <div className="absolute inset-0 z-[1]" style={{
        backgroundImage: `url(${heroBg})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        opacity: 0.08,
      }} />
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none z-10" />

      <div className="relative z-20 text-center px-4 max-w-5xl mx-auto">
        <div className="hero-logo mb-10">
          <span className="font-display text-gold text-2xl md:text-3xl tracking-[0.3em] opacity-0">★ STAR TRANSFER RIO ★</span>
        </div>

        <h1 className="hero-title font-display text-5xl sm:text-7xl md:text-8xl lg:text-9xl tracking-wider leading-none mb-8">
          <span className="hero-word block text-foreground opacity-0">SEU</span>
          <span className="hero-word block text-gold opacity-0">TRANSLADO PRIVADO</span>
          <span className="hero-word block text-foreground opacity-0">NO RIO</span>
        </h1>

        <div className="hero-subtitle opacity-0 mb-10 text-foreground/60 text-base md:text-lg leading-relaxed space-y-1 font-light">
          <p>Translados privados no Rio de Janeiro</p>
          <p>Aeroporto • Hotéis • Tours</p>
          <p>Búzios | Arraial | Angra | Rio</p>
        </div>

        <div className="hero-cta flex flex-col sm:flex-row gap-4 justify-center opacity-0">
          <a href={WA_LINK} target="_blank" rel="noopener" className="btn-gold text-lg py-4 px-10" aria-label="Reservar pelo WhatsApp">
            <WhatsAppIcon /> Reservar pelo WhatsApp
          </a>
          <a href="#servicos" className="btn-outline-gold text-lg py-4 px-10">
            Ver nossos serviços
          </a>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 60" preserveAspectRatio="none" className="w-full" style={{ height: '60px' }}>
          <path d="M0,30 C480,60 960,0 1440,30 L1440,60 L0,60 Z" fill="hsl(213 65% 11%)" />
        </svg>
      </div>
    </section>
  );
};

/* ─── SERVIÇOS ─── */
export const ServicesSection = () => {
  const services: { icon: React.ReactNode; title: string; desc: string }[] = [
    {
      icon: <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M21 16v-2l-8-5V3.5a1.5 1.5 0 00-3 0V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z" /></svg>,
      title: 'Transfer Aeroporto', desc: 'Ida e volta com monitoramento de voos',
    },
    {
      icon: <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" /><circle cx="12" cy="10" r="3" /></svg>,
      title: 'City Tour Rio', desc: 'Roteiro completo pela Cidade Maravilhosa',
    },
    {
      icon: <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><circle cx="12" cy="12" r="10" /><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76" /></svg>,
      title: 'Passeios Regionais', desc: 'Búzios, Arraial, Angra e Ilha Grande',
    },
    {
      icon: <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M5 17H3a2 2 0 01-2-2V9a2 2 0 012-2h1l2-3h8l2 3h1a2 2 0 012 2v6a2 2 0 01-2 2h-2" /><circle cx="7" cy="17" r="2" /><circle cx="17" cy="17" r="2" /></svg>,
      title: 'Veículos Premium', desc: 'Sedan, SUV e vans para seu conforto',
    },
    {
      icon: <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" /></svg>,
      title: 'Shows e Eventos', desc: 'Transporte para qualquer ocasião especial',
    },
    {
      icon: <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" /></svg>,
      title: 'Atendimento 24h', desc: 'Disponível todos os dias, a qualquer hora',
    },
  ];

  return (
    <section id="servicos" className="py-28 relative" style={{ background: 'hsl(213 55% 13%)' }}>
      <div className="relative z-10 container mx-auto px-4">
        {/* Company intro */}
        <div className="max-w-3xl mx-auto text-center mb-20 gsap-fade">
          <p className="text-gold font-semibold text-sm tracking-widest uppercase mb-4">Sobre a Star Transfer</p>
          <h2 className="font-display text-4xl md:text-5xl text-foreground tracking-wider mb-6">Nossos Serviços</h2>
          <p className="text-foreground/50 text-lg font-light leading-relaxed">
            Somos especializados em traslados privativos e turismo no Rio de Janeiro.
            Com uma frota de mais de 30 veículos e mais de 2.000 clientes atendidos,
            oferecemos transfers, city tours e passeios com total conforto e segurança.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 max-w-5xl mx-auto">
          {services.map((s, i) => (
            <div key={i} className="service-card rounded-2xl p-8 text-center cursor-default"
              style={{ background: 'hsl(0 0% 100% / 0.04)', border: '1px solid hsl(0 0% 100% / 0.06)' }}>
              <div className="service-icon mb-5 text-gold flex justify-center">{s.icon}</div>
              <h3 className="service-title font-bold text-lg text-foreground mb-2">{s.title}</h3>
              <p className="text-foreground/50 font-light text-sm leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>

        {/* CTA after services */}
        <div className="text-center mt-16 gsap-fade">
          <a href={WA_LINK} target="_blank" rel="noopener" className="btn-gold py-4 px-10 text-base cta-pulse" aria-label="Solicitar orçamento pelo WhatsApp">
            <WhatsAppIcon size={20} /> Solicitar Orçamento Grátis
          </a>
        </div>
      </div>
    </section>
  );
};

/* ─── GALERIA DE CLIENTES — Premium Gallery ─── */
export const ClientGallerySection = () => {
  const photos = [
    { src: client1, alt: 'Clientes no bondinho do Rio' },
    { src: client2, alt: 'Família no Cristo Redentor' },
    { src: client3, alt: 'Grupo de amigos em Búzios' },
    { src: client4, alt: 'Família no aeroporto' },
    { src: client5, alt: 'Família no estádio' },
    { src: client6, alt: 'Família com vista do Cristo' },
    { src: client7, alt: 'Turista no Pão de Açúcar' },
  ];

  return (
    <section className="py-28 relative" style={{ background: 'hsl(40 30% 95%)' }}>
      <div className="relative z-10 container mx-auto px-4">
        <p className="text-center text-sm tracking-widest uppercase mb-4 gsap-fade" style={{ color: 'hsl(43 80% 40%)' }}>Galeria</p>
        <h2 className="font-display text-4xl md:text-5xl text-center tracking-wider mb-4 gsap-fade" style={{ color: 'hsl(213 65% 11%)' }}>Nossos Clientes pelo Rio</h2>
        <p className="text-center font-light mb-16 max-w-2xl mx-auto gsap-fade" style={{ color: 'hsl(213 30% 40%)' }}>
          Famílias, casais e grupos que confiaram na Star Transfer para explorar o Rio e seus destinos
        </p>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 max-w-6xl mx-auto"
          style={{ gridAutoRows: '200px' }}>
          {photos.map((photo, i) => (
            <div key={i} className={`polaroid-card overflow-hidden rounded-xl ${i === 1 ? 'md:row-span-2' : ''}`}>
              <div className="relative w-full h-full overflow-hidden rounded-xl group cursor-pointer">
                <img
                  src={photo.src}
                  alt={photo.alt}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

/* ─── COMO VIAJAR COM A GENTE (3 steps) — revealed on scroll ─── */
export const HowItWorksSection = () => {
  const steps = [
    {
      number: '01',
      title: 'Solicite sua Cotação',
      desc: 'Entre em contato via WhatsApp e informe seu roteiro, data e número de passageiros.',
    },
    {
      number: '02',
      title: 'Receba Confirmação',
      desc: 'Resposta rápida com valor, detalhes do veículo e horário de busca.',
    },
    {
      number: '03',
      title: 'Seu Motorista te Aguarda',
      desc: 'Com placa personalizada no aeroporto ou no endereço combinado. Simples assim!',
    },
  ];

  return (
    <section className="py-28 relative overflow-hidden" style={{ background: 'hsl(213 65% 6%)' }}>
      <div className="relative z-10 container mx-auto px-4">
        <p className="text-center text-gold text-sm tracking-widest uppercase mb-4 gsap-fade">Como funciona</p>
        <h2 className="font-display text-4xl md:text-5xl text-foreground tracking-wider text-center mb-20 gsap-fade">Simples e Rápido</h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto relative">
          {/* Connecting line (desktop) with animated flow beam */}
          <div className="hidden md:block absolute top-[40px] left-[16%] right-[16.7%] h-px overflow-visible"
            style={{ background: 'hsl(43 80% 46% / 0.2)', position: 'absolute' }}>
            <div className="flow-beam" />
          </div>

          {steps.map((step, i) => (
            <div key={i} className="step-card relative text-center">
              <div className={`step-circle-${i + 1} relative z-10 w-20 h-20 mx-auto mb-8 rounded-full font-display text-2xl flex items-center justify-center text-navy`}
                style={{ background: 'linear-gradient(135deg, hsl(43 80% 46%), hsl(43 55% 54%))' }}>
                {step.number}
              </div>
              <h3 className="font-bold text-foreground text-xl mb-3">{step.title}</h3>
              <p className="text-foreground/45 font-light text-sm leading-relaxed max-w-xs mx-auto">{step.desc}</p>
            </div>
          ))}
        </div>

        <div className="text-center mt-16 gsap-fade">
          <a href={WA_LINK} target="_blank" rel="noopener" className="btn-gold py-4 px-10 text-base" aria-label="Começar agora pelo WhatsApp">
            <WhatsAppIcon size={20} /> Começar Agora
          </a>
        </div>
      </div>
    </section>
  );
};

/* ─── FROTA — with real images ─── */
export const FleetSection = () => {
  const execImages = [exec1, exec2, exec3, exec4];
  const famImages = [fam1, fam2, fam3, fam4];

  const vehicles = [
    {
      badge: 'ATÉ 4 PASSAGEIROS',
      title: 'Veículo Executivo',
      subtitle: 'Sedan Premium / Elétrico',
      attrs: [
        { icon: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2" /><circle cx="12" cy="7" r="4" /></svg>, label: 'Até 4 passageiros' },
      ],
      images: execImages,
    },
    {
      badge: 'ATÉ 6 PASSAGEIROS',
      title: 'Van / SUV Familiar',
      subtitle: 'Ideal para grupos e famílias',
      attrs: [
        { icon: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M23 21v-2a4 4 0 00-3-3.87" /><path d="M16 3.13a4 4 0 010 7.75" /></svg>, label: 'Até 6 passageiros' },
        { icon: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="6" y="8" width="12" height="13" rx="2" /><path d="M9 8V6a3 3 0 016 0v2" /><line x1="12" y1="13" x2="12" y2="16" /></svg>, label: '4 malas + bagageiro extra' },
      ],
      images: famImages,
    },
  ];

  const [activeSlide, setActiveSlide] = useState<number[]>([0, 0]);

  const nextSlide = (vehicleIdx: number) => {
    setActiveSlide(prev => {
      const next = [...prev];
      next[vehicleIdx] = (prev[vehicleIdx] + 1) % 4;
      return next;
    });
  };

  const prevSlide = (vehicleIdx: number) => {
    setActiveSlide(prev => {
      const next = [...prev];
      next[vehicleIdx] = (prev[vehicleIdx] - 1 + 4) % 4;
      return next;
    });
  };

  return (
    <section id="frota" className="py-28 relative" style={{ background: 'hsl(213 55% 10%)' }}>
      <div className="relative z-10 container mx-auto px-4">
        <p className="text-center text-gold text-sm tracking-widest uppercase mb-4 gsap-fade">Frota própria</p>
        <h2 className="font-display text-4xl md:text-5xl text-foreground tracking-wider text-center mb-4 gsap-fade">Nossa Frota</h2>
        <p className="text-center text-foreground/45 font-light mb-16 max-w-2xl mx-auto gsap-fade">
          Mais de 30 veículos novos e confortáveis, preparados para levar você com segurança
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {vehicles.map((v, i) => (
            <div key={i} className={`rounded-3xl overflow-hidden flex flex-col ${i === 0 ? 'fleet-card-left' : 'fleet-card-right'}`}
              style={{ background: 'hsl(213 65% 9%)', border: '1px solid hsl(43 80% 46% / 0.18)' }}>

              {/* Hero photo */}
              <div className="relative w-full overflow-hidden" style={{ aspectRatio: '4/3' }}>
                <img
                  src={v.images[activeSlide[i]]}
                  alt={v.title}
                  className="w-full h-full object-cover transition-all duration-700"
                />
                <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, hsl(213 65% 9%) 0%, transparent 50%)' }} />

                {/* Badge */}
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 rounded-full text-xs font-bold tracking-widest"
                    style={{ background: 'linear-gradient(135deg, hsl(43 80% 46%), hsl(43 55% 54%))', color: 'hsl(213 65% 11%)' }}>
                    {v.badge}
                  </span>
                </div>

                {/* Title over photo */}
                <div className="absolute bottom-4 left-5 right-5">
                  <h3 className="font-display text-3xl text-foreground tracking-wide drop-shadow-lg">{v.title}</h3>
                  <p className="text-foreground/55 font-light text-xs mt-0.5">{v.subtitle}</p>
                </div>
              </div>

              {/* Thumbnail strip */}
              <div className="flex gap-1.5 px-4 pt-3">
                {v.images.map((img, j) => (
                  <button
                    key={j}
                    onClick={() => setActiveSlide(prev => { const n = [...prev]; n[i] = j; return n; })}
                    className={`flex-1 rounded-lg overflow-hidden transition-all duration-300 ${activeSlide[i] === j ? 'ring-2 ring-gold opacity-100' : 'opacity-35 hover:opacity-65'}`}
                    style={{ aspectRatio: '4/3' }}
                    aria-label={`Ver foto ${j + 1}`}
                  >
                    <img src={img} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>

              {/* Info + CTA */}
              <div className="p-5 mt-auto flex flex-col gap-4">
                <div className="flex items-center gap-4 flex-wrap">
                  {v.attrs.map((a, j) => (
                    <div key={j} className="flex items-center gap-2 text-foreground/60 text-sm">
                      <span className="text-gold">{a.icon}</span>
                      <span>{a.label}</span>
                    </div>
                  ))}
                </div>
                <a href={WA_LINK} target="_blank" rel="noopener"
                  className="btn-gold w-full text-center py-3 text-sm"
                  aria-label={`Reservar ${v.title}`}>
                  Reservar este veículo
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export const DestinationsSection = () => {
  const destinations = [
    { name: 'Rio de Janeiro', desc: 'A Cidade Maravilhosa em todo seu esplendor.', gradient: 'linear-gradient(135deg, hsl(213 65% 15%), hsl(190 50% 20%))', image: destination1 },
    { name: 'Búzios', desc: 'Praias paradisíacas e charme internacional.', gradient: 'linear-gradient(135deg, hsl(190 60% 18%), hsl(160 50% 22%))', image: destination2 },
    { name: 'Arraial do Cabo', desc: 'O Caribe brasileiro com águas cristalinas.', gradient: 'linear-gradient(135deg, hsl(200 55% 16%), hsl(180 45% 25%))', image: destination3 },
    { name: 'Angra dos Reis', desc: 'Ilhas paradisíacas e natureza exuberante.', gradient: 'linear-gradient(135deg, hsl(148 60% 15%), hsl(170 50% 20%))', image: destination4 },
    { name: 'Ilha Grande', desc: 'Trilhas, cachoeiras e praias intocadas.', gradient: 'linear-gradient(135deg, hsl(148 50% 18%), hsl(130 40% 22%))', image: destination5 },
    { name: 'Cabo Frio', desc: 'Dunas, praias e história colonial.', gradient: 'linear-gradient(135deg, hsl(43 40% 20%), hsl(213 50% 18%))', image: destionation6 },
  ];

  return (
    <section id="destinos" className="py-28 relative" style={{ background: 'hsl(40 30% 94%)' }}>
      <div className="relative z-10 container mx-auto px-4">
        <p className="text-center text-sm tracking-widest uppercase mb-4 gsap-fade" style={{ color: 'hsl(43 80% 40%)' }}>Roteiros</p>
        <h2 className="font-display text-4xl md:text-5xl text-center tracking-wider mb-16 gsap-fade" style={{ color: 'hsl(213 65% 11%)' }}>Nossos Destinos</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 max-w-5xl mx-auto">
          {destinations.map((d, i) => (
            <div key={i} className="dest-card rounded-2xl overflow-hidden relative h-56 flex items-end p-6 cursor-default group"
              style={{ background: d.gradient }}>
              {d.image && (
                <img
                  src={d.image}
                  alt={d.name}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
              <div className="relative z-10">
                <h3 className="font-display text-3xl text-foreground tracking-wide">{d.name}</h3>
                <p className="text-foreground/70 font-light mt-1 text-sm">{d.desc}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-16 gsap-fade">
          <a href={WA_LINK} target="_blank" rel="noopener" className="inline-flex items-center gap-2 py-4 px-10 rounded-full font-semibold text-base transition-all duration-300"
            style={{ background: 'hsl(213 65% 11%)', color: 'hsl(43 80% 46%)' }} aria-label="Consultar roteiro pelo WhatsApp">
            <WhatsAppIcon size={20} /> Consultar Roteiro
          </a>
        </div>
      </div>
    </section>
  );
};

/* ─── DIFERENCIAIS — redesigned premium ─── */
export const DifferentialsSection = () => {
  const items = [
    {
      icon: <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /></svg>,
      title: 'Motoristas Certificados',
      desc: 'Todos os motoristas são legalizados e possuem certificação profissional',
    },
    {
      icon: <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M5 17h14M5 17a2 2 0 01-2-2V9a2 2 0 012-2h1l2-3h8l2 3h1a2 2 0 012 2v6a2 2 0 01-2 2M5 17a2 2 0 100 4 2 2 0 000-4zm14 0a2 2 0 100 4 2 2 0 000-4z" /></svg>,
      title: 'Frota com +30 Veículos',
      desc: 'Veículos novos, revisados e prontos para qualquer destino',
    },
    {
      icon: <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" /></svg>,
      title: 'Pontualidade Garantida',
      desc: 'Monitoramento de voos e chegada antecipada no ponto de encontro',
    },
    {
      icon: <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" /></svg>,
      title: '+2.000 Clientes Satisfeitos',
      desc: 'Avaliação 5 estrelas e clientes que voltam a nos contratar',
    },
    {
      icon: <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M16 21v-2a4 4 0 00-4-4H6a4 4 0 00-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M22 21v-2a4 4 0 00-3-3.87" /><path d="M16 3.13a4 4 0 010 7.75" /></svg>,
      title: 'Atendimento Personalizado',
      desc: 'Cadeirinha infantil, água gelada e Wi-Fi disponíveis',
    },
    {
      icon: <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="3" y="11" width="18" height="11" rx="2" ry="2" /><path d="M7 11V7a5 5 0 0110 0v4" /></svg>,
      title: 'Segurança Total',
      desc: 'Veículos segurados e motoristas com experiência comprovada',
    },
  ];

  return (
    <section id="diferenciais" className="py-28 relative" style={{ background: 'hsl(213 65% 6%)' }}>
      <div className="relative z-10 container mx-auto px-4">
        <p className="text-center text-gold text-sm tracking-widest uppercase mb-4 gsap-fade">Diferenciais</p>
        <h2 className="font-display text-4xl md:text-5xl text-foreground tracking-wider text-center mb-20 gsap-fade">Por que nos escolher?</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {items.map((item, i) => (
            <div key={i} className="diff-item rounded-2xl p-8 text-center transition-all duration-300 group cursor-default"
              style={{ background: 'hsl(0 0% 100% / 0.03)', border: '1px solid hsl(0 0% 100% / 0.06)' }}>
              <div className="w-16 h-16 mx-auto mb-5 rounded-full flex items-center justify-center text-gold transition-all duration-300 group-hover:scale-110"
                style={{ background: 'hsl(213 50% 12%)', border: '2px solid hsl(43 80% 46% / 0.2)' }}>
                {item.icon}
              </div>
              <h3 className="font-bold text-foreground text-lg mb-2">{item.title}</h3>
              <p className="text-foreground/40 font-light text-sm leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

/* ─── COUNTERS — animated on scroll with hover interaction ─── */
export const CountersSection = () => {
  const counters = [
    { value: 4500, suffix: '+', label: 'Clientes atendidos' },
    { value: 55, suffix: '+', label: 'Destinos cobertos' },
    { value: 5, suffix: '★', label: 'Avaliação média' },
    { value: 100, suffix: '%', label: 'Segurança garantida' },
  ];

  return (
    <section className="py-24 relative" style={{ background: 'linear-gradient(135deg, hsl(43 80% 46%), hsl(43 55% 40%))' }}>
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {counters.map((c, i) => (
            <div key={i} className="counter-item cursor-default group transition-transform duration-300 hover:scale-110">
              <div className="font-display text-5xl md:text-6xl transition-all duration-300 group-hover:drop-shadow-[0_0_20px_rgba(11,26,46,0.5)]" style={{ color: 'hsl(213 65% 11%)' }}>
                <span className="counter-number" data-target={c.value}>0</span>{c.suffix}
              </div>
              <p className="mt-2 font-semibold text-sm" style={{ color: 'hsl(213 65% 11% / 0.7)' }}>{c.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export const TestimonialsSection = () => {
  const testimonials = [
    { name: 'Carlos M.', country: 'Argentina', stars: 5, text: 'Excelente servicio, el chofer fue muy amable y puntual. Recomiendo totalmente para recorrer Río.' },
    { name: 'María G.', country: 'Colômbia', stars: 5, text: 'Increíble experiencia. Nos llevaron a Búzios con toda comodidad. Sin duda volveremos a contratar.' },
    { name: 'Roberto S.', country: 'Chile', stars: 5, text: 'Muy profesionales y puntuales. El vehículo estaba impecable. El mejor transfer que tomamos en Brasil.' },
  ];

  return (
    <section className="py-28 relative overflow-hidden" style={{ background: 'hsl(213 65% 5%)' }}>
      {/* Decorative background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, hsl(43 80% 46% / 0.06) 0%, transparent 70%)' }} />

      <div className="relative z-10 container mx-auto px-4">
        <p className="text-center text-gold text-sm tracking-widest uppercase mb-4 gsap-fade">Depoimentos</p>
        <h2 className="font-display text-4xl md:text-6xl text-foreground tracking-wider text-center mb-4 gsap-fade">
          O que nossos clientes dizem
        </h2>
        <div className="flex justify-center mb-16">
          <div className="h-px w-24" style={{ background: 'linear-gradient(90deg, transparent, hsl(43 80% 46%), transparent)' }} />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto items-center">
          {testimonials.map((t, i) => (
            <div key={i}
              className="rounded-2xl p-8 transition-all duration-300 relative flex flex-col"
              style={i === 1 ? {
                background: 'hsl(213 50% 12%)',
                border: '1px solid hsl(43 80% 46% / 0.45)',
                boxShadow: '0 0 50px hsl(43 80% 46% / 0.12), 0 20px 60px hsl(213 65% 4% / 0.6)',
                transform: 'scale(1.06)',
              } : {
                background: 'hsl(0 0% 100% / 0.03)',
                border: '1px solid hsl(0 0% 100% / 0.07)',
              }}>

              {/* Decorative large quote */}
              <div className="font-display leading-none mb-1 select-none"
                style={{ fontSize: '5rem', color: 'hsl(43 80% 46% / 0.18)', lineHeight: 1 }}>"</div>

              {/* Stars */}
              <div className="flex gap-1 mb-5">
                {Array.from({ length: t.stars }).map((_, j) => (
                  <svg key={j} width="15" height="15" viewBox="0 0 24 24" fill="currentColor" className="text-gold">
                    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                  </svg>
                ))}
              </div>

              <p className="text-foreground/75 italic font-light leading-relaxed mb-8 text-sm flex-1">
                "{t.text}"
              </p>

              <div className="flex items-center gap-3">
                <div className="w-8 h-px shrink-0" style={{ background: 'hsl(43 80% 46%)' }} />
                <div>
                  <p className="font-bold text-gold text-sm">{t.name}</p>
                  <p className="text-foreground/40 text-xs mt-0.5">{t.country}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export const CTASection = () => (
  <section id="contato" className="py-28 relative text-center" style={{
    background: 'linear-gradient(180deg, hsl(213 65% 11%), hsl(213 65% 5%))'
  }}>
    <div className="relative z-10 container mx-auto px-4">
      <h2 className="font-display text-4xl md:text-6xl text-foreground tracking-wider mb-6 gsap-fade">Pronto para sua aventura no Rio?</h2>
      <p className="text-foreground/45 text-lg mb-12 font-light gsap-fade max-w-xl mx-auto">Fale conosco agora e reserve seu traslado privado com a melhor empresa do Rio</p>

      <a href={WA_LINK} target="_blank" rel="noopener" className="btn-gold text-xl py-5 px-14 cta-pulse inline-flex" aria-label="Reservar pelo WhatsApp">
        <WhatsAppIcon size={28} /> Reservar pelo WhatsApp
      </a>

      <p className="text-foreground/35 mt-10 text-lg">📞 +55 21 97233-8974</p>

      <div className="flex justify-center gap-6 mt-8 text-gold/50">
        <a href="https://facebook.com/traslado.rio" target="_blank" rel="noopener" aria-label="Facebook" className="hover:text-gold transition-colors"><FacebookIcon /></a>
        <a href="https://www.instagram.com/star_transfer__/" target="_blank" rel="noopener" aria-label="Instagram" className="hover:text-gold transition-colors"><InstagramIcon /></a>
        <a href="https://www.tiktok.com/@star_transfer_rio" target="_blank" rel="noopener" aria-label="TikTok" className="hover:text-gold transition-colors"><TikTokIcon /></a>
      </div>
    </div>
  </section>
);

export const Footer = () => (
  <footer className="py-10 border-t" style={{ background: 'hsl(213 65% 4%)', borderColor: 'hsl(0 0% 100% / 0.05)' }}>
    <div className="container mx-auto px-4 text-center">
      <p className="font-display text-2xl text-gold tracking-widest mb-2">STAR TRANSFER RIO</p>
      <p className="text-foreground/30 font-light mb-6 text-sm">Seu destino, nosso compromisso.</p>
      <div className="flex justify-center gap-6 mb-6 text-foreground/30">
        <a href="https://facebook.com/traslado.rio" target="_blank" rel="noopener" aria-label="Facebook" className="hover:text-gold transition-colors"><FacebookIcon /></a>
        <a href="https://www.instagram.com/star_transfer__/" target="_blank" rel="noopener" aria-label="Instagram" className="hover:text-gold transition-colors"><InstagramIcon /></a>
        <a href="https://www.tiktok.com/@star_transfer_rio" target="_blank" rel="noopener" aria-label="TikTok" className="hover:text-gold transition-colors"><TikTokIcon /></a>
      </div>
      <p className="text-foreground/20 text-xs">© 2026 Star Transfer Rio. Todos os direitos reservados.</p>
    </div>
  </footer>
);

export const WhatsAppFloat = () => (
  <a href={WA_LINK} target="_blank" rel="noopener" className="whatsapp-float" aria-label="Fale conosco pelo WhatsApp">
    <WhatsAppIcon size={32} />
  </a>
);
