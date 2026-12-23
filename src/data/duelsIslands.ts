import { Duel } from '../types/geo';

export const ISLANDS_DUELS: Duel[] = [
  {
    id: 'ilhas-mediterraneo',
    title: 'Malta × Chipre × Grécia × Itália',
    subtitle: 'Ilhas do Mediterrâneo • Mão de Direção, Alfabeto e Pedra',
    badge: 'Ilhas #28',
    isIslandDuel: true,
    countries: ['MT', 'CY', 'GR', 'IT'],
    whyConfusing:
      'Todos compartilham o mesmo clima seco e ensolarado do Mediterrâneo, oliveiras, pinheiros, solo claro rochoso e telhados planos ou de telha cerâmica.',
    quickRule:
      'MÃO ESQUERDA + Grego + placa traseira AMARELA (ou vermelha de aluguel) → Chipre. MÃO ESQUERDA + pedra calcária amarela + Maltês ("Triq", ħ, ġ, ż) → Malta. MÃO DIREITA + Grego → Grécia. MÃO DIREITA + placa c/ DUPLA FAIXA AZUL → Itália.',
    comparisonRows: [
      {
        label: 'Mão de Direção (Mata 2 na hora)',
        values: {
          MT: { text: 'MÃO ESQUERDA (trânsito inglês)', highlight: true },
          CY: { text: 'MÃO ESQUERDA (trânsito inglês)', highlight: true },
          GR: { text: 'Mão direita' },
          IT: { text: 'Mão direita' },
        },
      },
      {
        label: 'Idioma & Alfabeto',
        values: {
          MT: { text: 'Maltês ("Triq", ħ, ġ, ż) + Inglês', highlight: true },
          CY: { text: 'GREGO (Δ, Λ, Σ) + Inglês bilíngue', highlight: true },
          GR: { text: 'GREGO (só grego ou grego/inglês)', svgId: 'sign-gr' },
          IT: { text: 'Italiano ("Via", "Piazza")' },
        },
      },
      {
        label: 'Placas de Carro',
        category: 'plates',
        values: {
          MT: { text: 'BRANCA frente e trás (UE "M")', svgId: 'plate-eu' },
          CY: { text: 'Traseira AMARELA + locadoras VERMELHA', highlight: true, svgId: 'plate-gb' },
          GR: { text: 'Branca UE ("GR")', svgId: 'plate-eu' },
          IT: { text: 'DUPLA FAIXA AZUL + dianteira curta', highlight: true, svgId: 'plate-it' },
        },
      },
      {
        label: 'Arquitetura & Paisagem',
        values: {
          MT: { text: '100% pedra calcária amarelada + sacadas coloridas', highlight: true },
          CY: { text: 'Casas claras com caixas d’água/painel solar no teto' },
          GR: { text: 'Igrejas ortodoxas, oliveiras e montanhas áridas' },
          IT: { text: 'Pinheiros-mansos (guarda-chuva) e postes baixos' },
        },
      },
    ],
    eliminatorClues: [
      {
        id: 'med-cy-left-greek',
        label: 'Mão esquerda + letras Gregas (ou placa de carro traseira amarela / vermelha)',
        category: 'plates',
        matches: ['CY'],
        explanation: 'Chipre é o único lugar do mundo com alfabeto grego e mão inglesa.',
      },
      {
        id: 'med-mt-left-limestone',
        label: 'Mão esquerda + pedra calcária amarela + palavras "Triq" ou letras ħ / ġ / ż',
        category: 'signs',
        matches: ['MT'],
        explanation: 'Arquitetura dourada + Maltês + mão esquerda cravam Malta.',
      },
      {
        id: 'med-gr-right-greek',
        label: 'Mão direita + alfabeto Grego',
        category: 'signs',
        matches: ['GR'],
        explanation: 'Alfabeto grego circulando pela mão direita entrega a Grécia (ou suas ilhas).',
      },
      {
        id: 'med-it-double-blue',
        label: 'Mão direita + italiano + placa de carro com duas faixas azuis',
        category: 'plates',
        matches: ['IT'],
        explanation: 'Dupla faixa azul + placa dianteira menor entregam a Itália (Sicília/Sardenha).',
      },
    ],
  },
  {
    id: 'ilhas-atlantico-norte',
    title: 'Islândia × Ilhas Faroé × Groenlândia × Irlanda × Reino Unido',
    subtitle: 'Atlântico Norte & Ártico • Musgo, Telhados e Veículo',
    badge: 'Ilhas #29',
    isIslandDuel: true,
    countries: ['IS', 'FO', 'GL', 'IE', 'GB'],
    whyConfusing:
      'Ilhas frias de clima oceânico/ártico com céus nublados, quase nenhuma árvore alta, penhascos verdes ou rochosos, fiordes e pastagens com ovelhas.',
    quickRule:
      'Bollard AMARELO + lava preta/musgo → Islândia. Roof rack prata + telhado de grama + ø → Ilhas Faroé. Gelo/rocha + casas coloridas + barco/quadriciclo → Groenlândia. Mão ESQUERDA + borda amarela tracejada + km/h → Irlanda. Mão ESQUERDA + placa traseira AMARELA + mph → Reino Unido.',
    comparisonRows: [
      {
        label: 'Google Car & Cobertura',
        category: 'googleCar',
        values: {
          IS: { text: 'Gen 4 / Gen 3 limpo (sem rack)', svgId: 'car-gen4' },
          FO: {
            text: 'ROOF RACK prata visível (Gen 3)',
            highlight: true,
            svgId: 'car-gt-rack',
            imageUrl: '/images/cars/car-fo-rack.jpg',
            imageCaption: 'Roof rack prateado visível nas Ilhas Faroé.',
          },
          GL: {
            text: 'BARCO / QUADRICICLO / Trator ártico',
            highlight: true,
            svgId: 'car-mn-rack',
            imageUrl: '/images/cars/car-gl-arctic.jpg',
            imageCaption: 'Veículos árticos especiais da cobertura na Groenlândia.',
          },
          IE: { text: 'Gen 3 / 4 limpo (mão esquerda)', svgId: 'car-gen4' },
          GB: { text: 'Gen 3 / 4 limpo (mão esquerda)', svgId: 'car-gen4' },
        },
      },
      {
        label: 'Bollards & Linhas',
        category: 'bollards',
        values: {
          IS: { text: 'Bollard AMARELO fino c/ faixa branca', highlight: true, svgId: 'bollard-is' },
          FO: { text: 'Raros; penhascos e guarda-corpos simples' },
          GL: { text: 'Sem bollards; estradas curtas ou trilhas de neve' },
          IE: { text: 'Linha externa AMARELA TRACEJADA', highlight: true, svgId: 'road-ie' },
          GB: { text: 'Bordas BRANCAS + tachões (olhos de gato)', svgId: 'road-au' },
        },
      },
      {
        label: 'Idioma & Vegetação',
        values: {
          IS: { text: 'Islandês (þ, ð) • Lava preta e musgo verde', highlight: true },
          FO: { text: 'Feroês (ø, ð) • Grama verde intensa em penhascos' },
          GL: { text: 'Groenlandês (q, k) • Rocha nua, gelo e casas coloridas' },
          IE: { text: 'Inglês + Gaélico itálico • Muros de pedra e cercas vivas' },
          GB: { text: 'Só Inglês • Tijolinho e campos verdes cercados' },
        },
      },
    ],
    eliminatorClues: [
      {
        id: 'atl-is-yellow-bollard',
        label: 'Bollard amarelo na beira da pista ou letras þ / ð sem roof rack',
        category: 'bollards',
        matches: ['IS'],
        explanation: 'Bollards amarelos + ausência de árvores sobre solo vulcânico cravam a Islândia.',
      },
      {
        id: 'atl-fo-rack-grass',
        label: 'Roof rack prata visível + penhascos verdes + telhados de grama',
        category: 'googleCar',
        matches: ['FO'],
        explanation: 'Roof rack + letra ø + fiordes verdes sem árvores entregam as Ilhas Faroé.',
      },
      {
        id: 'atl-gl-boat-snow',
        label: 'Cobertura de barco/quadriciclo + casas coloridas sobre rocha ou neve',
        category: 'googleCar',
        matches: ['GL'],
        explanation: 'Cobertura ártica especial e casas coloridas isoladas entregam a Groenlândia.',
      },
      {
        id: 'atl-ie-left-yellow',
        label: 'Mão esquerda + borda amarela tracejada na estrada + placas em km/h',
        category: 'roadLines',
        matches: ['IE'],
        explanation: 'Irlanda tem mão esquerda, bordas amarelas tracejadas e sistema métrico.',
      },
      {
        id: 'atl-gb-left-mph',
        label: 'Mão esquerda + placa traseira amarela nos carros + velocidade em mph',
        category: 'plates',
        matches: ['GB'],
        explanation: 'Placa traseira amarela e milhas por hora entregam o Reino Unido (Escócia/Ilhas).',
      },
    ],
  },
  {
    id: 'ilhas-asia-indico',
    title: 'Japão × Taiwan × Filipinas × Indonésia × Sri Lanka × Reunião',
    subtitle: 'Ilhas da Ásia & Índico • Escrita, Mão, Google Car e Postes',
    badge: 'Ilhas #30',
    isIslandDuel: true,
    countries: ['JP', 'TW', 'PH', 'ID', 'LK', 'RE'],
    whyConfusing:
      'Ilhas montanhosas e úmidas com forte presença de motos, postes densos de energia e vegetação tropical ou subtropical muito parecida.',
    quickRule:
      'MÃO ESQUERDA + Hiragana/Katakana + câmera baixa → Japão. MÃO ESQUERDA + placa PRETA 3 blocos → Indonésia. MÃO ESQUERDA + escrita redonda Cingalês + carro c/ listras → Sri Lanka. MÃO DIREITA + faixa diagonal amarelo/preta no poste → Taiwan. MÃO DIREITA + concreto claro + Inglês/Tagalo → Filipinas. MÃO DIREITA + Francês + fita traseira → Reunião.',
    comparisonRows: [
      {
        label: 'Mão de Direção',
        values: {
          JP: { text: 'MÃO ESQUERDA', highlight: true },
          TW: { text: 'Mão direita' },
          PH: { text: 'Mão direita' },
          ID: { text: 'MÃO ESQUERDA', highlight: true },
          LK: { text: 'MÃO ESQUERDA', highlight: true },
          RE: { text: 'Mão direita (Hemisfério Sul)' },
        },
      },
      {
        label: 'Postes & Google Car',
        category: 'poles',
        values: {
          JP: {
            text: 'Câmera baixa (lowcam) + refletores verticais',
            highlight: true,
            svgId: 'car-jp-low',
            imageUrl: '/images/cars/car-jp-lowcam.jpg',
            imageCaption: 'Lowcam japonesa com para-choque branco largo e antena.',
          },
          TW: {
            text: 'Poste c/ faixas amarelas e pretas ATÉ O CHÃO',
            highlight: true,
            svgId: 'pole-tw',
            imageUrl: '/images/poles/pole-tw-stripes.jpg',
            imageCaption: 'Faixas diagonais amarelas e pretas pintadas até a base em Taiwan.',
          },
          PH: { text: 'Pista de concreto claro + postes c/ topo de aço', svgId: 'pole-wood' },
          ID: { text: 'Gen 4 / placas pretas 3 blocos + antenas', svgId: 'plate-id' },
          LK: {
            text: 'CARRO LISTRADO (azul/branco/vermelho) + Cingalês',
            highlight: true,
            svgId: 'car-lk',
            imageUrl: '/images/cars/car-lk-stripes.jpg',
            imageCaption: 'Reflexo azul, branco e vermelho ("carro francês") no Sri Lanka.',
          },
          RE: {
            text: 'FITA PRETA TRASEIRA direita + placas UE 974',
            highlight: true,
            svgId: 'car-gh-tape',
            imageUrl: '/images/cars/car-re-tape.jpg',
            imageCaption: 'Fita preta na barra traseira direita na Ilha da Reunião.',
          },
        },
      },
    ],
    eliminatorClues: [
      {
        id: 'asi-jp-low',
        label: 'Mão esquerda + câmera baixa (lowcam) + traços simples Kana (の, あ)',
        category: 'googleCar',
        matches: ['JP'],
        explanation: 'Lowcam e escrita japonesa cravam o Japão.',
      },
      {
        id: 'asi-tw-pole',
        label: 'Mão direita + poste listrado amarelo/preto até a base + Chinês Tradicional',
        category: 'poles',
        matches: ['TW'],
        explanation: 'Faixas diagonais até o chão + mão direita entregam Taiwan.',
      },
      {
        id: 'asi-ph-concrete',
        label: 'Mão direita + estradas de concreto claro + Inglês/Tagalo + placas verdes pequenas',
        category: 'signs',
        matches: ['PH'],
        explanation: 'Concreto claro com tráfego à direita e inglês apontam para as Filipinas.',
      },
      {
        id: 'asi-id-3block',
        label: 'Mão esquerda + placas de carro pretas com 3 blocos brancos + Bahasa',
        category: 'plates',
        matches: ['ID'],
        explanation: 'Mão esquerda + placa preta de 3 blocos cravam a Indonésia.',
      },
      {
        id: 'asi-lk-car',
        label: 'Mão esquerda + escrita Cingalesa/Tâmil + carro azul/branco/vermelho ou tuktuks',
        category: 'googleCar',
        matches: ['LK'],
        explanation: 'Escrita redonda cingalesa e o carro clássico entregam o Sri Lanka.',
      },
      {
        id: 'asi-re-tape',
        label: 'Mão direita + Francês + fita preta na barra traseira direita + sol ao norte',
        category: 'googleCar',
        matches: ['RE'],
        explanation: 'Fita preta traseira + francês no Índico entregam a Ilha da Reunião.',
      },
    ],
  },
];
