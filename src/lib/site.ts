/* -------------------------------------------------------------------------
 *  ARQUIVO CENTRAL DE CONTEÚDO
 *  Tudo que muda com frequência (contato, preços, textos, depoimentos, FAQ)
 *  fica aqui. Não é preciso mexer nos componentes para atualizar o site.
 * ---------------------------------------------------------------------- */

export const site = {
  name: "BemVê",
  shortName: "BemVê",
  /** Domínio da landing page (configurado na Vercel). */
  domain: "www.bemvetelemedicina.com.br",
  url: "https://www.bemvetelemedicina.com.br",

  /* Campos vazios ficam escondidos no site até serem preenchidos. */

  /** E-mail de contato. */
  email: "contato@bemvetelemedicina.com.br",

  /** WhatsApp de atendimento. Formato internacional, só dígitos. */
  whatsapp: "5518936302984",
  whatsappLabel: "(18) 93630-2984",

  /** Consultório virtual (plataforma de teleconsulta), botão do menu. Vazio = botão sem link. */
  clinicUrl: "https://clinica.bemvetelemedicina.com.br/",

  /** ⚠️ PENDENTE: endereço que aparece no rodapé. */
  address: "",

  /** Redes sociais (rodapé). Link vazio não aparece. */
  social: {
    /** @soubemve */
    instagram: "https://www.instagram.com/soubemve/",
    facebook: "",
    linkedin: "",
  },

  /** Dados jurídicos que aparecem no rodapé. */
  legal: {
    /** ⚠️ PENDENTE */
    razaoSocial: "",
    projeto: "",
    cnpj: "62.798.539/0001-95",
    /** ⚠️ PENDENTE: médico responsável técnico (nome e CRM). */
    responsavelTecnico: "",
  },

  description:
    "Seu médico, onde você estiver: pronto atendimento online 24h, mais de 30 especialidades e atendimento por vídeo. Planos a partir de R$ 39,90/mês com crédito mensal para medicamentos, sem carência e 100% digital.",

  hours: {
    urgencia: "Pronto atendimento 24h, todos os dias",
    administrativo: "Administrativo: segunda a sexta, 9h às 18h",
  },
} as const;

/** Link do WhatsApp com mensagem pronta. Sem número cadastrado, o botão aparece mas fica sem link. */
export const waLink = (msg: string): string | undefined =>
  site.whatsapp ? `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(msg)}` : undefined;

/** Link opcional: vazio vira `undefined`, e o botão aparece sem link. */
export const optLink = (url: string): string | undefined => url || undefined;

/* ------------------------------------------------------------------ NAV */
export const navLinks = [
  { label: "Quem somos", href: "#quem-somos" },
  { label: "Como funciona", href: "#como-funciona" },
  { label: "Cobertura", href: "#cobertura" },
  { label: "Medicamentos", href: "#medicamentos" },
  { label: "Planos", href: "#planos" },
  { label: "Carreira", href: "#consultor" },
  // { label: "Saúde Visual", href: "#saude-visual" },
] as const;

/* ---------------------------------------------------------------- STATS */
export const heroHighlights = [
  "Médico online em poucos minutos",
  "Crédito mensal para medicamentos",
  "30% de desconto em exames",
  "Atendimento 24h, todos os dias",
  "Mais de 30 especialidades médicas",
  "Regulamentado pelo Conselho Federal de Medicina",
  "Cobertura nacional",
] as const;

export const stats = [
  { value: 24, suffix: "h", label: "Pronto atendimento", hint: "Clínico Geral, Generalista, Médico da Família, Pediatria, Geriatria, Psicologia e Nutrição Orientativa." },
  { value: 30, prefix: "+", label: "Especialidades", hint: "De Cardiologia a Pediatria." },
  { value: 0, suffix: "", label: "Carência e coparticipação", hint: "Use no mesmo dia da contratação" },
] as const;

