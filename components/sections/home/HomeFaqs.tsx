import React from 'react';
import Accordion, { AccordionItem } from '@/components/ui/Accordion';
import JsonLd from '@/components/ui/JsonLd';
import { generateFaqSchema } from '@/lib/seo';
import AnimateOnScroll from '@/components/motion/AnimateOnScroll';
import { CLINIC_INFO } from '@/lib/avs-data';

const HOME_FAQS: AccordionItem[] = [
  {
    question: 'Quais serviços odontológicos estão disponíveis?',
    answer: 'A clínica atende com implantes dentários, aparelhos ortodônticos e odontologia domiciliar. Consulte também sobre outros atendimentos.',
    relatedLink: { href: '/services/', label: 'Explore our services →' },
  },
  {
    question: 'Onde fica o consultório?',
    answer: 'O consultório fica na Av. Borba, 1438, no bairro Cachoeirinha, em Manaus. Há atendimento domiciliar mediante consulta de disponibilidade.',
    relatedLink: { href: '/contact/', label: 'Fale com a clínica →' },
  },
  {
    question: 'Como faço para agendar uma consulta?',
    answer: 'Ligue ou envie uma mensagem pelo WhatsApp para +55 92 99265-6280 e consulte os horários disponíveis.',
    relatedLink: { href: '/contact/', label: 'Fale com a clínica →' },
  },
  {
    question: 'A clínica faz atendimento odontológico domiciliar?',
    answer: 'Sim, a clínica oferece atendimento domiciliar em residência, apartamento, escritório ou hospital. Consulte disponibilidade com a equipe.',
    relatedLink: { href: '/odontologia-domiciliar/', label: 'Saiba mais →' },
  },
  {
    question: 'Quais são os horários de atendimento?',
    answer: `Confira os horários informados pela clínica ou entre em contato pelo telefone ${CLINIC_INFO.contact.phone}.`,
    relatedLink: { href: '/contact/', label: 'Ver endereço e horários →' },
  },
];

export default function HomeFaqs() {
  return (
    <section className="relative z-20 w-full bg-paper py-20 md:py-32 border-t border-mist overflow-hidden">
      <JsonLd data={generateFaqSchema(HOME_FAQS)} />
      <div className="max-w-site mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          <AnimateOnScroll animation="fade-right" duration={0.85} className="lg:col-span-5">
            <span className="font-body text-13 text-forest-ink/60 block mb-2 font-medium uppercase tracking-wider">
              Dúvidas frequentes
            </span>
            <h2 className="font-display text-33 md:text-41 text-forest-ink mb-6">
              Informações para sua consulta
            </h2>
            <p className="font-body text-15 md:text-17 text-forest-ink/80 leading-relaxed mb-6">
                Saiba mais sobre os tratamentos, agendamentos e horários de atendimento.
            </p>
            <div className="p-6 bg-mist/40 border border-mist">
              <span className="font-body text-13 text-forest font-medium block mb-1">
                Have a question?
              </span>
              <p className="font-body text-13 text-forest-ink/70 mb-3">
                Call or message our team and we will be happy to help.
              </p>
              <a
                href={`tel:${CLINIC_INFO.contact.phone.replace(/[^0-9+]/g, '')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="font-body text-13 text-forest font-medium underline underline-offset-4"
              >
                Call our team
              </a>
            </div>
          </AnimateOnScroll>

          <AnimateOnScroll animation="fade-left" duration={0.85} className="lg:col-span-7">
            <Accordion items={HOME_FAQS} />
          </AnimateOnScroll>
        </div>
      </div>
    </section>
  );
}
