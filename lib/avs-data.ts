import type { BlogPost, ClinicInformation, ServiceDetail, TeamProfile } from './clinic-data';

export type DentistProfile = TeamProfile;
export type RooferProfile = TeamProfile;

const phone = '+55 92 99265-6280';
const whatsapp = '5592992656280';
const clinic = 'Consultório Odontológico Dr. Marcelo de Souza Bezerra';

export const CLINIC_INFO: ClinicInformation = {
  name: clinic,
  legalName: clinic,
  tagline: 'Cuidado odontológico em consultório e atendimento domiciliar em Manaus.',
  primaryLocation: {
    street: 'Av. Borba, 1438', suite: '', city: 'Manaus', state: 'AM', postalCode: '69065-030', country: 'BR',
    directions: 'Av. Borba, 1438 - Cachoeirinha, Manaus - AM, 69065-030, Brasil',
    landmarks: 'Cachoeirinha, Manaus',
  },
  contact: { phone, emergencyPhone: phone, whatsapp, website: 'https://omarcelobezerra.com.br/' },
  identityHighlights: ['Implantes dentários', 'Atendimento odontológico domiciliar', 'Aparelhos ortodônticos'],
  schedule: [
    { day: 'Segunda-feira', hours: '08:00–18:00' }, { day: 'Terça-feira', hours: '08:00–18:00' },
    { day: 'Quarta-feira', hours: '08:00–18:00' }, { day: 'Quinta-feira', hours: '08:00–18:00' },
    { day: 'Sexta-feira', hours: '08:00–18:00' }, { day: 'Sábado', hours: '08:00–14:00' },
    { day: 'Domingo', hours: 'Fechado' },
  ],
  verifiedStats: [{ value: 82, suffix: '', label: 'avaliações no Google', description: 'Avaliações compartilhadas no perfil da clínica.' }],
  accreditations: ['CRO-AM 2636'],
};

export const DENTISTS: TeamProfile[] = [{
  id: 'dr-marcelo', slug: 'dr-marcelo-de-souza-bezerra', name: 'Dr. Marcelo de Souza Bezerra',
  title: 'Cirurgião-dentista', qualifications: 'CRO-AM 2636', specialization: 'Implantes e atendimento odontológico', experienceYears: 0,
  bio: 'Dr. Marcelo de Souza Bezerra atende em seu consultório odontológico na região de Cachoeirinha, em Manaus, e oferece atendimento odontológico domiciliar.',
  philosophy: 'Atendimento atencioso, com orientação clara em cada etapa do cuidado.',
  education: [], memberships: [], specialties: ['Implantes dentários', 'Odontologia domiciliar', 'Aparelhos ortodônticos'],
  image: '/images/dr-marcelo.png', warmImage: '/images/home-gallery-clinic-stock.jpg',
}];

const focusByService: Record<string, string[]> = {
  'implantes-dentarios': ['Você quer conversar sobre a reposição de dentes', 'Busca uma avaliação para implantes dentários', 'Precisa entender as opções de tratamento'],
  'odontologia-domiciliar': ['Você tem dificuldade para se deslocar até o consultório', 'Precisa de atendimento odontológico em casa, apartamento ou hospital', 'Quer consultar a disponibilidade de atendimento domiciliar'],
  'aparelhos-ortodonticos': ['Você quer avaliar o alinhamento dos dentes', 'Busca orientação sobre aparelhos ortodônticos', 'Quer conversar sobre opções de tratamento ortodôntico'],
  'odontologia-geral': ['Você precisa de uma avaliação odontológica', 'Está com desconforto ou precisa cuidar dos dentes', 'Quer marcar uma consulta odontológica'],
};

const serviceEntries = [
  { slug: 'implantes-dentarios', name: 'Implantes dentários', description: 'Converse com a equipe sobre avaliação e planejamento de implantes dentários, de acordo com as suas necessidades.' },
  { slug: 'odontologia-domiciliar', name: 'Odontologia domiciliar', description: 'Atendimento odontológico domiciliar em residência, apartamento, escritório ou ambiente hospitalar. Consulte disponibilidade.' },
  { slug: 'aparelhos-ortodonticos', name: 'Aparelhos ortodônticos', description: 'Avaliação e orientação sobre aparelhos ortodônticos e as opções adequadas para cada caso.' },
  { slug: 'odontologia-geral', name: 'Odontologia geral', description: 'Atendimento odontológico e avaliação para conversar sobre cuidados e procedimentos indicados para você.' },
];