/* ----------------------------------------------------- REDE CREDENCIADA */
/** Rede PBM parceira (aparece no selo da seção de rede credenciada). */
export const pbmNetwork = "Vidalink";

/** ⚠️ CONFIRMAR: redes que fazem parte da rede credenciada Vidalink (lista de referência, confirmar com a BemVê). */
export const pharmacyChains = [
  "Drogaria São Paulo",
  "Drogaria Glória",
  "Droga Raia",
  "Drogasil",
  "Pacheco",
  "Pague Menos",
  "Panvel",
  "Ultrafarma",
  "Araujo",
];

/** Farmácias credenciadas por cidade (cards com endereço). Para adicionar uma cidade, copie um bloco. */
export const localPharmacies: { city: string; stores: { name: string; address: string; district: string }[] }[] = [
  {
    city: "Assis/SP",
    stores: [
      { name: "Drogaria São Paulo", address: "Av. Rui Barbosa, 1382", district: "Centro" },
      { name: "Drogaria Glória", address: "Av. Rui Barbosa, 649", district: "Centro" },
    ],
  },
];

/* --------------------------------------------------------------- PLANOS */
/**
 * Medicina online + Farmácia + PBM. Cada tipo de plano tem 3 níveis de crédito
 * Preços "a partir de" confirmados pelo material da BemVê: Individual 39,90 · Casal 59,90 · Familiar 79,90.
 * Níveis 2 e 3 conferidos nas páginas de checkout em 09/12/2026.
 * mensal para medicamentos (base: Crédito 01 = R$ 120, 02 = R$ 250, 03 = R$ 400 por pessoa).
 */
export type PlanTier = {
  /** Código interno do plano (A01 a A09). */
  code: string;
  /** Nível de crédito: 1, 2 ou 3. */
  level: 1 | 2 | 3;
  /** Mensalidade, ex.: "49,90". */
  price: string;
  /** Crédito mensal para medicamentos, ex.: "120,00". */
  credit: string;
  /** Link de checkout. Sem link, o botão abre o WhatsApp. */
  checkoutUrl?: string;
};

export type PlanGroup = {
  id: "individual" | "casal" | "familia";
  name: string;
  who: string;
  coverage: string;
  tiers: PlanTier[];
};

export const planGroups: PlanGroup[] = [
  {
    id: "individual",
    name: "Individual",
    who: "Para o titular",
    coverage: "Consultas ilimitadas para o titular",
    tiers: [
      { code: "A01", level: 1, price: "39,90", credit: "120,00", checkoutUrl: "https://clinica.bemvetelemedicina.com.br/checkout/235c61b3-7b11-41a7-b2a7-ce7f1eec2725/" },
      { code: "A02", level: 2, price: "49,90", credit: "250,00", checkoutUrl: "https://clinica.bemvetelemedicina.com.br/checkout/c3c330b3-7e1b-4a3b-8bab-43385968dd93/" },
      { code: "A03", level: 3, price: "59,90", credit: "400,00", checkoutUrl: "https://clinica.bemvetelemedicina.com.br/checkout/5ca08c03-a14f-4eb3-bb8e-c5569d75666f/" },
    ],
  },
  {
    id: "casal",
    name: "Casal",
    who: "Titular + cônjuge",
    coverage: "Consultas ilimitadas para titular + cônjuge",
    tiers: [
      { code: "A04", level: 1, price: "59,90", credit: "240,00", checkoutUrl: "https://clinica.bemvetelemedicina.com.br/checkout/357cf321-919b-4629-89fc-a10c0a7eea39/" },
      { code: "A05", level: 2, price: "69,90", credit: "500,00", checkoutUrl: "https://clinica.bemvetelemedicina.com.br/checkout/80b70348-e7d7-46fd-aa58-aab8c59704fd/" },
      { code: "A06", level: 3, price: "79,90", credit: "800,00", checkoutUrl: "https://clinica.bemvetelemedicina.com.br/checkout/375c6807-e3c5-460e-bea8-dba49f7a697e/" },
    ],
  },
  {
    id: "familia",
    name: "Familiar",
    who: "Titular + 3 dependentes",
    coverage: "Consultas ilimitadas para titular + 3 dependentes",
    tiers: [
      { code: "A07", level: 1, price: "79,90", credit: "480,00", checkoutUrl: "https://clinica.bemvetelemedicina.com.br/checkout/2c32746d-e13c-4de7-aeb8-95bf938c3884/" },
      /* ⚠️ CONFIRMAR: o link do A08 veio igual ao do A07 (checkout mostra 79,90 / crédito 120). Falta o link certo (89,90 / crédito 250). */
      { code: "A08", level: 2, price: "89,90", credit: "1.000,00", checkoutUrl: "https://clinica.bemvetelemedicina.com.br/checkout/2c32746d-e13c-4de7-aeb8-95bf938c3884/" },
      { code: "A09", level: 3, price: "99,90", credit: "1.600,00", checkoutUrl: "https://clinica.bemvetelemedicina.com.br/checkout/e2aa3252-5e4d-4562-906d-2d76ef8f75d6/" },
    ],
  },
];

