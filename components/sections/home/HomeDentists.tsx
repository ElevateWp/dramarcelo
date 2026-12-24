'use client';

import React, { useState } from 'react';
import Link from 'next/link';

const TEAM_IMAGES = [
  { src: '/images/dr-marcelo.png', alt: 'Dr. Marcelo de Souza Bezerra', caption: 'Dr. Marcelo de Souza Bezerra' },
  { src: '/images/home-feature-implants-stock.jpg', alt: 'Equipe realizando atendimento odontológico', caption: 'Cuidado com cada sorriso' },
  { src: '/images/home-feature-orthodontics-stock.jpg', alt: 'Profissional acompanhando um tratamento ortodôntico', caption: 'Profissionais que cuidam de você' },
  { src: '/images/home-gallery-clinic-stock.jpg', alt: 'Espaço de atendimento odontológico', caption: 'Equipe odontológica' },
  { src: '/images/home-gallery-patient-stock.jpg', alt: 'Dentista atendendo uma paciente', caption: 'Atendimento com atenção' },
  { src: '/images/home-gallery-smile-stock.jpg', alt: 'Paciente sorrindo', caption: 'Cada sorriso importa' },
];

export default function HomeClinicGallery() {
  const [activeIndex, setActiveIndex] = useState(0);
  const active = TEAM_IMAGES[activeIndex];

  const selectMember = (index: number) => {
    if (index === activeIndex) return;
    setActiveIndex(index);
  };

  const offsetFor = (index: number) => {
    const offset = (index - activeIndex + TEAM_IMAGES.length) % TEAM_IMAGES.length;
    return offset > TEAM_IMAGES.length / 2 ? offset - TEAM_IMAGES.length : offset;
  };

  return (
    <section className="relative z-20 w-full border-t border-mist bg-paper py-16 md:py-24">
      <div className="mx-auto max-w-site px-6 md:px-12">
        <div className="mx-auto max-w-5xl text-center">
          <span className="font-body text-13 font-medium uppercase tracking-[0.18em] text-forest-ink/60">
            Nossa clínica
          </span>
          <h2 className="mt-3 font-display text-26 text-balance text-forest-ink md:text-41">
            Dr. Marcelo de Souza Bezerra
          </h2>
        </div>

        <div className="team-gallery relative mx-auto mt-12 h-[430px] max-w-6xl sm:mt-14 md:h-[500px]">
          {TEAM_IMAGES.map((member, index) => {
            const selected = index === activeIndex;
            const offset = offsetFor(index);
            const visible = Math.abs(offset) <= 2;
            return (
              <button
                key={member.caption}
                type="button"
                data-offset={offset}
                aria-hidden={!visible}
                aria-pressed={selected}
                aria-label={`${member.caption}${selected ? ', selected' : ', select role'}`}
                onClick={() => selectMember(index)}
                className={`team-card group absolute bottom-0 left-1/2 flex items-end overflow-hidden rounded-t-[24px] rounded-b-[18px] text-left outline-none transition-[height,width,filter,opacity,transform,box-shadow] duration-500 ease-[cubic-bezier(.2,.8,.2,1)] focus-visible:ring-4 focus-visible:ring-[#B9EAF8]/70 ${selected ? 'z-10 h-[360px] shadow-[0_18px_45px_rgba(30,27,23,.18)] sm:h-[420px] md:h-[460px]' : 'h-[285px] grayscale opacity-55 hover:grayscale-0 hover:opacity-85 sm:h-[340px] md:h-[370px]'}`}
              >
                <img
                  src={member.src}
                  alt={member.alt}
                  draggable={false}
                  className={`absolute inset-0 h-full w-full object-cover object-top transition-transform duration-700 ${selected ? 'scale-100 group-hover:scale-[1.03]' : 'scale-[1.04] group-hover:scale-100'}`}
                />
                <span className={`absolute inset-x-0 bottom-0 flex min-h-[74px] items-center justify-center px-2 text-center font-body font-semibold leading-tight text-white transition-colors duration-500 sm:min-h-[82px] sm:px-3 ${selected ? 'bg-gradient-to-t from-[#101C65]/95 via-[#101C65]/70 to-transparent text-15 sm:text-17' : 'bg-gradient-to-t from-[#101C65]/90 via-[#101C65]/60 to-transparent text-12 sm:text-14'}`}>
                  {member.caption}
                </span>
              </button>
            );
          })}
        </div>

        <div className="mt-5 text-center" aria-live="polite" aria-atomic="true">
          <p className="font-body text-17 font-semibold text-forest-ink">{active.caption}</p>
          <p className="mx-auto mt-2 max-w-lg font-body text-14 leading-relaxed text-forest-ink/65 sm:text-15">
            Uma equipe dedicada ao cuidado odontológico e ao bem-estar de cada paciente.
          </p>
          <div className="mt-5 flex items-center justify-center gap-3">
            <button
              type="button"
              aria-label="Imagem anterior"
              onClick={() => selectMember((activeIndex - 1 + TEAM_IMAGES.length) % TEAM_IMAGES.length)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-mist bg-white text-forest-ink shadow-sm transition hover:border-forest-ink hover:bg-forest-ink hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B9EAF8]"
            >
              <span aria-hidden="true">←</span>
            </button>
            <span className="min-w-12 font-body text-13 tabular-nums text-forest-ink/65">{activeIndex + 1} / {TEAM_IMAGES.length}</span>
            <button
              type="button"
              aria-label="Próxima imagem"
              onClick={() => selectMember((activeIndex + 1) % TEAM_IMAGES.length)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-mist bg-white text-forest-ink shadow-sm transition hover:border-forest-ink hover:bg-forest-ink hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B9EAF8]"
            >
              <span aria-hidden="true">→</span>
            </button>
          </div>
          <Link
            href="/team/"
            className="mt-6 inline-flex min-h-12 items-center rounded-full border border-[#DCE8ED] bg-paper px-7 py-3 font-body text-15 font-semibold text-[#17233D] shadow-lg shadow-[#17233D]/20 transition-colors hover:bg-[#F2FAFD] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B9EAF8]"
          >
            Conheça a clínica <span className="ml-2" aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
      <style jsx>{`
        .team-card[data-offset="-2"] { width: min(18vw, 210px); transform: translateX(calc(-50% - min(36vw, 420px) - 36px)); }
        .team-card[data-offset="-1"] { width: min(18vw, 210px); transform: translateX(calc(-50% - min(18vw, 210px) - 18px)); }
        .team-card[data-offset="0"] { width: min(20vw, 220px); transform: translateX(-50%); }
        .team-card[data-offset="1"] { width: min(18vw, 210px); transform: translateX(calc(-50% + min(18vw, 210px) + 18px)); }
        .team-card[data-offset="2"] { width: min(18vw, 210px); transform: translateX(calc(-50% + min(36vw, 420px) + 36px)); }
        .team-card[aria-hidden="true"] { display: none; }
        @media (max-width: 767px) {
          .team-card[data-offset="-2"], .team-card[data-offset="2"], .team-card[data-offset="3"], .team-card[data-offset="-3"] { display: none; }
          .team-card[data-offset="-1"] { width: min(28vw, 190px); transform: translateX(calc(-50% - min(28vw, 190px) - 12px)); }
          .team-card[data-offset="0"] { width: min(31vw, 205px); transform: translateX(-50%); }
          .team-card[data-offset="1"] { width: min(28vw, 190px); transform: translateX(calc(-50% + min(28vw, 190px) + 12px)); }
        }
      `}</style>
    </section>
  );
}
