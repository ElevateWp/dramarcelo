import Image from 'next/image';
import Link from 'next/link';
import Breadcrumbs from '@/components/layout/Breadcrumbs';
import AnimateOnScroll from '@/components/motion/AnimateOnScroll';
import WordRevealH1 from '@/components/motion/WordRevealH1';
import Button from '@/components/ui/Button';
import Accordion from '@/components/ui/Accordion';
import JsonLd from '@/components/ui/JsonLd';
import { CLINIC_INFO, SERVICES } from '@/lib/avs-data';
import { createMetadata, generateServiceSchema } from '@/lib/seo';

export default function ServiceLandingPage({ slug }: { slug: string }) {
  const service = SERVICES.find((item) => item.slug === slug);
  if (!service) return null;
  const image = service.beforeAfterCase.beforeImage;
  const related = SERVICES.filter((item) => item.slug !== slug).slice(0, 3);
  const path = `/${service.slug}/`;
  return <div className="flex w-full flex-col bg-paper">
    <JsonLd data={generateServiceSchema(service.name, service.shortDescription, path)} />
    <section className="border-b border-mist py-16 md:py-24"><div className="mx-auto max-w-site px-6 md:px-12">
      <Breadcrumbs items={[{ name: service.name, path }]} />
      <div className="mt-8 grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-7"><AnimateOnScroll animation="fade-right" duration={0.8}>
          <span className="mb-3 block font-body text-13 font-medium uppercase tracking-wider text-brand">Dr. Marcelo de Souza Bezerra · CRO-AM 2636</span>
          <WordRevealH1 text={service.name} />
          <p className="mt-6 max-w-2xl font-body text-17 leading-relaxed text-forest-ink/85 md:text-21">{service.tagline}</p>
          <p className="mt-4 max-w-2xl font-body text-15 leading-relaxed text-forest-ink/75 md:text-17">{service.shortDescription}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button href={`https://wa.me/${CLINIC_INFO.contact.whatsapp}?text=${encodeURIComponent(`Olá, gostaria de informações sobre ${service.name.toLowerCase()}.`)}`} variant="forest" size="lg">Agendar pelo WhatsApp</Button>
            <Button href={`tel:${CLINIC_INFO.contact.phone.replace(/[^0-9+]/g, '')}`} variant="ghost" size="lg">Ligar {CLINIC_INFO.contact.phone}</Button>
          </div>
        </AnimateOnScroll></div>
        <AnimateOnScroll animation="fade-left" duration={0.8} className="lg:col-span-5">
          <div className="relative aspect-[4/3] overflow-hidden border border-mist bg-paper-secondary shadow-sm"><Image src={image} alt={`${service.name} — atendimento odontológico`} fill sizes="(max-width: 1024px) 100vw, 42vw" className="object-cover" /></div>
          <p className="mt-2 font-body text-12 text-forest-light">Imagem ilustrativa de atendimento odontológico</p>
        </AnimateOnScroll>
      </div>
    </div></section>
    <section className="border-b border-mist bg-paper-secondary py-16 md:py-24"><div className="mx-auto max-w-site px-6 md:px-12">
      <AnimateOnScroll animation="fade-up" duration={0.8}><span className="mb-2 block font-body text-13 font-medium uppercase tracking-wider text-forest-light">Sobre o atendimento</span><h2 className="font-display text-33 text-forest-ink md:text-41">{service.name}: orientação para cada caso</h2><p className="mt-4 max-w-3xl font-body text-15 leading-relaxed text-forest-ink/80 md:text-17">{service.clinicalExplanation}</p></AnimateOnScroll>
      <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2">
        <div className="border border-mist bg-paper p-6 md:p-8"><h3 className="mb-5 font-display text-21 text-forest-ink">Quando procurar orientação</h3><ul className="space-y-3 font-body text-15 text-forest-ink/80">{service.whoNeeds.map((item) => <li key={item} className="flex gap-3"><span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-greenAccent" />{item}</li>)}</ul></div>
        <div className="border border-mist bg-paper p-6 md:p-8"><h3 className="mb-5 font-display text-21 text-forest-ink">O que você encontra</h3><ul className="space-y-3 font-body text-15 text-forest-ink/80">{service.benefits.map((item) => <li key={item} className="flex gap-3"><span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-orangeAccent" />{item}</li>)}</ul></div>
      </div>
    </div></section>
    <section className="border-b border-mist py-16 md:py-24"><div className="mx-auto max-w-site px-6 md:px-12"><AnimateOnScroll animation="fade-up" duration={0.8}><span className="mb-2 block font-body text-13 font-medium uppercase tracking-wider text-forest-light">Como agendar</span><h2 className="font-display text-33 text-forest-ink md:text-41">Etapas do atendimento</h2></AnimateOnScroll>
      <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">{service.procedureSteps.map((step) => <article key={step.stepNumber} className="border border-mist bg-paper p-6"><span className="mb-4 block font-display text-33 text-brand">0{step.stepNumber}</span><h3 className="mb-2 font-display text-21 text-forest-ink">{step.title}</h3><p className="mb-4 font-body text-13 leading-relaxed text-forest-ink/75">{step.description}</p><p className="font-body text-12 leading-relaxed text-forest-light">{step.duration}</p></article>)}</div>
      <p className="mt-6 max-w-3xl font-body text-13 leading-relaxed text-forest-light">A indicação e o plano de tratamento são definidos pelo dentista após avaliação individual.</p>
    </div></section>
    <section className="border-b border-mist py-16 md:py-24"><div className="mx-auto max-w-site px-6 md:px-12"><AnimateOnScroll animation="fade-up" duration={0.8}><span className="mb-2 block font-body text-13 font-medium uppercase tracking-wider text-forest-light">Informações para sua consulta</span><h2 className="font-display text-33 text-forest-ink md:text-41">Converse com a equipe</h2><p className="mt-4 max-w-3xl font-body text-15 leading-relaxed text-forest-light md:text-17">Entre em contato para tirar dúvidas sobre {service.name.toLowerCase()}, agendar uma avaliação e verificar os horários disponíveis.</p></AnimateOnScroll>
      <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-3">{service.indications.map((item, index) => <AnimateOnScroll key={item.condition} animation="fade-up" delay={index * 0.08} className="h-full"><article className="h-full border border-mist bg-paper p-6 md:p-7"><span className="mb-4 block font-display text-26 text-brand">0{index + 1}</span><h3 className="mb-3 font-display text-21 text-forest-ink">{item.condition}</h3><p className="font-body text-15 leading-relaxed text-forest-light">{item.explanation}</p></article></AnimateOnScroll>)}</div>
    </div></section>
    <section className="border-b border-mist bg-paper-secondary py-16 md:py-24"><div className="mx-auto grid max-w-site grid-cols-1 gap-10 px-6 md:px-12 lg:grid-cols-12 lg:gap-16">
      <AnimateOnScroll animation="fade-right" className="lg:col-span-5"><span className="mb-2 block font-body text-13 font-medium uppercase tracking-wider text-forest-light">Avaliação e valores</span><h2 className="font-display text-33 text-forest-ink md:text-41">Informações claras antes de começar</h2><p className="mt-4 font-body text-15 leading-relaxed text-forest-light md:text-17">{service.costTransparency.note}</p><p className="mt-5 border-l-2 border-brand pl-4 font-body text-15 font-medium text-forest-ink">{service.costTransparency.baseRange}</p></AnimateOnScroll>
      <AnimateOnScroll animation="fade-left" delay={0.1} className="grid gap-5 sm:grid-cols-2 lg:col-span-7"><div className="border border-mist bg-paper p-6 md:p-7"><h3 className="mb-5 font-display text-21 text-forest-ink">O que pode influenciar</h3><ul className="space-y-3 font-body text-15 leading-relaxed text-forest-ink/80">{service.costTransparency.factors.map((item) => <li key={item} className="flex gap-3"><span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-brand" />{item}</li>)}</ul></div><div className="border border-mist bg-paper p-6 md:p-7"><h3 className="mb-5 font-display text-21 text-forest-ink">Próximas etapas</h3><ul className="space-y-3 font-body text-15 leading-relaxed text-forest-ink/80">{service.costTransparency.whatIsIncluded.map((item) => <li key={item} className="flex gap-3"><span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-brand" />{item}</li>)}</ul></div></AnimateOnScroll>
    </div></section>
    <section className="border-b border-mist py-16 md:py-24"><div className="mx-auto max-w-site px-6 md:px-12"><AnimateOnScroll animation="fade-up" duration={0.8}><span className="mb-2 block font-body text-13 font-medium uppercase tracking-wider text-forest-light">Cuidados e acompanhamento</span><h2 className="font-display text-33 text-forest-ink md:text-41">Orientações em cada etapa</h2><p className="mt-4 max-w-3xl font-body text-15 leading-relaxed text-forest-light md:text-17">As recomendações dependem do atendimento realizado e serão explicadas pelo dentista.</p></AnimateOnScroll><div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-3">{service.recoveryTimeline.map((item, index) => <AnimateOnScroll key={item.period} animation="zoom-in" delay={index * 0.1} className="h-full"><article className="h-full border border-mist bg-paper p-6 md:p-7"><h3 className="mb-3 font-display text-21 text-forest-ink">{item.period}</h3><p className="mb-3 font-body text-15 leading-relaxed text-forest-ink/85">{item.expectedSensations}</p><p className="font-body text-13 leading-relaxed text-forest-light">{item.careProtocol}</p></article></AnimateOnScroll>)}</div></div></section>
    <section className="border-b border-mist bg-paper-secondary py-16 md:py-24"><div className="mx-auto max-w-site px-6 md:px-12"><AnimateOnScroll animation="fade-up" duration={0.8} className="mb-8"><span className="mb-2 block font-body text-13 font-medium uppercase tracking-wider text-forest-light">Dúvidas frequentes</span><h2 className="font-display text-33 text-forest-ink md:text-41">Sobre {service.name.toLowerCase()}</h2></AnimateOnScroll><div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-16"><div className="lg:col-span-7"><Accordion items={service.faqs.map(({ question, answer }) => ({ question, answer }))} /></div><AnimateOnScroll animation="fade-left" delay={0.1} className="bg-forest p-7 text-paper md:p-9 lg:col-span-5"><span className="mb-2 block font-body text-13 font-medium uppercase tracking-wider text-paper/65">Fale com a equipe</span><h3 className="font-display text-26">Estamos à disposição para orientar você.</h3><p className="mt-4 font-body text-15 leading-relaxed text-paper/75">Consulte horários e agende sua avaliação pelo WhatsApp.</p><div className="mt-7 flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row"><Button href={`https://wa.me/${CLINIC_INFO.contact.whatsapp}`} variant="paper" size="lg">WhatsApp</Button><Button href={`tel:${CLINIC_INFO.contact.phone.replace(/[^0-9+]/g, '')}`} variant="ghost-light" size="lg">Ligar para a clínica</Button></div></AnimateOnScroll></div></div></section>
    <section className="border-b border-mist py-16 md:py-24"><div className="mx-auto max-w-site px-6 md:px-12"><AnimateOnScroll animation="fade-up" duration={0.8}><span className="mb-2 block font-body text-13 font-medium uppercase tracking-wider text-forest-light">Outros tratamentos</span><h2 className="font-display text-33 text-forest-ink md:text-41">Conheça também</h2></AnimateOnScroll><div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3">{related.map((item, index) => <AnimateOnScroll key={item.slug} animation="fade-up" delay={index * 0.08} className="h-full"><Link href={`/${item.slug}/`} className="group flex h-full flex-col border border-mist bg-paper p-6 transition-colors hover:bg-paper-secondary md:p-7"><h3 className="font-display text-21 text-forest-ink">{item.name}</h3><p className="mt-3 flex-1 font-body text-15 leading-relaxed text-forest-light">{item.shortDescription}</p><span className="mt-6 font-body text-13 font-medium text-brand transition-colors group-hover:text-brand-hover">Saiba mais →</span></Link></AnimateOnScroll>)}</div></div></section>
    <section className="bg-forest py-14 text-paper md:py-20"><div className="mx-auto flex max-w-site flex-col items-start justify-between gap-6 px-6 md:flex-row md:items-center md:px-12"><div><span className="mb-2 block font-body text-13 font-semibold uppercase tracking-wider text-paper/65">Dr. Marcelo de Souza Bezerra</span><h2 className="font-display text-26 md:text-33">Agende sua consulta.</h2></div><Link href={`https://wa.me/${CLINIC_INFO.contact.whatsapp}`} className="inline-flex min-h-12 items-center justify-center bg-paper px-6 font-body text-15 font-semibold text-forest transition-colors hover:bg-softBlue">Fale pelo WhatsApp</Link></div></section>
  </div>;
}

export function getServiceMetadata(slug: string) {
  const service = SERVICES.find((item) => item.slug === slug);
  if (!service) return {};
  return createMetadata({ title: service.name, description: service.shortDescription, pathname: `/${service.slug}/` });
}