/** Recursos comuns a todos os planos com PBM. */
export const planFeatures = [
  "Pronto atendimento 24h",
  "Mais de 30 especialidades médicas",
  "Crédito aceito em +25 mil farmácias",
  "30% de desconto em exames",
  "Sem carência",
];

/** Menor mensalidade, usada no hero e na descrição do site. */
export const lowestPrice = "39,90";

export const companyPlan = {
  name: "Plano Empresarial",
  price: "Sob consulta",
  summary: "Saúde e medicamentos como benefício, com custo previsível.",
  features: [
    "Cobertura completa para os colaboradores",
    "Pronto atendimento 24h para toda a equipe",
    "Mais de 30 especialidades e saúde mental",
    "Painel de gestão e relatórios de uso",
  ],
  cta: "Falar com consultor",
};

/* -------------------------------------------------------- ESPECIALIDADES */
export const specialties = [
  "Angiologia",
  "Alergologia",
  "Alergologia Infantil",
  "Cardiologia",
  "Dermatologia",
  "Endocrinologia",
  "Endocrinologia Infantil",
  "Geriatria",
  "Ginecologia",
  "Hematologia",
  "Infectologia",
  "Nefrologia",
  "Neurologia",
  "Neurologia Infantil",
  "Nutricionista",
  "Ortopedia",
  "Ortopedia Infantil",
  "Psicologia",
  "Fisioterapia",
  "Psicologia Infantil",
  "Psiquiatria",
  "Psiquiatria Infantil",
  "Reumatologia",
  "Reumatologia Infantil",
  "Gastroenterologia",
  "Gastroenterologia Infantil",
  "Sexóloga Clínica",
  "Nutróloga",
  "Otorrinolaringologia",
  "Pediatria",
  "Urologia",
  "Fisiatria",
  "Pneumologia",
  "Pneumologia Infantil",
  "Clínica Médica",
] as const;

/* ------------------------------------------------------------- COBERTURA */
type NetworkItem = {
  title: string;
  desc: string;
  /** Se preenchido, o card vira um link para o WhatsApp com esta mensagem. */
  whatsappMsg?: string;
};

export const network: NetworkItem[] = [
  { title: "Rede de farmácias", desc: "Descontos em medicamentos nas principais redes do país." },
  { title: "Drogarias de bairro", desc: "Parceiros locais para quem está longe dos grandes centros." },
  { title: "Novos parceiros", desc: "Rede em expansão contínua por todas as regiões." },
  {
    title: "Profissional de Carreira",
    desc: "Seja um consultor BemVê na sua região e conquiste uma renda recorrente vitalícia.",
    whatsappMsg: "Olá! Vim pelo site e quero ser um consultor BemVê.",
  },
];

