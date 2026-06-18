export interface Step {
  id: number;
  icon: string;
  title: string;
  description: string;
}

export const steps: Step[] = [
  {
    id: 1,
    icon: "Search",
    title: "Diagnóstico",
    description:
      "Entendemos seu negócio, seus processos e suas necessidades. Cada empresa é única e merece uma análise cuidadosa.",
  },
  {
    id: 2,
    icon: "Settings",
    title: "Implantação Assistida",
    description:
      "Configuramos e implantamos o sistema junto com sua equipe. Você não fica sozinho em nenhum momento.",
  },
  {
    id: 3,
    icon: "GraduationCap",
    title: "Treinamento",
    description:
      "Capacitamos seus colaboradores para usar o sistema com segurança. Cada pessoa recebe atenção individual.",
  },
  {
    id: 4,
    icon: "Headphones",
    title: "Suporte Contínuo",
    description:
      "Nossa equipe está sempre disponível. Dúvidas, ajustes e evoluções fazem parte do nosso compromisso diário.",
  },
];
