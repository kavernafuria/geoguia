import { CameraGenerationId, CountryCode } from '../types/geo';

export interface CameraGenerationMeta {
  id: CameraGenerationId;
  shortLabel: string;
  title: string;
  years: string;
  color: string;
  badgeBg: string;
  imageUrl: string;
  imageCaption: string;
  summary: string;
  cues: string[];
  killerRule: string;
  highlightCountries: CountryCode[];
}

export const CAMERA_GENERATIONS: CameraGenerationMeta[] = [
  {
    id: 'gen4',
    shortLabel: 'Gen 4',
    title: 'Geração 4 (Câmera Azul / Atual)',
    years: '2021 – Hoje',
    color: '#1D4ED8',
    badgeBg: 'bg-[#1D4ED8] text-white',
    imageUrl: '/images/generations/gen-4.jpg',
    imageCaption: 'Gen 4 na mesma rua: altíssima nitidez, céu azul vivo e cores saturadas.',
    summary:
      'A câmera mais moderna do Google. Tem resolução muito alta, cores vibrantes, contraste equilibrado (HDR) e céu azul intenso.',
    cues: [
      'Placas distantes continuam perfeitamente legíveis ao dar zoom.',
      'Borrão inferior menor e limpo — ou capota de caminhonete branca/azul (KZ, PA, EC, NA, RW).',
      'Elimina países que pararam na Gen 3 (como Bolívia, Ucrânia, Botsuana, Gana e Quirguistão).',
    ],
    killerRule:
      'Caiu em Gen 4 no mundo cirílico de estepe? Descarte Quirguistão e Ucrânia na hora (olhe Cazaquistão ou Rússia).',
    highlightCountries: ['US', 'BR', 'DE', 'FR', 'AU', 'JP', 'KZ', 'PA', 'NA', 'RW', 'QA', 'OM'],
  },
  {
    id: 'gen3',
    shortLabel: 'Gen 3',
    title: 'Geração 3 (Padrão Clássico de Metas)',
    years: '2010 – 2022',
    color: '#0B5D3B',
    badgeBg: 'bg-[#0B5D3B] text-white',
    imageUrl: '/images/generations/gen-3.jpg',
    imageCaption: 'Gen 3 na mesma rua: boa nitidez HD, porém com cores mais frias e neutras.',
    summary:
      'Boa definição HD, mas menos saturada que a Gen 4. É a geração onde vivem quase todos os metas clássicos de carro, antenas e roof racks.',
    cues: [
      'Cores levemente mais frias/acinzentadas que o azul vibrante da Gen 4.',
      'Concentra os famosos roof racks (Gana, Guatemala, Rep. Dominicana, Mongólia, Quirguistão, Faroé), carro vermelho (Ucrânia) e carro preto (AR/UY/JO).',
      'Única geração oficial com os famosos "Sky Rifts" (rasgos no céu em Albânia, Montenegro e Senegal).',
    ],
    killerRule:
      'Países 100% Gen 3 (sem Gen 4 oficial): Bolívia, Botsuana, Lesoto, Eswatini, Ucrânia, Quirguistão, Gana, Uganda, Guatemala, Rep. Dominicana e Faroé.',
    highlightCountries: ['BO', 'UA', 'GH', 'KG', 'GT', 'DO', 'FO', 'BW', 'MN', 'AL', 'ME', 'JO'],
  },
  {
    id: 'gen2',
    shortLabel: 'Gen 2',
    title: 'Geração 2 (Borrão Circular & Halo no Céu)',
    years: '2008 – 2011',
    color: '#D97706',
    badgeBg: 'bg-[#D97706] text-white',
    imageUrl: '/images/generations/gen-2.jpg',
    imageCaption: 'Gen 2 na mesma rua: textura mais suave, alto contraste nas sombras e halo claro no céu.',
    summary:
      'Fácil de bater o olho: resolução média/granulada, um grande círculo perfeito de borrão sob o carro e um clarão ou arco-íris circular (halo) no céu.',
    cues: [
      'Olhe para baixo: o borrão embaixo do carro forma um CÍRCULO enorme e perfeito.',
      'Olhe para cima: o céu costuma ter um halo brilhante/rosado ao redor do sol.',
      'Só cerca de 20 países ainda têm trechos de Gen 2 ativos — é um filtro eliminatório poderoso!',
    ],
    killerRule:
      'Gen 2 na África = 100% África do Sul! Gen 2 na América do Sul = 100% Brasil!',
    highlightCountries: ['ZA', 'AU', 'BR', 'US', 'CA', 'GB', 'FR', 'IT', 'ES', 'SE', 'NO', 'JP'],
  },
  {
    id: 'shitcam',
    shortLabel: 'Shitcam',
    title: 'Shitcam / Smallcam (Baixa Nitidez)',
    years: '2019 – Hoje (Terceirizada)',
    color: '#C82323',
    badgeBg: 'bg-[#C82323] text-white',
    imageUrl: '/images/generations/gen-shitcam.jpg',
    imageCaption: 'Shitcam: imagem lavada, céu esbranquiçado e borrão largo difuso na base.',
    summary:
      'Apelido dado pela comunidade à câmera compacta/terceirizada: imagem "lavada", baixa definição nas bordas e borrão circular gigante sem mostrar o carro.',
    cues: [
      'Falta nitidez mesmo sendo cobertura recente (2022–2025), com aparência embaçada/leitosa.',
      'Grande borrão difuso (muitas vezes puxado para o marrom ou verde) escondendo todo o veículo.',
      'Assinatura nº 1 da Índia, mas também aparece em partes de Nigéria, Camboja, Sri Lanka, Bangladesh, Equador, Peru e São Tomé.',
    ],
    killerRule:
      'Viu Shitcam com mão esquerda e escritas índicas? É Índia quase instantaneamente (Bangladesh costuma ter Gen 4 limpa!).',
    highlightCountries: ['IN', 'NG', 'KH', 'EC', 'PE', 'LK', 'BD', 'KE', 'AR', 'ME'],
  },
  {
    id: 'gen1',
    shortLabel: 'Gen 1',
    title: 'Geração 1 (Câmera Histórica 2007–2008)',
    years: '2007 – 2008 (Muito Rara)',
    color: '#6D28D9',
    badgeBg: 'bg-[#6D28D9] text-white',
    imageUrl: '/images/generations/gen-1.jpg',
    imageCaption: 'Gen 1 na mesma rua: baixíssima resolução (aspecto VGA borrado) e fantasmas de movimento.',
    summary:
      'A primeiríssima câmera do Street View. Imagem super borrada (parece vídeo antigo de celular), cores estouradas e borrão gigante em formato de losango/quadrado.',
    cues: [
      'Quase impossível ler qualquer placa mesmo de perto.',
      'Hoje está quase extinta (substituída por Gen 3/4), sobrando apenas em estradas remotas.',
      'Quando cai em mapas mundiais, pense primeiro em Outback da Austrália ou rodovias isoladas dos EUA (e raríssimos pontos em NZ, JP, FR, IT).',
    ],
    killerRule:
      'Caiu em Gen 1 no deserto/campo? Chute Austrália (mão esquerda) ou Estados Unidos (mão direita)!',
    highlightCountries: ['US', 'AU', 'NZ', 'JP', 'FR', 'IT'],
  },
];

