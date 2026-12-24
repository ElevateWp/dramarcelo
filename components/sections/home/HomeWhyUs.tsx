import React from 'react';
import Image from 'next/image';
import MediaParallax from '@/components/motion/MediaParallax';
import AnimateOnScroll from '@/components/motion/AnimateOnScroll';

const REASONS = [
  {
    title: 'Atendimento atencioso',
    description: 'A equipe recebe você e escuta suas necessidades.',
  },
  {
    title: 'Orientação individual',
    description: 'O dentista explica as opções após avaliar cada caso.',
  },
  {
    title: 'Próximos passos claros',
    description: 'A equipe informa os cuidados e o acompanhamento recomendado.',
  },
  {
    title: 'Odontologia em Manaus',
    description: 'Atendimento em consultório e opção de atendimento odontológico domiciliar mediante consulta de disponibilidade.',
  },
];

export default function HomeWhyUs() {
  return (
    <section className="relative z-20 w-full bg-paper py-16 md:py-24 lg:py-32 overflow-hidden border-t border-mist">
      <div className="max-w-site mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          {/* Columns 1–6: Left-Aligned Editorial Reasons List */}
          <div className="lg:col-span-6">
            <AnimateOnScroll animation="fade-right" duration={0.85}>
              <span className="font-body text-13 text-forest-ink/60 block mb-2 font-medium uppercase tracking-wider">
                How we work
              </span>
              <h2 className="font-display text-26 sm:text-33 md:text-41 text-forest-ink mb-8 md:mb-10 leading-tight">
                Cuidado odontológico com atenção
              </h2>

              <div className="divide-y divide-mist">
                {REASONS.map((reason, idx) => (
                  <AnimateOnScroll
                    key={reason.title}
                    animation="fade-up"
                    delay={idx * 0.1}
                    className="py-5 sm:py-6 first:pt-0 last:pb-0"
                  >
                    <h3 className="font-display text-17 sm:text-21 text-forest-ink mb-2">
                      {reason.title}
                    </h3>
                    <p className="font-body text-15 text-forest-ink/80 leading-relaxed">
                      {reason.description}
                    </p>
                  </AnimateOnScroll>
                ))}
              </div>
            </AnimateOnScroll>
          </div>

          {/* Imagens de services residenciais */}
          <div className="lg:col-span-6">
            <AnimateOnScroll animation="fade-left" duration={0.85}>
              <div className="grid grid-cols-2 gap-3">
                {/* Main large image */}
                <div className="col-span-2 relative aspect-[16/10] bg-mist overflow-hidden border border-mist shadow-sm">
                  <MediaParallax speed={0.06} className="w-full h-full">
                    <Image
                    src="/images/home-why-care-stock.jpg"
                    alt="Atendimento odontológico"
                      fill
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="object-cover"
                    />
                  </MediaParallax>
                  <div className="absolute bottom-3 left-3 border border-[#DCE8ED] bg-paper/95 backdrop-blur-sm text-[#17233D] font-body text-12 px-3 py-1 font-medium">
                    Atendimento odontológico
                  </div>
                </div>
                {/* Additional home repairs imagery */}
                <div className="col-span-2 sm:col-span-1 relative aspect-square bg-mist overflow-hidden border border-mist shadow-sm">
                  <Image
                    src="/images/home-gallery-clinic-stock.jpg"
                    alt="Consultório odontológico"
                    fill
                    sizes="(max-width: 640px) 100vw, 25vw"
                    className="object-cover"
                  />
                </div>
                {/* Atendimento em clínica */}
                <div className="col-span-2 sm:col-span-1 relative aspect-square bg-[#F2FAFD] overflow-hidden border border-mist shadow-sm">
                  <Image
                    src="/images/home-gallery-smile-stock.jpg"
                    alt="Cuidado com o sorriso"
                    fill
                    sizes="(max-width: 640px) 100vw, 25vw"
                    className="object-cover object-top"
                  />
                  <div className="absolute bottom-0 left-0 right-0 border-t border-[#DCE8ED] bg-paper/95 text-[#17233D] font-body text-12 px-3 py-2 text-center">
                     Cuidado com o sorriso
                  </div>
                </div>
              </div>
            </AnimateOnScroll>
          </div>
        </div>
      </div>
    </section>
  );
}
