export interface Testimonial {
  id: number;
  quote: string;
  name: string;
  role: string;
  company: string;
  city: string;
}

export const testimonials: Testimonial[] = [
  {
    id: 1,
    quote:
      "A Prodan é mais do que um fornecedor de software. É um parceiro que entende o nosso negócio. O suporte é rápido, a equipe é atenciosa e a gente sabe que pode contar com eles.",
    name: "Carlos Eduardo Machado",
    role: "Diretor Comercial",
    company: "Comercial Machado",
    city: "Ijuí, RS",
  },
  {
    id: 2,
    quote:
      "Usamos o sistema da Prodan há mais de 15 anos. A estabilidade e a evolução constante nos dão segurança para crescer. O atendimento é sempre direto e eficiente.",
    name: "Fernanda Bortolini",
    role: "Gerente Administrativa",
    company: "Cooperativa AgroBort",
    city: "Cruz Alta, RS",
  },
  {
    id: 3,
    quote:
      "O que mais valorizamos é a proximidade. Quando precisamos, falamos com alguém que conhece nossa operação. Isso faz toda a diferença no dia a dia.",
    name: "Roberto Schneider",
    role: "Proprietário",
    company: "Schneider Materiais de Construção",
    city: "Santa Rosa, RS",
  },
];
