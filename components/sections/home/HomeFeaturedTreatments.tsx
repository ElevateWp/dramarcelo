import React from 'react';
import Image from 'next/image';
import Button from '@/components/ui/Button';
import AnimateOnScroll from '@/components/motion/AnimateOnScroll';

export default function HomeFeaturedServices() {
  return (
    <section className="relative z-20 w-full bg-paper py-20 md:py-32 border-t border-mist overflow-hidden">
      <div className="max-w-site mx-auto px-6 md:px-12">
        <AnimateOnScroll animation="fade-up" duration={0.8} className="mb-16">
          <span className="font-body text-13 text-[#17233D] block mb-2 font-medium uppercase tracking-wider">Tratamentos odontológicos</span>
          <h2 className="font-display text-33 md:text-41 text-[#17233D]">Cuidado para o seu sorriso</h2>
        </AnimateOnScroll>
        <div className="flex flex-col space-y-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <AnimateOnScroll animation="fade-right" duration={0.9} className="lg:col-span-6 order-2 lg:order-1">
              <span className="font-body text-13 text-[#17233D] uppercase tracking-wider block mb-2 font-medium">Implantes dentários</span>
              <h3 className="font-display text-26 md:text-33 text-[#17233D] mb-4">Implantes com avaliação individual</h3>
              <p className="font-body text-15 md:text-17 text-[#17233D]/80 leading-relaxed mb-6">Converse com a equipe sobre avaliação, planejamento e opções de implantes dentários.</p>
              <div className="p-4 bg-[#F2FAFD] border-l-4 border-[#00A9E0] mb-6 rounded-sm"><span className="font-body text-13 text-[#17233D]/80"><strong className="text-[#17233D] font-semibold">Cada caso é único:</strong> as opções são explicadas após avaliação odontológica.</span></div>
              <Button href="/implantes-dentarios/" variant="ghost" size="md">Saiba mais sobre implantes</Button>
            </AnimateOnScroll>
            <AnimateOnScroll animation="fade-left" duration={0.9} className="lg:col-span-6 order-1 lg:order-2">
              <div className="relative aspect-[4/3] bg-mist overflow-hidden border border-mist shadow-sm"><Image src="/images/home-feature-implants-stock.jpg" alt="Atendimento odontológico para implantes" fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover object-top" /></div>
            </AnimateOnScroll>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <AnimateOnScroll animation="fade-right" duration={0.9} className="lg:col-span-6"><div className="relative aspect-[4/3] bg-mist overflow-hidden border border-mist shadow-sm"><Image src="/images/home-feature-orthodontics-stock.jpg" alt="Aparelho ortodôntico" fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" /></div></AnimateOnScroll>
            <AnimateOnScroll animation="fade-left" duration={0.9} className="lg:col-span-6">
              <span className="font-body text-13 text-[#17233D] uppercase tracking-wider block mb-2 font-medium">Aparelhos ortodônticos</span>
              <h3 className="font-display text-26 md:text-33 text-[#17233D] mb-4">Orientação ortodôntica</h3>
              <p className="font-body text-15 md:text-17 text-[#17233D]/80 leading-relaxed mb-6">Converse com a equipe sobre alinhamento dos dentes e as opções de aparelhos ortodônticos.</p>
              <div className="p-4 bg-[#F2FAFD] border-l-4 border-[#00A9E0] mb-6 rounded-sm"><span className="font-body text-13 text-[#17233D]/80"><strong className="text-[#17233D] font-semibold">Avaliação individual:</strong> o dentista explica as possibilidades para o seu caso.</span></div>
              <Button href="/aparelhos-ortodonticos/" variant="ghost" size="md">Conheça a ortodontia</Button>
            </AnimateOnScroll>
          </div>
        </div>
      </div>
    </section>
  );
}
