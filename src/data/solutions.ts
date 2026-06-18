export interface Solution {
  id: number;
  icon: string;
  title: string;
  description: string;
}

export const solutions: Solution[] = [
  {
    id: 1,
    icon: "ShoppingCart",
    title: "ERP para Comércio",
    description:
      "Gestão completa de vendas, estoque e fiscal para o varejo. Controle seu negócio com eficiência e segurança.",
  },
  {
    id: 2,
    icon: "Wheat",
    title: "Gestão Agronegócio",
    description:
      "Soluções especializadas para cooperativas e empresas do setor agrícola. Do campo à gestão financeira.",
  },
  {
    id: 3,
    icon: "FileText",
    title: "Emissão de Documentos Fiscais",
    description:
      "NF-e, NFC-e, CT-e e demais documentos fiscais eletrônicos. Sempre em conformidade com a legislação.",
  },
  {
    id: 4,
    icon: "Package",
    title: "Controle de Estoque",
    description:
      "Gestão de inventário precisa e automatizada. Saiba exatamente o que entra e sai do seu estoque.",
  },
  {
    id: 5,
    icon: "Monitor",
    title: "Integração com Hardware",
    description:
      "Balanças, impressoras fiscais, leitores e periféricos integrados ao seu sistema de gestão.",
  },
  {
    id: 6,
    icon: "Headphones",
    title: "Suporte e Implantação",
    description:
      "Equipe dedicada para implantação assistida, treinamento e suporte técnico contínuo.",
  },
];