function makeService(entry: typeof serviceEntries[number]): ServiceDetail {
  const focus = focusByService[entry.slug];
  const steps = [
    ['Converse com a clínica', 'Primeiro contato', 'Conte à equipe o que você precisa e consulte horários disponíveis.', 'A equipe orienta sobre o agendamento e as informações necessárias.'],
    ['Faça uma avaliação', 'Na consulta', 'O dentista conversa com você e avalia suas necessidades odontológicas.', 'A indicação depende da avaliação individual e das condições clínicas.'],
    ['Conheça as opções', 'Após a avaliação', 'Receba orientações sobre as possibilidades de cuidado e os próximos passos.', 'Plano e valores são definidos após avaliação e conversa com a equipe.'],
    ['Combine o acompanhamento', 'Conforme o plano', 'Agende o atendimento ou retorno de acordo com as orientações recebidas.', 'A equipe informa os cuidados e o acompanhamento recomendados para o seu caso.'],
  ];
  const image = entry.slug === 'implantes-dentarios' ? '/images/home-feature-implants-stock.jpg' : entry.slug === 'aparelhos-ortodonticos' ? '/images/home-feature-orthodontics-stock.jpg' : entry.slug === 'odontologia-domiciliar' ? '/images/home-gallery-patient-stock.jpg' : '/images/home-hero-stock.jpg';
  return {
    ...entry, shortDescription: entry.description, navLabel: entry.name, tagline: `${entry.name} em Manaus.`,
    clinicalExplanation: `${entry.description} Cada conduta depende de avaliação individual pelo profissional responsável.`,
    whoNeeds: focus,
    benefits: ['Atendimento atencioso', 'Orientação individual após avaliação', 'Opção de atendimento domiciliar mediante consulta de disponibilidade'],
    indications: focus.map((condition) => ({ condition, explanation: 'Entre em contato para conversar com a equipe e verificar a disponibilidade de avaliação.' })),
    procedureSteps: steps.map(([title, duration, description, clinicalDetails], index) => ({ stepNumber: index + 1, title, duration, description, clinicalDetails })),
    recoveryTimeline: [
      { period: 'Antes do atendimento', expectedSensations: 'Converse com a equipe sobre sua necessidade e tire suas dúvidas.', careProtocol: 'Informe condições de saúde e medicamentos ao profissional durante a avaliação.' },
      { period: 'Durante o atendimento', expectedSensations: 'O atendimento e as orientações dependem da avaliação odontológica.', careProtocol: 'Siga as recomendações dadas pelo dentista responsável.' },
      { period: 'Após o atendimento', expectedSensations: 'As orientações variam conforme o procedimento realizado.', careProtocol: 'Entre em contato com a clínica se tiver dúvidas sobre os cuidados recomendados.' },
    ],
    costTransparency: { baseRange: 'Valores são informados após avaliação e definição do atendimento.', factors: ['Avaliação clínica e necessidades individuais', 'Procedimentos indicados pelo dentista', 'Local e disponibilidade, no caso de atendimento domiciliar'], whatIsIncluded: ['Conversa inicial com a equipe', 'Avaliação e orientação odontológica', 'Informações sobre os próximos passos'], note: 'Entre em contato para consultar horários e informações sobre valores.' },
    beforeAfterCase: { category: entry.name, clinicalContext: 'Cada plano de cuidado é individual e depende de avaliação odontológica.', beforeLabel: 'Avaliação inicial', afterLabel: 'Acompanhamento individual', beforeImage: image, afterImage: '/images/home-gallery-smile-stock.jpg', timeframe: 'O tempo de tratamento varia conforme cada avaliação.' },
    assignedRooferId: 'dr-marcelo',
    faqs: [
      { question: `Como agendar ${entry.name.toLowerCase()}?`, answer: `Ligue ou envie uma mensagem pelo WhatsApp para +55 92 99265-6280 e consulte os horários disponíveis.` },
      { question: 'Como saber qual atendimento é indicado?', answer: 'O dentista orienta sobre as opções após uma avaliação individual.' },
      { question: 'Há atendimento domiciliar?', answer: 'A clínica informa disponibilidade para atendimento em residência, apartamento, escritório ou hospital. Consulte a equipe.' },
      { question: 'Como consultar valores?', answer: 'Entre em contato com a clínica. Os valores dependem da avaliação e do atendimento indicado.' },
    ],
  };
}