export const CAMERA_GEN_BY_ID: Record<CameraGenerationId, CameraGenerationMeta> = Object.fromEntries(
  CAMERA_GENERATIONS.map((g) => [g.id, g])
) as Record<CameraGenerationId, CameraGenerationMeta>;

/**
 * Mapeamento completo das gerações de câmera presentes nos 95 países do GeoGuia BR.
 */
export const COUNTRY_CAMERA_GENERATIONS: Record<CountryCode, CameraGenerationId[]> = {
  // África
  ZA: ['gen2', 'gen3', 'gen4'],
  BW: ['gen3'],
  LS: ['gen3'],
  SZ: ['gen3'],
  NA: ['gen4'],
  GH: ['gen3'],
  NG: ['gen3', 'gen4', 'shitcam'],
  SN: ['gen3', 'gen4'],
  KE: ['gen3', 'gen4', 'shitcam'],
  UG: ['gen3'],
  RW: ['gen4'],
  TN: ['gen3'],

  // Oceania & Pacífico
  AU: ['gen1', 'gen2', 'gen3', 'gen4'],
  NZ: ['gen1', 'gen2', 'gen3', 'gen4'],
  GU: ['gen3'],

  // América do Sul
  BR: ['gen2', 'gen3', 'gen4', 'shitcam'],
  CO: ['gen3', 'gen4'],
  UY: ['gen3'],
  AR: ['gen3', 'gen4', 'shitcam'],
  CL: ['gen3', 'gen4'],
  PE: ['gen3', 'gen4', 'shitcam'],
  EC: ['gen3', 'gen4', 'shitcam'],
  BO: ['gen3'],
  PY: ['gen4'],

  // América do Norte, Central & Caribe
  US: ['gen1', 'gen2', 'gen3', 'gen4'],
  CA: ['gen2', 'gen3', 'gen4'],
  MX: ['gen2', 'gen3', 'gen4'],
  GT: ['gen3'],
  CR: ['gen4'],
  PA: ['gen3', 'gen4'],
  DO: ['gen3'],
  PR: ['gen3'],
  GL: ['gen3'],
  CW: ['gen3'],

  // Europa
  SE: ['gen2', 'gen3', 'gen4'],
  NO: ['gen2', 'gen3', 'gen4'],
  FI: ['gen2', 'gen3', 'gen4'],
  DK: ['gen3', 'gen4'],
  IS: ['gen3', 'gen4'],
  FO: ['gen3'],
  GB: ['gen2', 'gen3', 'gen4'],
  IE: ['gen2', 'gen3', 'gen4'],
  PT: ['gen2', 'gen3', 'gen4'],
  ES: ['gen2', 'gen3', 'gen4'],
  FR: ['gen1', 'gen2', 'gen3', 'gen4'],
  IT: ['gen1', 'gen2', 'gen3', 'gen4'],
  NL: ['gen2', 'gen3', 'gen4'],
  BE: ['gen3', 'gen4'],
  LU: ['gen3', 'gen4'],
  DE: ['gen2', 'gen4'],
  AT: ['gen3', 'gen4'],
  CH: ['gen3', 'gen4'],
  PL: ['gen3', 'gen4'],
  CZ: ['gen3', 'gen4'],
  SK: ['gen3', 'gen4'],
  EE: ['gen3', 'gen4'],
  LV: ['gen3', 'gen4'],
  LT: ['gen3', 'gen4'],
  HU: ['gen3', 'gen4'],
  RO: ['gen2', 'gen3', 'gen4'],
  HR: ['gen3', 'gen4'],
  SI: ['gen3', 'gen4'],
  BG: ['gen3', 'gen4'],
  RS: ['gen3'],
  RU: ['gen3', 'gen4'],
  UA: ['gen3'],
  GR: ['gen3', 'gen4'],
  AL: ['gen3'],
  ME: ['gen3', 'shitcam'],
  MK: ['gen3'],
  MT: ['gen3'],
  CY: ['gen4', 'shitcam'],
  BA: ['gen4'],

  // Ásia, Oriente Médio & Índico
  JP: ['gen1', 'gen2', 'gen3', 'gen4'],
  KR: ['gen2', 'gen3'],
  TW: ['gen2', 'gen3', 'gen4'],
  TH: ['gen3', 'gen4'],
  ID: ['gen3', 'gen4'],
  MY: ['gen3', 'gen4'],
  SG: ['gen2', 'gen3', 'gen4'],
  PH: ['gen3', 'gen4'],
  VN: ['gen3'],
  KH: ['gen3', 'shitcam'],
  IN: ['gen3', 'gen4', 'shitcam'],
  BD: ['gen3', 'gen4', 'shitcam'],
  LK: ['gen3', 'gen4', 'shitcam'],
  BT: ['gen3'],
  MN: ['gen3'],
  KZ: ['gen4'],
  KG: ['gen3'],
  TR: ['gen3', 'gen4'],
  IL: ['gen3', 'gen4'],
  JO: ['gen3'],
  AE: ['gen3', 'gen4'],
  OM: ['gen4'],
  QA: ['gen4'],
  RE: ['gen3'],
  GE: ['gen4', 'shitcam'],
};
