import type { EpiDefinition } from "../types";

export const EPIS: EpiDefinition[] = [
  { id: "capacete", nome: "Capacete", descricao: "Proteção da cabeça" },
  { id: "colete", nome: "Colete", descricao: "Proteção do tronco" },
  { id: "oculos", nome: "Óculos", descricao: "Proteção ocular" },
  { id: "botas", nome: "Botas", descricao: "Proteção dos pés" },
  {
    id: "protetor-auricular",
    nome: "Protetor Auricular",
    descricao: "Proteção auditiva",
  },
  { id: "mascara", nome: "Máscara", descricao: "Proteção respiratória" },
  { id: "luvas", nome: "Luvas", descricao: "Proteção das mãos" },
];

export const TARGET_CONFIDENCE: Record<string, number> = {
  capacete: 97,
  colete: 94,
  oculos: 93,
  botas: 91,
  "protetor-auricular": 95,
  mascara: 96,
  luvas: 90,
};