export const SERVICES: ServiceDetail[] = serviceEntries.map(makeService);
export interface EmergencyCondition { id: string; title: string; urgency: 'Immediate (0–2 hours)' | 'Same-Day (2–6 hours)' | 'Urgent (Within 24 hours)'; symptoms: string[]; immediateAction: string[]; clinicTreatment: string; }
export const EMERGENCY_CONDITIONS: EmergencyCondition[] = [];
export const BLOG_POSTS: BlogPost[] = [
  {
    slug: 'higiene-bucal-no-dia-a-dia',
    title: 'Higiene bucal no dia a dia: cuidados simples para o sorriso',
    category: 'Saúde bucal', readTime: '4 min de leitura', publishDate: '2026-12-16', lastUpdated: '2026-12-16',
    authorId: 'dr-marcelo', excerpt: 'Uma rotina de higiene bucal consistente ajuda a cuidar dos dentes, da gengiva e do bem-estar. Veja os passos básicos e quando buscar orientação profissional.',
    leadImage: '/images/home-gallery-smile-stock.jpg', relatedServiceSlug: 'odontologia-geral',
    content: {
      intro: 'Cuidar da boca faz parte da rotina de saúde. A escovação e a limpeza entre os dentes ajudam a remover resíduos e placa; consultas odontológicas também permitem conversar sobre necessidades individuais e tirar dúvidas.',
      sections: [
        { heading: 'Escove com atenção', body: 'Use uma escova adequada à sua boca, com cerdas macias, e creme dental com flúor. Faça movimentos cuidadosos e procure alcançar as diferentes superfícies dos dentes. A orientação do dentista pode ajudar a ajustar a técnica à sua realidade.' },
        { heading: 'Inclua a limpeza entre os dentes', body: 'A escova não alcança bem todos os espaços entre os dentes. O fio dental pode complementar a rotina; peça ao dentista para demonstrar o uso e indicar uma alternativa caso você tenha dificuldade.' },
        { heading: 'Cuide também da língua e mantenha consultas', body: 'A língua pode acumular resíduos, então faça sua higiene com delicadeza. Se notar dor, sangramento, inchaço ou outra alteração persistente, procure avaliação odontológica em vez de tentar identificar a causa por conta própria.' },
      ],
      faqs: [
        { question: 'O fio dental substitui a escovação?', answer: 'Não. Ele complementa a limpeza entre os dentes, enquanto a escovação cuida das superfícies dentárias.' },
        { question: 'Quando devo procurar um dentista?', answer: 'Consulte um profissional para avaliações e se perceber dor, sangramento, inchaço ou mudanças persistentes na boca.' },
      ],
    },
  },
  {
    slug: 'implantes-dentarios-avaliacao-e-cuidados',
    title: 'Implantes dentários: por que a avaliação individual é importante',
    category: 'Implantes dentários', readTime: '5 min de leitura', publishDate: '2026-12-16', lastUpdated: '2026-12-16',
    authorId: 'dr-marcelo', excerpt: 'A indicação e o planejamento de implantes dependem de uma avaliação odontológica. Entenda o que conversar com o dentista antes de decidir os próximos passos.',
    leadImage: '/images/home-feature-implants-stock.jpg', relatedServiceSlug: 'implantes-dentarios',
    content: {
      intro: 'O implante dentário é uma opção de reabilitação para algumas pessoas com ausência dentária. A decisão não é igual para todos: o dentista avalia a condição da boca, o histórico de saúde e as possibilidades de tratamento antes de recomendar um plano.',
      sections: [
        { heading: 'O que perguntar na consulta', body: 'Conte ao profissional sobre sua saúde, medicamentos em uso e tratamentos anteriores. Pergunte quais etapas podem ser necessárias no seu caso, quais cuidados serão importantes e como será organizado o acompanhamento.' },
        { heading: 'O planejamento é individual', body: 'A indicação depende de avaliação clínica e dos exames que o dentista considerar necessários. Somente o profissional responsável pode explicar se o implante é uma opção adequada para você e discutir alternativas.' },
        { heading: 'Higiene e acompanhamento continuam importantes', body: 'Depois de qualquer tratamento, siga as orientações dadas pela equipe e mantenha a higiene bucal. Procure a clínica se surgirem dúvidas ou alterações durante o acompanhamento.' },
      ],
      faqs: [
        { question: 'Todo mundo pode colocar implante?', answer: 'A indicação depende de avaliação individual. Converse com um dentista para entender suas opções.' },
        { question: 'Posso decidir sem uma consulta?', answer: 'A avaliação odontológica é importante para analisar o caso, explicar opções e definir os próximos passos.' },
      ],
    },
  },
  {
    slug: 'higiene-e-cuidados-com-aparelho-ortodontico',
    title: 'Aparelho ortodôntico: como cuidar da higiene durante o tratamento',
    category: 'Ortodontia', readTime: '4 min de leitura', publishDate: '2026-12-16', lastUpdated: '2026-12-16',
    authorId: 'dr-marcelo', excerpt: 'O aparelho exige atenção à higiene e acompanhamento odontológico. Saiba quais hábitos conversar com o profissional durante o tratamento.',
    leadImage: '/images/home-feature-orthodontics-stock.jpg', relatedServiceSlug: 'aparelhos-ortodonticos',
    content: {
      intro: 'Durante um tratamento ortodôntico, é importante manter a rotina de higiene recomendada pelo dentista e comparecer aos retornos combinados. A equipe pode demonstrar como limpar o aparelho e adaptar as orientações ao tipo utilizado.',
      sections: [
        { heading: 'Faça a higiene com cuidado', body: 'Escove os dentes com atenção, incluindo as áreas ao redor do aparelho, e limpe entre os dentes conforme a orientação profissional. Não force peças nem use objetos que possam machucar a boca.' },
        { heading: 'Siga as instruções para o seu aparelho', body: 'Aparelhos e planos de tratamento podem ser diferentes. Pergunte à equipe como higienizar e manusear o seu dispositivo, inclusive se ele for removível.' },
        { heading: 'Mantenha o acompanhamento', body: 'Os retornos permitem que o dentista acompanhe o tratamento e responda às suas dúvidas. Se alguma peça soltar ou ocorrer desconforto importante, entre em contato com a clínica para receber orientação.' },
      ],
      faqs: [
        { question: 'Posso ajustar o aparelho em casa?', answer: 'Não tente fazer ajustes por conta própria. Entre em contato com o dentista responsável para receber orientação.' },
        { question: 'O cuidado é igual para todos os aparelhos?', answer: 'As recomendações variam conforme o aparelho e o plano. Confirme as instruções com o profissional que acompanha você.' },
      ],
    },
  },
  {
    slug: 'atendimento-odontologico-domiciliar-como-se-preparar',
    title: 'Atendimento odontológico domiciliar: como se preparar',
    category: 'Atendimento domiciliar', readTime: '4 min de leitura', publishDate: '2026-12-16', lastUpdated: '2026-12-16',
    authorId: 'dr-marcelo', excerpt: 'O atendimento em casa começa com uma conversa sobre a necessidade, o local e a disponibilidade. Veja quais informações podem ajudar no primeiro contato.',
    leadImage: '/images/home-gallery-patient-stock.jpg', relatedServiceSlug: 'odontologia-domiciliar',
    content: {
      intro: 'O consultório oferece atendimento odontológico domiciliar mediante consulta de disponibilidade. Antes de combinar uma visita, a equipe precisa entender a situação e verificar se o atendimento pode ser realizado no local informado.',
      sections: [
        { heading: 'Explique a necessidade no primeiro contato', body: 'Informe quem receberá o atendimento, o motivo da consulta e se há alguma necessidade de mobilidade ou comunicação. Em caso de dor ou outra alteração, descreva o que está acontecendo sem substituir a avaliação profissional.' },
        { heading: 'Compartilhe informações de saúde', body: 'Conte à equipe sobre condições de saúde, alergias conhecidas e medicamentos em uso. Essas informações ajudam o dentista a conversar sobre o atendimento e os próximos passos.' },
        { heading: 'Confirme o local e a disponibilidade', body: 'Informe o endereço e o tipo de ambiente — residência, apartamento, escritório ou hospital — para que a equipe verifique a disponibilidade. O atendimento e os recursos possíveis dependem de avaliação e planejamento profissional.' },
      ],
      faqs: [
        { question: 'A clínica atende em qualquer endereço?', answer: 'O atendimento domiciliar depende de disponibilidade e confirmação da equipe. Entre em contato com o endereço para consulta.' },
        { question: 'O que devo informar ao agendar?', answer: 'Explique a necessidade, o endereço e as informações de saúde relevantes para que a equipe possa orientar você.' },
      ],
    },
  },
];

