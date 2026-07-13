export type EpiId =
  | "capacete"
  | "colete"
  | "oculos"
  | "botas"
  | "protetor-auricular"
  | "mascara"
  | "luvas";

export interface EpiDefinition {
  id: EpiId;
  nome: string;
  descricao: string;
}

export interface EpiDetection extends EpiDefinition {
  confianca: number;
  detectado: boolean;
}

export type Step = "inicio" | "verificacao" | "acesso";
