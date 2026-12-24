'use client';

import { useEffect, useRef, useState } from 'react';
import FlexCarousel from '@/components/ui/FlexCarousel';

const GALLERY_IMAGES = [
  {
    src: '/images/home-hero-stock.jpg',
    alt: 'Atendimento em consultório odontológico',
    title: 'Atendimento odontológico',
    subtitle: 'Cuidado e atenção em Manaus',
  },
  {
    src: '/images/home-gallery-clinic-stock.jpg',
    alt: 'Ambiente de clínica odontológica',
    title: 'Consultório odontológico',
    subtitle: 'Atendimento na Av. Borba, em Cachoeirinha',
  },
  {
    src: '/images/home-feature-implants-stock.jpg',
    alt: 'Atendimento relacionado a implantes',
    title: 'Implantes dentários',
    subtitle: 'Avaliação individual',
  },
  {
    src: '/images/home-gallery-consult-stock.jpg',
    alt: 'Consulta odontológica',
    title: 'Avaliação odontológica',
    subtitle: 'Orientação para o seu caso',
  },
  {
    src: '/images/home-feature-orthodontics-stock.jpg',
    alt: 'Tratamento ortodôntico',
    title: 'Aparelhos ortodônticos',
    subtitle: 'Converse sobre suas opções',
  },
  {
    src: '/images/home-gallery-doctor-stock.jpg',
    alt: 'Profissional da odontologia',
    title: 'Equipe odontológica',
    subtitle: 'Atendimento com atenção',
  },
  {
    src: '/images/home-gallery-patient-stock.jpg',
    alt: 'Paciente em atendimento odontológico',
    title: 'Atendimento domiciliar',
    subtitle: 'Consulte disponibilidade',
  },
  {
    src: '/images/home-gallery-smile-stock.jpg',
    alt: 'Sorriso saudável',
    title: 'Cuidado com o sorriso',
    subtitle: 'Acompanhamento odontológico',
  },
];

const SCROLL_STEP_VIEWPORTS = 0.65;

export default function HomeGallery() {
  const sectionRef = useRef<HTMLElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    let frame = 0;
    const updateProgress = () => {
      frame = 0;
      const section = sectionRef.current;
      const sticky = stickyRef.current;
      if (!section || !sticky) return;

      const headerHeight = document.querySelector('[data-site-header]')?.getBoundingClientRect().height ?? 84;
      const scrollDistance = Math.max(1, section.offsetHeight - sticky.offsetHeight);
      const travelled = headerHeight - section.getBoundingClientRect().top;
      const nextProgress = Math.max(0, Math.min(1, travelled / scrollDistance));
      setScrollProgress(current => Math.abs(current - nextProgress) > 0.002 ? nextProgress : current);
    };
    const scheduleUpdate = () => {
      if (!frame) frame = window.requestAnimationFrame(updateProgress);
    };

    scheduleUpdate();
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate);
    return () => {
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  const navigateToImage = (index: number) => {
    const section = sectionRef.current;
    const sticky = stickyRef.current;
    if (!section || !sticky) return;

    const headerHeight = document.querySelector('[data-site-header]')?.getBoundingClientRect().height ?? 84;
    const scrollDistance = Math.max(1, section.offsetHeight - sticky.offsetHeight);
    const sectionStart = window.scrollY + section.getBoundingClientRect().top - headerHeight;
    const fraction = index / Math.max(1, GALLERY_IMAGES.length - 1);
    window.scrollTo({ top: sectionStart + scrollDistance * fraction, behavior: 'smooth' });
  };

  const scrollLength = `calc(100svh + ${(GALLERY_IMAGES.length - 1) * SCROLL_STEP_VIEWPORTS * 100}svh)`;

  return (
    <section
      ref={sectionRef}
      id="galeria-de-servicos"
      className="relative z-20 border-t border-mist bg-paper"
      style={{ height: scrollLength }}
    >
      <div
        ref={stickyRef}
        className="sticky top-[84px] mx-auto flex h-[calc(100svh-84px)] max-w-site flex-col bg-paper px-6 pb-3 pt-5 md:px-12 md:pt-7"
      >
        <div className="mb-4 shrink-0 md:mb-6">
          <span className="mb-2 block font-body text-13 font-medium uppercase tracking-wider text-[#17233D]">
            Nosso consultório
          </span>
          <h2 className="font-display text-33 text-[#17233D] md:text-41">Conheça nosso espaço e atendimento</h2>
          <p className="mt-3 max-w-2xl font-body text-15 leading-relaxed text-forest-light">
            Imagens ilustrativas de odontologia, clínica e atendimento a pacientes.
          </p>
        </div>

        <div className="min-h-0 flex-1">
          <FlexCarousel
            items={GALLERY_IMAGES}
            preset="liquid"
            intro="rise"
            fit="natural"
            cardHeight={0.68}
            gap={20}
            radius={8}
            squeeze={0.2}
            focusOnClick
            captions
            captureWheel={false}
            scrollProgress={scrollProgress}
            onScrollNavigate={navigateToImage}
          />
        </div>
      </div>
    </section>
  );
}
