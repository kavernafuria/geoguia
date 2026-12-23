export type CountryCode =
  | 'ZA'
  | 'AU'
  | 'NZ'
  | 'BR'
  | 'CO'
  | 'MX'
  | 'US'
  | 'CA'
  | 'SE'
  | 'NO'
  | 'FI'
  | 'PL'
  | 'CZ'
  | 'SK'
  | 'JP'
  | 'KR'
  | 'TW'
  | 'TH'
  | 'ID'
  | 'MY'
  | 'KH'
  | 'PT'
  | 'ES'
  | 'FR'
  | 'IT'
  | 'RU'
  | 'UA'
  | 'BG'
  | 'RS'
  | 'GB'
  | 'IE'
  | 'UY'
  | 'AR'
  | 'CL'
  | 'PE'
  | 'EC'
  | 'BO'
  | 'EE'
  | 'LV'
  | 'LT'
  | 'DE'
  | 'AT'
  | 'CH'
  | 'NL'
  | 'BE'
  | 'LU'
  | 'DK'
  | 'IS'
  | 'HU'
  | 'RO'
  | 'HR'
  | 'SI'
  | 'GR'
  | 'AL'
  | 'ME'
  | 'MK'
  | 'BW'
  | 'LS'
  | 'SZ'
  | 'NA'
  | 'GH'
  | 'NG'
  | 'SN'
  | 'KE'
  | 'UG'
  | 'RW'
  | 'TN'
  | 'IN'
  | 'BD'
  | 'LK'
  | 'BT'
  | 'PH'
  | 'SG'
  | 'VN'
  | 'MN'
  | 'TR'
  | 'IL'
  | 'JO'
  | 'AE'
  | 'GT'
  | 'CR'
  | 'PA'
  | 'DO'
  | 'PR'
  | 'KZ'
  | 'KG'
  | 'OM'
  | 'QA'
  | 'FO'
  | 'GL'
  | 'CW'
  | 'RE'
  | 'GU'
  | 'MT'
  | 'CY'
  | 'PY'
  | 'BA'
  | 'GE';

export type ClueCategory =
  | 'bollards'
  | 'roadLines'
  | 'signs'
  | 'plates'
  | 'poles'
  | 'googleCar';

export type ScriptFamily =
  | 'Latino'
  | 'Cirílico'
  | 'Grego'
  | 'Árabe'
  | 'Hebraico'
  | 'Devanagari'
  | 'Bengali'
  | 'Cingalês'
  | 'Tibetano'
  | 'Japonês'
  | 'Hangul'
  | 'Chinês'
  | 'Tailandês'
  | 'Khmer'
  | 'Georgiano';

export type RoadLineType =
  | 'borda-amarela'
  | 'centro-amarelo'
  | 'borda-branca'
  | 'tracejada-curta';

export type CameraGenerationId = 'gen1' | 'gen2' | 'gen3' | 'gen4' | 'shitcam';

export interface ClueEntry {
  title: string;
  summary: string;
  tags: string[];
  svgId: string;
  /** Opcional: caminho/URL de imagem real (.webp em /public/images/... ou CDN) */
  imageUrl?: string;
  imageCaption?: string;
  imageCredit?: string;
}

export interface MetaPoint {
  title: string;
  detail: string;
  level: 'Básico' | 'Intermediário' | 'Region Guessing';
}

export interface Country {
  code: CountryCode;
  isoNumeric: string;
  name: string;
  englishName: string;
  flag: string;
  continent: 'África' | 'Oceania' | 'América do Sul' | 'América do Norte' | 'Europa' | 'Ásia';
  hemisphere: 'Sul' | 'Norte';
  duelId: string;
  script: ScriptFamily;
  roadLineType: RoadLineType;
  cameraGenerations?: CameraGenerationId[];
  // GeoTips quick facts
  drivingSide: 'Esquerda' | 'Direita';
  domain: string;
  phoneCode: string;
  languages: string[];
  currency: string;
  speedUnit: 'km/h' | 'mph';
  streetWords: string[];
  uniqueChars?: string[];
  // Plonk It style summary
  goldenTip: string;
  metaPoints: MetaPoint[];
  // GeoHints style categorized visual clues
  clues: Record<ClueCategory, ClueEntry>;
}

export interface ComparisonCell {
  text: string;
  highlight?: boolean;
  svgId?: string;
  imageUrl?: string;
  imageCaption?: string;
}

export interface ComparisonRow {
  label: string;
  category?: ClueCategory;
  values: Partial<Record<CountryCode, ComparisonCell>>;
}

export interface EliminatorClue {
  id: string;
  label: string;
  category: ClueCategory;
  matches: CountryCode[];
  explanation: string;
}

export interface Duel {
  id: string;
  title: string;
  subtitle: string;
  badge: string;
  isIslandDuel?: boolean;
  countries: CountryCode[];
  whyConfusing: string;
  quickRule: string;
  comparisonRows: ComparisonRow[];
  eliminatorClues: EliminatorClue[];
}

export const CLUE_CATEGORIES: {
  id: ClueCategory;
  label: string;
  shortLabel: string;
  description: string;
}[] = [
  {
    id: 'roadLines',
    label: 'Linhas de Estrada',
    shortLabel: 'Linhas',
    description: 'Cores e padrões de faixas externas e centrais no asfalto.',
  },
  {
    id: 'bollards',
    label: 'Bollards (Balizadores)',
    shortLabel: 'Bollards',
    description: 'Postes refletores nas margens das rodovias.',
  },
  {
    id: 'signs',
    label: 'Placas de Trânsito',
    shortLabel: 'Placas',
    description: 'Velocidade, PARE/ALTO, Dê a Preferência e fundo de aviso.',
  },
  {
    id: 'plates',
    label: 'Placas Veiculares',
    shortLabel: 'Carros / Placas',
    description: 'Cores, faixas laterais (UE/Mercosul) e placa dianteira.',
  },
  {
    id: 'poles',
    label: 'Postes e Infraestrutura',
    shortLabel: 'Postes',
    description: 'Postes de energia, costas das placas e suportes típicos.',
  },
  {
    id: 'googleCar',
    label: 'Google Car e Câmera',
    shortLabel: 'Google Car',
    description: 'Antenas, geração de câmera e detalhes do veículo.',
  },
];