export const CUSTOMER_REVIEWS: { name: string; date: string; text: string; rating: number }[] = [
  { name: 'Sergio Corrêa da Costa', date: 'há 3 meses', rating: 5, text: 'Trabalho magnífico, com todo o suporte e atenção necessários. Parabéns!' },
  { name: 'Débora Machado', date: 'há 1 semana', rating: 5, text: 'Excelente trabalho! Não senti dor durante a extração do dente. Atendimento impecável.' },
  { name: 'Nina Reis', date: 'há 1 mês', rating: 5, text: 'Profissionais incríveis, que atendem às suas necessidades com seriedade e consideração. A Dra. Isadora Veloso é maravilhosa!' },
  { name: 'Edson Gonçalves', date: 'há 3 meses', rating: 5, text: 'Fui muito bem recebido na clínica do Dr. Marcelo. Profissional atencioso, atendimento excelente e preço justo.' },
  { name: 'Daniel Braga', date: 'há 5 meses', rating: 5, text: 'Sou grato pelo excelente atendimento da Dra. Sabrina e pelo cuidado com meu filho.' },
  { name: "Françuá A'raújo", date: 'há 6 meses', rating: 5, text: 'Minha melhor experiência com dentista. Excelente profissional, do atendimento até o fim dos procedimentos. Implante rápido e sem dor.' },
  { name: 'Gizele Batista', date: 'há 2 meses', rating: 5, text: 'Excelente atendimento, profissional excepcional Dr. Marcelo Bezerra.' },
];
