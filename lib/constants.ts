import tomemeiImg from "@/public/tomemei.png";
import lalieImg from "@/public/lalie.png";

export const NAV_ITEMS = [
  { label: "~/sobre", href: "#sobre", id: "sobre" },
  { label: "~/projetos", href: "#projetos", id: "projetos" },
  { label: "~/experiencia", href: "#experiencia", id: "experiencia" },
  { label: "~/stack", href: "#stack", id: "stack" },
  { label: "~/contato", href: "#contato", id: "contato" },
] as const;

export const BUILD_LOG_LINES = [
  { text: "iniciando interface...", check: false, delay: 400 },
  { text: "checkout: mercado pago", check: true, delay: 900 },
  { text: "estoque: sincronização em tempo real", check: true, delay: 700 },
  { text: "design tokens: bloqueados", check: true, delay: 600 },
  { text: "renderizando Matheus Lemes — Front-end Developer", check: false, delay: 800 },
] as const;

export const PROJECTS = [
  {
    id: "bee-tomeimei",
    title: "Bee / Tom&Mei",
    subtitle: "E-commerce Full-Stack",
    badge: "Em produção",
    align: "left" as const,
    mockupUrl: "base-mini.vercel.app",
    mockupColor: "#6B9E97",
    image: tomemeiImg,
    terminalLines: [
      { text: "$ deploy base-mini", check: false },
      { text: "checkout: mercado pago", check: true },
      { text: "estoque: tempo real", check: true },
    ],
    description:
      "E-commerce completo de roupas infantis: catálogo, carrinho, checkout e pagamento real.",
    bullets: [
      "Checkout com Mercado Pago (Payment Brick + webhook de confirmação)",
      "Estoque em tempo real por tamanho, com baixa automática",
      "Cálculo de frete via API Melhor Envio",
      "Painel admin protegido por middleware (produtos, estoque, pedidos, insumos)",
      "E-mails transacionais automáticos",
    ],
    stack: [
      "Next.js 16",
      "TypeScript",
      "Supabase",
      "Tailwind CSS v4",
      "Zustand",
      "Mercado Pago SDK",
    ],
    links: {
      code: "https://github.com/matheuslemes1/base-mini",
      demo: "https://base-mini.vercel.app",
    },
  },
  {
    id: "lalie-admin",
    title: "Laliê Admin",
    subtitle: "Painel de Gestão",
    badge: "Papelaria personalizada",
    align: "right" as const,
    mockupUrl: "lalie-admin.vercel.app",
    mockupColor: "#8FCFC3",
    image: lalieImg,
    terminalLines: [
      { text: "$ init lalie-admin", check: false },
      { text: "orçamentos: autocomplete", check: true },
      { text: "métricas: tempo real", check: true },
    ],
    description:
      "Sistema interno para controlar despesas, catálogo, clientes e orçamentos.",
    bullets: [
      "Dashboard com métricas em tempo real",
      "Orçamentos com autocomplete de cliente + busca automática de CEP",
      "Exportação em PDF e compartilhamento nativo",
      "Margem de lucro por produto com indicador visual",
      "Server Components + Client Components",
    ],
    stack: [
      "Next.js 16",
      "TypeScript",
      "Supabase",
      "React Hook Form + Zod",
      "jsPDF",
    ],
    links: {
      code: "https://github.com/matheuslemes1/lalie",
      demo: null,
    },
  },
] as const;

/** Items for the infinite marquee ticker in the Stack section */
export const STACK_TICKER_ITEMS = [
  { name: "React",        icon: "/icons/react.svg",      color: "#61DAFB" },
  { name: "Next.js",      icon: "/icons/nextjs.svg",     color: "#E7ECEF" },
  { name: "TypeScript",   icon: "/icons/typescript.svg", color: "#3178C6" },
  { name: "Tailwind CSS", icon: "/icons/tailwind.svg",   color: "#06B6D4" },
  { name: "Angular",      icon: "/icons/angular.svg",    color: "#DD0031" },
  { name: "Go",           icon: "/icons/go.svg",         color: "#00ADD8" },
  { name: "Supabase",     icon: "/icons/supabase.svg",   color: "#3ECF8E" },
  { name: "PostgreSQL",   icon: "/icons/postgresql.svg", color: "#4169E1" },
  { name: "Python",       icon: "/icons/python.svg",     color: "#3776AB" },
  { name: "Vercel",       icon: "/icons/vercel.svg",     color: "#E7ECEF" },
  { name: "Git",          icon: "/icons/git.svg",        color: "#F05032" },
  { name: "Zustand",      icon: "/icons/zustand.svg",    color: "#8FCFC3" },
] as const;

export const EXPERIENCE = [
  {
    id: "az-tecnologia",
    role: "Desenvolvedor Júnior",
    company: "AZ Tecnologia LTDA",
    period: "Out 2024 – Jul 2026",
    current: true,
    highlight: "Portal Interno e Sistema de Design da COTIN",
    bullets: [
      "Liderou a arquitetura de front-end do Portal Interno (React, TypeScript, Chakra UI)",
      "Refatorou e otimizou responsividade do Sistema de Design Cotin — componentes reutilizáveis, tokens de estilo, padronização visual",
      "Implementou Context API e integração com APIs RESTful para fluxos assíncronos",
    ],
  },
  {
    id: "engelmig",
    role: "Assistente Administrativo",
    company: "Engelmig Energia",
    period: "Abr 2018 – Set 2024",
    current: false,
    highlight: null,
    bullets: [
      "Auditou planilhas financeiras e relatórios de produção",
      "Otimizou controle logístico de estoque",
      "Geriu escalas operacionais entre setores técnicos e administrativos",
    ],
  },
] as const;

export const STACK_CATEGORIES = [
  {
    label: "Front-end",
    items: [
      "React",
      "Next.js",
      "Angular",
      "TypeScript",
      "JavaScript (ES6+)",
      "HTML5",
      "CSS3",
      "Tailwind CSS",
      "Chakra UI",
    ],
  },
  {
    label: "Arquitetura",
    items: [
      "Context API",
      "APIs RESTful",
      "Sistemas de Design",
      "Git / GitHub",
      "Scrum / Kanban",
    ],
  },
  {
    label: "Análise",
    items: [
      "Análise de Dados",
      "Otimização de Processos",
      "Visão Sistêmica",
    ],
  },
  {
    label: "Explorando agora",
    items: ["Go (Golang)"],
    highlight: true,
  },
] as const;

export const CONTACT = {
  linkedin: "https://linkedin.com/in/4matheuslemes",
  github: "https://github.com/4matheuslemes",
  email: "molemes8@gmail.com",
  location: "Campo Grande, MS",
  cv: "/cv-matheus-lemes.pdf",
} as const;
