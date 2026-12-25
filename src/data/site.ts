export const site = {
  // Site & Company Info
  info: {
    name: "Empresa",
    fullName: "Nome da Empresa Ltda",
    slogan: "Seu slogan aqui",
    description: "Breve descrição sobre os serviços e soluções oferecidos pela empresa.",
    url: "https://www.exemplo.com.br",
  },

  // Contact
  contact: {
    phone: "+5500900000000",
    phoneDisplay: "(00) 90000-0000",
    email: "contato@exemplo.com.br",
  },

  // Legal Data
  data: {
    cnpj: "00000000000000",
    cnpjDisplay: "00.000.000/0000-00",
    legalName: "Nome da Empresa Ltda",
    addressLocality: "Sua Cidade",
    addressRegion: "UF",
    areaServed: "Sua Cidade, Seu Estado",
  },

  // Locations
  cities: [
    {
      name: "Cidade 1",
      description: "Descrição do atendimento ou serviços nesta região.",
    },
    {
      name: "Cidade 2",
      description: "Descrição do atendimento ou serviços nesta região.",
    },
  ],

  // Social
  socials: {
    username: "@suaempresa",
    instagram: "https://www.instagram.com/suaempresa/",
    github: "https://github.com/suaempresa",
    linkedin: "https://www.linkedin.com/company/suaempresa/",
  },
} as const;