/* ----------------------------------------------------------- DEPOIMENTOS */
export const testimonials = [
  {
    name: "Claudia Ferreira",
    city: "Salvador, BA",
    text:
      "Recomendo demais para qualquer pessoa que queira atenção médica de verdade. As consultas são fáceis de acessar pelo celular e é tudo muito rápido.",
  },
  {
    name: "Mário Alves",
    city: "Curitiba, PR",
    text:
      "Ser cliente da BemVê foi a escolha certa para mim e para minha família. Conseguimos atendimento médico sem precisar correr riscos em hospitais.",
  },
  {
    name: "Jullya Santana",
    city: "Recife, PE",
    text:
      "Com o meu salário não consigo pagar um plano de saúde tradicional. A BemVê é exatamente o que eu precisava: qualidade sem depender só do SUS.",
  },
] as const;

/* ------------------------------------------------------------------- FAQ */
export const faq = [
  {
    q: "A BemVê é um plano de saúde?",
    a: "Não. A BemVê é um serviço de medicina online por assinatura, regulamentado pelo Conselho Federal de Medicina (Resolução CFM nº 2.314/2022). Não substitui um plano de saúde nem atende urgências que exijam socorro presencial. Nesses casos, procure o pronto-socorro mais próximo, ligue 192 (SAMU) ou 193 (Corpo de Bombeiros).",
  },
  {
    q: "Como eu posso adquirir o medicamento?",
    a: "Para adquirir o medicamento, é preciso ter a receita eletrônica gerada em uma consulta na Clínica BemVê. Com ela, você pode comprar o medicamento em mais de 25 mil farmácias credenciadas em todo o Brasil. Se a farmácia da sua preferência ainda não for credenciada, é possível solicitar o credenciamento dela. Garantimos a aquisição da medicação: o crédito só pode ser usado na compra de medicamentos e não pode ser utilizado para outras finalidades.",
  },
  {
    q: "Tem carência ou taxa de adesão?",
    a: "Nenhuma das duas. A assinatura é liberada logo após a confirmação do pagamento e você já pode consultar no mesmo dia.",
  },
  {
    q: "Quantas consultas eu posso fazer?",
    a: "No Pronto Atendimento 24h, as consultas são ilimitadas. Para consultas com especialistas, após o encaminhamento do clínico no Pronto Atendimento 24h, o seu plano inclui a primeira consulta com a especialidade e um retorno em até 30 dias.",
  },
  {
    q: "O médico pode emitir receita e atestado?",
    a: "Sim. Receitas, pedidos de exame e atestados são emitidos com assinatura digital certificada (ICP-Brasil) e têm validade em todo o território nacional.",
  },
  {
    q: "Tenho desconto em exames?",
    a: "Sim. Assinantes BemVê têm 30% de desconto em exames.",
  },
  {
    q: "Preciso instalar algum aplicativo?",
    a: "Não é obrigatório. A consulta acontece pelo navegador do celular, tablet ou computador: basta ter câmera, microfone e internet.",
  },
  {
    q: "Como faço para agendar com especialista?",
    a: "Para consultar com Clínico Geral, Médico da Família, Pediatra ou Geriatra, acesse diretamente o Pronto Atendimento. Em até 10 minutos você já estará sendo atendido, 24h por dia. Psicologia Orientativa e Nutrição Orientativa estão disponíveis de segunda a sexta, das 9h às 23h.\n\nPara consultar com especialista, acesse o Pronto Atendimento. Ao relatar seu quadro clínico para o clínico, ele irá identificar a melhor conduta para te direcionar da forma mais adequada. Caso o médico identifique a necessidade de encaminhamento para um especialista, nossa equipe entrará em contato pelo WhatsApp para agendar no melhor dia e horário para você.",
  },
] as const;
