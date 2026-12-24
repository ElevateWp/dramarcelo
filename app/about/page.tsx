import React from 'react';
import { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import WordRevealH1 from '@/components/motion/WordRevealH1';
import ScrubbedParagraph from '@/components/motion/ScrubbedParagraph';
import PanelWipe from '@/components/motion/PanelWipe';
import MediaParallax from '@/components/motion/MediaParallax';
import AnimateOnScroll from '@/components/motion/AnimateOnScroll';
import Breadcrumbs from '@/components/layout/Breadcrumbs';
import Button from '@/components/ui/Button';
import HomeTeam from '@/components/sections/home/HomeDentists';
import { CLINIC_INFO } from '@/lib/avs-data';
import { createMetadata } from '@/lib/seo';

export const metadata: Metadata = createMetadata({
  title: 'Sobre o consultório',
  description:
    'Conheça o Consultório Odontológico Dr. Marcelo Bezerra e os atendimentos oferecidos em Manaus.',
  pathname: '/about/',
});

const SERVICE_FOCUS = [
  {
    label: 'At home',
    title: 'Residential repairs',
    description: 'Converse com a clínica sobre implantes dentários e uma avaliação odontológica.',
  },
  {
    label: 'New projects',
    title: 'Aparelhos ortodônticos',
    description: 'Consulte sobre avaliação e opções de tratamento ortodôntico.',
  },
  {
    label: 'Insurance support',
    title: 'Atendimento domiciliar',
    description: 'Consulte a disponibilidade para atendimento em casa, escritório ou hospital.',
  },
];

const APPROACH_STEPS = [
  {
    title: 'Tell us what is happening',
    description: 'Conte à equipe sobre o atendimento odontológico que você procura.',
  },
  {
    title: 'Review the work and timing',
    description: 'Converse sobre disponibilidade e agendamento de uma avaliação.',
  },
  {
    title: 'Plan the next step',
    description: 'Receba orientação individual e combine as próximas etapas.',
  },
];

export default function AboutPage() {
  return (
    <div className="flex flex-col w-full bg-paper">
      {/* SECTION 1: Introduction */}
      <section className="py-16 md:py-24 border-b border-mist">
        <div className="max-w-site mx-auto px-6 md:px-12">
          <Breadcrumbs items={[{ name: 'Sobre a clínica', path: '/about/' }]} />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mt-8">
            <div className="lg:col-span-8">
              <AnimateOnScroll animation="fade-right" duration={0.8}>
                <span className="font-body text-13 text-forest-ink/60 block mb-3 font-medium uppercase tracking-wider">
                  Sobre a clínica
                </span>
                <WordRevealH1 text="Cuidado odontológico com atenção." />
                <div className="mt-8">
                  <ScrubbedParagraph text="O Consultório Odontológico Dr. Marcelo de Souza Bezerra atende em Cachoeirinha, Manaus. A clínica oferece implantes dentários, aparelhos ortodônticos e atendimento odontológico domiciliar mediante consulta de disponibilidade." />
                </div>
              </AnimateOnScroll>
            </div>

            <div className="lg:col-span-4 lg:pl-6 flex flex-col justify-end">
              <AnimateOnScroll animation="fade-left" duration={0.8} delay={0.2}>
                <div className="border border-mist bg-paper p-6 font-body text-13 text-forest-ink/80 shadow-sm">
                  <span className="block text-forest-ink/55">Talk with our team</span>
                  <Link href={`tel:${CLINIC_INFO.contact.phone.replace(/[^0-9+]/g, '')}`} className="mt-1 inline-flex text-forest font-semibold hover:underline underline-offset-4">
                    {CLINIC_INFO.contact.phone} <span className="ml-2" aria-hidden="true">→</span>
                  </Link>
                  <div className="mt-5 space-y-3 border-t border-mist pt-4">
                    <p><span className="block text-forest-ink/55">Horário</span><span className="font-medium">Segunda a sexta, 8h–18h · Sábado, 8h–14h</span></p>
                    <p><span className="block text-forest-ink/55">Atendimentos</span><span className="font-medium">Implantes · Ortodontia · Domiciliar</span></p>
                  </div>
                </div>
              </AnimateOnScroll>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: Our Story */}
      <PanelWipe className="py-20 md:py-32">
        <div className="max-w-site mx-auto px-6 md:px-12">
          <AnimateOnScroll animation="fade-up" duration={0.8}>
            <div className="max-w-2xl mb-16">
              <span className="font-body text-13 text-paper/60 uppercase tracking-wider block mb-2 font-medium">
                About the business
              </span>
              <h2 className="font-display text-33 md:text-41 text-paper">
                Odontologia em Manaus
              </h2>
            </div>
          </AnimateOnScroll>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {SERVICE_FOCUS.map((item, idx) => (
              <AnimateOnScroll key={item.title} animation="fade-up" delay={idx * 0.1}>
                <article className="h-full border-t border-paper/25 py-6 md:py-8">
                  <span className="font-body text-13 font-medium uppercase tracking-wider text-lime">{item.label}</span>
                  <h3 className="mt-3 font-display text-21 text-paper md:text-26">{item.title}</h3>
                  <p className="mt-3 font-body text-15 leading-relaxed text-paper/75">{item.description}</p>
                </article>
              </AnimateOnScroll>
            ))}
          </div>
        </div>
      </PanelWipe>

      {/* SECTION 3: How we work */}
      <section className="py-20 md:py-32 border-b border-mist">
        <div className="max-w-site mx-auto px-6 md:px-12">
          <AnimateOnScroll animation="fade-up" duration={0.8}>
            <div className="mb-16">
              <span className="font-body text-13 text-forest-ink/60 block mb-2 font-medium uppercase tracking-wider">
                How We Work
              </span>
              <h2 className="font-display text-33 md:text-41 text-forest-ink">
                How we work
              </h2>
            </div>
          </AnimateOnScroll>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {APPROACH_STEPS.map((step, idx) => (
              <AnimateOnScroll
                key={step.title}
                animation={idx % 2 === 0 ? 'fade-right' : 'fade-left'}
                delay={idx * 0.1}
              >
                <div className="p-8 border border-mist bg-paper flex flex-col justify-between h-full hover:border-forest/40 transition-colors shadow-sm">
                  <div>
                    <span className="font-body text-13 text-forest block mb-3 font-medium">
                      Step 0{idx + 1}
                    </span>
                    <h3 className="font-display text-21 md:text-26 text-forest-ink mb-3">
                      {step.title}
                    </h3>
                    <p className="font-body text-15 text-forest-ink/80 leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </div>
              </AnimateOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* Reuse the same interactive team carousel shown on Home and Team. */}
      <HomeTeam />

      {/* SECTION 5: Tratamentos odontológicos */}
      <section className="py-20 md:py-32 border-b border-mist overflow-hidden">
        <div className="max-w-site mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6">
              <AnimateOnScroll animation="fade-right" duration={0.8}>
                <span className="font-body text-13 text-forest-ink/60 block mb-2 font-medium uppercase tracking-wider">
                  Our services
                </span>
                <h2 className="font-display text-33 md:text-41 text-forest-ink mb-6">
                  Tratamentos odontológicos
                </h2>
                <p className="font-body text-15 md:text-17 text-forest-ink/80 leading-relaxed mb-6">
                  Entre em contato para conversar sobre atendimento, disponibilidade e agendamento.
                </p>
                <div className="space-y-2 font-body text-13 text-forest-ink/70">
                  <div className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-forest" />
                    <span>Conheça as opções de implantes dentários.</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-forest" />
                    <span>Consulte sobre aparelhos ortodônticos.</span>
                  </div>
                </div>
              </AnimateOnScroll>
            </div>

            <div className="lg:col-span-6">
              <AnimateOnScroll animation="zoom-in" duration={0.8}>
                <div className="relative aspect-[4/3] bg-mist overflow-hidden border border-mist shadow-sm">
                  <MediaParallax speed={0.08} className="w-full h-full">
                    <Image
                      src="/images/home-gallery-clinic-stock.jpg"
                      alt="Ambiente de clínica odontológica"
                      fill
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="object-cover"
                    />
                  </MediaParallax>
                  <div className="absolute bottom-3 left-3 bg-paper/95 backdrop-blur-sm text-forest-ink font-body text-13 px-3 py-1 font-medium border border-mist/50">
                    Odontologia
                  </div>
                </div>
              </AnimateOnScroll>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 6: Illustrative Residential Images */}
      <section className="py-20 md:py-32 border-b border-mist">
        <div className="max-w-site mx-auto px-6 md:px-12">
          <AnimateOnScroll animation="fade-up" duration={0.8}>
            <div className="mb-12">
              <span className="font-body text-13 text-forest-ink/60 block mb-2 font-medium uppercase tracking-wider">
                Atendimento odontológico
              </span>
              <h2 className="font-display text-33 md:text-41 text-forest-ink">
                Conheça os atendimentos
              </h2>
            </div>
          </AnimateOnScroll>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <AnimateOnScroll animation="zoom-in" delay={0.1}>
              <div className="relative aspect-[4/3] bg-mist overflow-hidden border border-mist shadow-sm">
                <Image
                  src="/images/home-feature-implants-stock.jpg"
                  alt="Imagem ilustrativa de implantes dentários"
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover"
                />
                <div className="absolute bottom-2 left-2 bg-paper/95 backdrop-blur-sm text-forest-ink font-body text-13 px-2.5 py-0.5 border border-mist/50">
                  Implantes dentários
                </div>
              </div>
            </AnimateOnScroll>
            <AnimateOnScroll animation="zoom-in" delay={0.2}>
              <div className="relative aspect-[4/3] bg-mist overflow-hidden border border-mist shadow-sm">
                <Image
                  src="/images/home-feature-orthodontics-stock.jpg"
                  alt="Imagem ilustrativa de ortodontia"
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover"
                />
                <div className="absolute bottom-2 left-2 bg-paper/95 backdrop-blur-sm text-forest-ink font-body text-13 px-2.5 py-0.5 border border-mist/50">
                  Aparelhos ortodônticos
                </div>
              </div>
            </AnimateOnScroll>
            <AnimateOnScroll animation="zoom-in" delay={0.3}>
              <div className="relative aspect-[4/3] bg-mist overflow-hidden border border-mist shadow-sm">
                <Image
                  src="/images/home-gallery-patient-stock.jpg"
                  alt="Imagem ilustrativa de atendimento domiciliar"
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover"
                />
                <div className="absolute bottom-2 left-2 bg-paper/95 backdrop-blur-sm text-forest-ink font-body text-13 px-2.5 py-0.5 border border-mist/50">
                  Atendimento domiciliar
                </div>
              </div>
            </AnimateOnScroll>
          </div>
        </div>
      </section>

      {/* SECTION 7: Appointment CTA */}
      <section className="py-20 md:py-28 bg-forest text-paper">
        <div className="max-w-site mx-auto px-6 md:px-12 flex flex-col md:flex-row md:items-center justify-between gap-8">
          <AnimateOnScroll animation="fade-right" duration={0.8}>
            <div>
              <span className="font-body text-13 text-lime uppercase tracking-wider block mb-2 font-medium">
                Agende sua consulta
              </span>
              <h2 className="font-display text-33 md:text-41 text-paper">
                Fale com a clínica
              </h2>
              <p className="font-body text-15 text-paper/80 mt-2 max-w-xl">
                Call to discuss the work you need and check availability.
              </p>
            </div>
          </AnimateOnScroll>
          <AnimateOnScroll animation="fade-left" duration={0.8} delay={0.2}>
            <div className="flex flex-wrap items-center gap-4">
              <Button href="/quote/" variant="lime" size="lg">
                Agendar atendimento
              </Button>
              <Button href="/contact/" variant="ghost-light" size="lg">
                Fale com a clínica
              </Button>
            </div>
          </AnimateOnScroll>
        </div>
      </section>
    </div>
  );
}
