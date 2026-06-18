export interface Client {
  id: number;
  name: string;
  sector: string;
}

export const clients: Client[] = [
  { id: 1, name: "Comercial Machado", sector: "Comércio" },
  { id: 2, name: "Cooperativa AgroBort", sector: "Agronegócio" },
  { id: 3, name: "Schneider Materiais", sector: "Comércio" },
  { id: 4, name: "Agropecuária Missões", sector: "Agronegócio" },
  { id: 5, name: "Supermercado Bom Preço", sector: "Varejo" },
  { id: 6, name: "Distribuidora Planalto", sector: "Distribuição" },
  { id: 7, name: "Cerealista Noroeste", sector: "Agronegócio" },
  { id: 8, name: "Auto Peças Central", sector: "Comércio" },
  { id: 9, name: "Farmácia São Lucas", sector: "Saúde" },
  { id: 10, name: "Rede Constrular", sector: "Construção" },
  { id: 11, name: "Cooperativa Tritícola", sector: "Agronegócio" },
  { id: 12, name: "Madeireira Sul", sector: "Comércio" },
];

export const clientStats = {
  headline: "Mais de 300 empresas confiam na Prodan",
  subheadline:
    "Presente em diversos estados brasileiros, atendemos empresas do agronegócio, comércio e serviços com a mesma dedicação desde 1986.",
};
