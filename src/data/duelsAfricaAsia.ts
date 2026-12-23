import { Duel } from '../types/geo';

export const AFRICA_ASIA_DUELS: Duel[] = [
  {
    id: 'africa-austral',
    title: 'África do Sul × Botsuana × Lesoto × Eswatini × Namíbia',
    subtitle: 'África Austral (SADC) • Relevo, Placas e Pickup',
    badge: 'Clássico #19',
    countries: ['ZA', 'BW', 'LS', 'SZ', 'NA'],
    whyConfusing:
      'Todos usam o padrão viário SADC (mão esquerda + linhas externas amarelas + placas direcionais verdes) e ficam no Hemisfério Sul na África Austral.',
    quickRule:
      'Rodovias N / R / M + Africâner (Straat, Weg) + infraestrutura maior → África do Sul. Montanhas altas sem árvores + rondavels → Lesoto. Plano seco + placas AZUIS CLARAS → Botsuana. Colinas verdes + rotas MR → Eswatini. Caminhonete Gen 4 + placas AMARELAS + alemão → Namíbia.',
    comparisonRows: [
      {
        label: 'Relevo & Paisagem',
        values: {
          ZA: { text: 'Variado (montanhas no Cabo, savana/campos, cidades grandes)', highlight: true },
          BW: { text: '100% PLANO e seco (acácias / Kalahari)', highlight: true },
          LS: { text: 'MONTANHAS ALTAS sem árvores + rondavels de pedra', highlight: true },
          SZ: { text: 'Colinas verdes arborizadas (pinheiros/eucalipto)', highlight: true },
          NA: { text: 'Deserto hiper-seco / dunas + ruas em alemão', highlight: true },
        },
      },
      {
        label: 'Placas de Carro & Rodovias',
        category: 'plates',
        values: {
          ZA: { text: 'Brancas (ou amarelas em MP/NW) • Rodovias N / R / M', highlight: true, svgId: 'plate-za' },
          BW: { text: 'AZUL CLARO na frente • Carro branco Gen 3/4', highlight: true, svgId: 'plate-us' },
          LS: { text: 'Branca c/ texto azul • Gen 3 branco', svgId: 'plate-us' },
          SZ: { text: 'Branca ("SD") • Rodovias MR', svgId: 'plate-za' },
          NA: {
            text: 'AMARELAS • CAMINHONETE (Gen 4) • Rotas B/C',
            highlight: true,
            svgId: 'car-pickup',
            imageUrl: '/images/cars/car-na-pickup.jpg',
            imageCaption: 'Caminhonete branca Gen 4 com antena curta no teto na Namíbia.',
          },
        },
      },
    ],
    eliminatorClues: [
      {
        id: 'za-nrm-afrikaans',
        label: 'Rodovias N / R / M ou palavras em Africâner (Straat, Weg, Rylaan)',
        category: 'signs',
        matches: ['ZA'],
        explanation: 'Rotas N/R/M e Africâner em cidades maiores entregam a África do Sul.',
      },
      {
        id: 'ls-mountains',
        label: 'Montanhas altas sem árvores + casas redondas de pedra (rondavels)',
        category: 'poles',
        matches: ['LS'],
        explanation: 'Paisagem única do Lesoto na África Austral.',
      },
      {
        id: 'bw-blue-flat',
        label: 'Terreno super plano arenoso + placas azuis claras',
        category: 'plates',
        matches: ['BW'],
        explanation: 'Placas azul-bebê e savana plana do Kalahari entregam Botsuana.',
      },
      {
        id: 'sz-green-mr',
        label: 'Colinas bem verdes com florestas + rodovias "MR"',
        category: 'signs',
        matches: ['SZ'],
        explanation: 'Relevo verde e rotas MR cravam Eswatini.',
      },
      {
        id: 'na-pickup-yellow',
        label: 'Caminhonete (Gen 4) + placas amarelas + nomes em alemão',
        category: 'googleCar',
        matches: ['NA'],
        explanation: 'Pickup Gen 4 + placas amarelas + deserto/alemão apontam para a Namíbia.',
      },
    ],
  },
  {
    id: 'africa-ocidental',
    title: 'Gana × Nigéria × Senegal',
    subtitle: 'África Ocidental • Car Meta (Fita Preta, Escolta e Rift)',
    badge: 'Clássico #20',
    countries: ['GH', 'NG', 'SN'],
    whyConfusing:
      'Todos dirigem na mão direita na África Ocidental, têm solo avermelhado/arenoso e cobertura marcada por metas de carro e câmera.',
    quickRule:
      'FITA PRETA no canto dianteiro direito do rack → Gana. CARRO DE ESCOLTA POLICIAL atrás + inglês → Nigéria. FRANCÊS + RIFT NO CÉU + baobás → Senegal.',
    comparisonRows: [
      {
        label: 'Google Car & Câmera (Mata em 1s!)',
        category: 'googleCar',
        values: {
          GH: {
            text: 'ROOF RACK com FITA PRETA ("Ghana Tape")',
            highlight: true,
            svgId: 'car-gh-tape',
            imageUrl: '/images/cars/car-gh-tape.jpg',
            imageCaption: 'Fita preta na ponta da barra dianteira direita do roof rack em Gana.',
          },
          NG: {
            text: 'CARRO DE ESCOLTA POLICIAL atrás!',
            highlight: true,
            svgId: 'car-escort',
            imageUrl: '/images/cars/car-ng-escort.jpg',
            imageCaption: 'Viatura policial escoltando logo atrás da caminhonete na Nigéria.',
          },
          SN: {
            text: 'RIFT NO CÉU + rack prata (Gen 3) sem fita preta',
            highlight: true,
            svgId: 'car-gen3',
            imageUrl: '/images/cars/car-sn-rift.jpg',
            imageCaption: 'Roof rack prateado sem fita preta + rasgo (rift) no céu no Senegal.',
          },
        },
      },
      {
        label: 'Idioma & Paisagem',
        values: {
          GH: { text: 'Inglês • Terra vermelha tropical' },
          NG: { text: 'Inglês • Vans amarelas Danfo (Lagos) • Placa texto verde/azul' },
          SN: { text: 'FRANCÊS ("Rue / Route") • Baobás • Placas azuis', highlight: true },
        },
      },
    ],
    eliminatorClues: [
      {
        id: 'gh-tape',
        label: 'Fita preta enrolada no canto dianteiro direito do roof rack',
        category: 'googleCar',
        matches: ['GH'],
        explanation: 'A lendária "Ghana Tape" crava Gana instantaneamente.',
      },
      {
        id: 'ng-escort',
        label: 'Carro/caminhonete de escolta policial seguindo atrás',
        category: 'googleCar',
        matches: ['NG'],
        explanation: 'Viatura policial escoltando o carro do Google entrega a Nigéria.',
      },
      {
        id: 'sn-french-baobab',
        label: 'Placas em Francês ("Rue") + baobás + rasgo no céu',
        category: 'signs',
        matches: ['SN'],
        explanation: 'Único país francófono desse trio.',
      },
    ],
  },
  {
    id: 'africa-oriental-norte',
    title: 'Quênia × Uganda × Ruanda × Tunísia',
    subtitle: 'África Oriental & Norte • Snorkel, Mão e Árabe',
    badge: 'Clássico #21',
    countries: ['KE', 'UG', 'RW', 'TN'],
    whyConfusing:
      'Quênia, Uganda e Ruanda compartilham terra vermelha e vegetação verde da África Oriental; a Tunísia completa os principais países africanos fora do eixo sul/oeste.',
    quickRule:
      'ÁRABE + FRANCÊS + placas pretas → Tunísia. MÃO DIREITA + caminhonete prata + ruas limpas (KN/KG) → Ruanda. Mão esquerda + SNORKEL PRETO + M-PESA → Quênia. Mão esquerda + carro BRANCO sem snorkel + MTN → Uganda.',
    comparisonRows: [
      {
        label: 'Google Car & Mão de Direção',
        category: 'googleCar',
        values: {
          KE: {
            text: 'Mão Esquerda • SNORKEL PRETO no capô direito',
            highlight: true,
            svgId: 'car-snorkel',
            imageUrl: '/images/cars/car-ke-snorkel.jpg',
            imageCaption: 'Snorkel preto no lado direito do carro na Mombasa Road (Quênia).',
          },
          UG: {
            text: 'Mão Esquerda • Carro BRANCO quadrado sem snorkel',
            highlight: true,
            svgId: 'car-gen3',
            imageUrl: '/images/cars/car-ug-white.jpg',
            imageCaption: 'SUV branco quadrado sem snorkel sobre terra vermelha em Kampala (Uganda).',
          },
          RW: {
            text: 'MÃO DIREITA • CAMINHONETE branca/marrom (Gen 4)',
            highlight: true,
            svgId: 'car-pickup',
            imageUrl: '/images/cars/car-rw-pickup.jpg',
            imageCaption: 'Caminhonetes branca e marrom da cobertura Gen 4 na mão direita em Ruanda.',
          },
          TN: {
            text: 'Mão Direita • Carros de escolta (follow cars)',
            svgId: 'car-escort',
            imageUrl: '/images/cars/car-tn-follow.jpg',
            imageCaption: 'Carros de escolta seguindo atrás do veículo do Street View na Tunísia.',
          },
        },
      },
      {
        label: 'Idioma & Placas',
        values: {
          KE: { text: 'Inglês + Suaíli • Lojas verdes "M-PESA"' },
          UG: { text: 'Inglês • Lojas amarelas "MTN" • Bananeiras' },
          RW: { text: 'Kinyarwanda/Inglês/Francês • Ruas KN / KG / KK' },
          TN: { text: 'ÁRABE + FRANCÊS • Placas PRETAS', highlight: true, svgId: 'sign-ar-fr' },
        },
      },
    ],
    eliminatorClues: [
      {
        id: 'ke-snorkel',
        label: 'Snorkel preto no lado dianteiro direito do carro (ou lojas M-PESA)',
        category: 'googleCar',
        matches: ['KE'],
        explanation: 'Snorkel preto e M-PESA são as marcas clássicas do Quênia.',
      },
      {
        id: 'ug-white-car',
        label: 'Mão esquerda + capô branco sem snorkel + lojas amarelas MTN',
        category: 'googleCar',
        matches: ['UG'],
        explanation: 'Separa Uganda do Quênia rapidamente.',
      },
      {
        id: 'rw-right-pickup',
        label: 'África Oriental na MÃO DIREITA + caminhonete prata + ruas KN/KG',
        category: 'roadLines',
        matches: ['RW'],
        explanation: 'Apenas Ruanda dirige na direita entre os três da África Oriental.',
      },
      {
        id: 'tn-arabic-french',
        label: 'Placas bilíngues Árabe + Francês ou placas de carro pretas',
        category: 'signs',
        matches: ['TN'],
        explanation: 'Árabe + Francês com placas pretas crava a Tunísia.',
      },
    ],
  },
  {
    id: 'asia-meridional',
    title: 'Índia × Bangladesh × Sri Lanka × Butão',
    subtitle: 'Subcontinente Indiano • Shitcam, Alfabetos e Carro',
    badge: 'Clássico #22',
    countries: ['IN', 'BD', 'LK', 'BT'],
    whyConfusing:
      'Todos dirigem na mão esquerda, compartilham climas de monção, escritas índicas e tráfego intenso de motos e tuk-tuks.',
    quickRule:
      'SHITCAM (borrão circular gigante) → Índia. Carro com LISTRAS AZUL-BRANCO-VERMELHO + escrita redonda → Sri Lanka. HIMALAIA + placas VERMELHAS → Butão. Escrita Bengali + câmera nítida + delta plano alagado → Bangladesh.',
    comparisonRows: [
      {
        label: 'Google Car & Câmera',
        category: 'googleCar',
        values: {
          IN: {
            text: 'SHITCAM (imagem lavada + borrão gigante!)',
            highlight: true,
            svgId: 'car-shitcam',
            imageUrl: '/images/cars/car-in-shitcam.jpg',
            imageCaption: 'Grande borrão circular difuso característico da Shitcam na Índia.',
          },
          BD: { text: 'Gen 3 / Gen 4 NÍTIDO (sem shitcam)', svgId: 'car-gen4' },
          LK: {
            text: 'LISTRAS AZUL/BRANCO/VERMELHO (Gen 3)',
            highlight: true,
            svgId: 'car-lk',
            imageUrl: '/images/cars/car-lk-stripes.jpg',
            imageCaption: 'Reflexo azul, branco e vermelho ("carro francês") na cobertura do Sri Lanka.',
          },
          BT: { text: 'Gen 3 branco • Montanhas do Himalaia', svgId: 'car-gen3' },
        },
      },
      {
        label: 'Escrita & Placas de Carro',
        category: 'plates',
        values: {
          IN: { text: 'Devanagari/Tâmil/Telugu • Placas c/ sigla estado' },
          BD: { text: 'BENGALI em tudo (inclusive na placa do carro!)', highlight: true },
          LK: { text: 'CINGALÊS (letras redondas/caracóis) + Tâmil', highlight: true },
          BT: { text: 'Tibetano (Dzongkha) • Placas VERMELHAS', highlight: true, svgId: 'plate-bt' },
        },
      },
    ],
    eliminatorClues: [
      {
        id: 'in-shitcam',
        label: 'Câmera "shitcam" (baixa nitidez + grande círculo borrado embaixo)',
        category: 'googleCar',
        matches: ['IN'],
        explanation: 'Assinatura imediata da cobertura nacional da Índia.',
      },
      {
        id: 'lk-french-car',
        label: 'Carro com listras azul-branco-vermelho ou escrita super redonda (Cingalês)',
        category: 'googleCar',
        matches: ['LK'],
        explanation: 'Carro "bandeira da França" e letras redondas cravam o Sri Lanka.',
      },
      {
        id: 'bt-red-plate',
        label: 'Placas de carro vermelhas + montanhas do Himalaia + escrita tibetana',
        category: 'plates',
        matches: ['BT'],
        explanation: 'Placas vermelhas particulares no Himalaia são exclusivas do Butão.',
      },
      {
        id: 'bd-bengali-clean',
        label: 'Escrita Bengali (inclusive nas placas) + câmera nítida + campos alagados planos',
        category: 'signs',
        matches: ['BD'],
        explanation: 'Bengali com imagem nítida (sem shitcam) entrega Bangladesh.',
      },
    ],
  },
  {
    id: 'asia-insular-estepe',
    title: 'Filipinas × Singapura × Vietnã × Mongólia',
    subtitle: 'Ásia Diversa • Concreto, Acentos, Cidade-Estado e Estepe',
    badge: 'Clássico #23',
    countries: ['PH', 'SG', 'VN', 'MN'],
    whyConfusing:
      'Quatro países asiáticos muito frequentes no GeoGuessr que completam o mapa asiático fora do Leste e do Sudeste clássico.',
    quickRule:
      'Roof rack de expedição + estepe + yurts + Cirílico → Mongólia. Acentos duplos (ệ, ồ, ữ, đ) → Vietnã. Estradas de CONCRETO cinza + "Brgy." + mão direita → Filipinas. Mão esquerda + cidade impecável + placas pretas → Singapura.',
    comparisonRows: [
      {
        label: 'Assinatura Instantânea',
        values: {
          PH: { text: 'Mão direita + pistas de CONCRETO cinza + Inglês / Brgy.', highlight: true },
          SG: { text: 'Mão ESQUERDA + cidade impecável + placas pretas + HDB', highlight: true },
          VN: { text: 'Mão direita + acentos duplos (ệ, ồ, ữ, đ) + motos', highlight: true },
          MN: {
            text: 'ROOF RACK de expedição + Yurts + Cirílico (ө, ү)',
            highlight: true,
            svgId: 'car-mn-rack',
            imageUrl: '/images/cars/car-mn-rack.jpg',
            imageCaption: 'Rack de expedição com bolsas azuis e snorkel na Mongólia.',
          },
        },
      },
      {
        label: 'Placas & Idioma',
        values: {
          PH: { text: 'Inglês + Tagalog • Placas brancas/verdes' },
          SG: { text: 'Inglês (4 idiomas) • Placas PRETAS ("Sxx")', svgId: 'plate-my' },
          VN: { text: 'Vietnamita ("Đường / Phố") • Placas com código numérico' },
          MN: { text: 'Mongol (Cirílico ө, ү) • Placa com Soyombo' },
        },
      },
    ],
    eliminatorClues: [
      {
        id: 'mn-rack',
        label: 'Roof rack de expedição (lona/tenda) ou yurts brancas na estepe',
        category: 'googleCar',
        matches: ['MN'],
        explanation: 'Inconfundível: Mongólia.',
      },
      {
        id: 'vn-accents',
        label: 'Letras latinas com dois acentos empilhados (ệ, ồ, ữ) ou "Đường"',
        category: 'signs',
        matches: ['VN'],
        explanation: 'Acentuação exclusiva do Vietnã.',
      },
      {
        id: 'ph-concrete',
        label: 'Mão direita + estrada de placas de concreto cinza + "Brgy." / Jeepneys',
        category: 'roadLines',
        matches: ['PH'],
        explanation: 'Combinação clássica das Filipinas.',
      },
      {
        id: 'sg-clean-left',
        label: 'Mão esquerda + ruas urbanas impecáveis sem fios + placas pretas "Sxx"',
        category: 'plates',
        matches: ['SG'],
        explanation: 'Crava Singapura imediatamente.',
      },
    ],
  },
  {
    id: 'oriente-medio-eurasia',
    title: 'Turquia × Geórgia × Israel × Jordânia × Emirados Árabes',
    subtitle: 'Eurásia, Cáucaso & Oriente Médio • Alfabetos, Placas e Carros',
    badge: 'Clássico #24',
    countries: ['TR', 'GE', 'IL', 'JO', 'AE'],
    whyConfusing:
      'Região de encontro entre Eurásia, Cáucaso e Oriente Médio com direção na mão direita, cada país tendo um alfabeto ou placa que mata a rodada na hora.',
    quickRule:
      'Alfabeto GEORGIANO (ქართული) + canos de gás amarelos → Geórgia. Turco ("DUR", ğ, ş, ı) + faixa azul TR → Turquia. HEBRAICO + placas AMARELAS → Israel. Árabe + Inglês + CARRO PRETO + pedra bege → Jordânia. Árabe + Inglês + autoestradas futuristas → Emirados.',
    comparisonRows: [
      {
        label: 'Idioma & Alfabeto',
        category: 'signs',
        values: {
          TR: { text: 'TURCO latino (ğ, ş, ı, "DUR")', highlight: true, svgId: 'sign-tr' },
          GE: { text: 'GEORGIANO redondo (ა, ბ, ქ, თ) + cano amarelo', highlight: true },
          IL: { text: 'Trilíngue: HEBRAICO + Árabe + Inglês', highlight: true, svgId: 'sign-il' },
          JO: { text: 'Bilíngue: ÁRABE + INGLÊS (sem hebraico)', svgId: 'sign-ar-en' },
          AE: { text: 'Bilíngue: ÁRABE + INGLÊS (escudos E-xx)', svgId: 'sign-ar-en' },
        },
      },
      {
        label: 'Placas de Carro & Google Car',
        category: 'plates',
        values: {
          TR: { text: 'Branca c/ faixa azul "TR" • Gen 4', svgId: 'plate-eu' },
          GE: { text: 'Branca c/ faixa azul "GE" • Pickup / Smallcam Gen 4', highlight: true, svgId: 'plate-eu' },
          IL: { text: 'AMARELAS c/ faixa azul "IL" • Borda amarela', highlight: true, svgId: 'plate-nl' },
          JO: {
            text: 'Brancas • CARRO PRETO (Gen 3)',
            highlight: true,
            svgId: 'car-gen3',
            imageUrl: '/images/cars/car-jo-black.jpg',
            imageCaption: 'Traseira preta do Google Car Gen 3 na cobertura da Jordânia.',
          },
          AE: { text: 'Brancas • Carro branco Gen 4 • Dubai/Abu Dhabi', svgId: 'car-gen4' },
        },
      },
    ],
    eliminatorClues: [
      {
        id: 'ge-script-yellowpipe',
        label: 'Alfabeto Georgiano redondo (ქ, თ, ღ) ou canos de gás amarelos passando sobre os portões',
        category: 'signs',
        matches: ['GE'],
        explanation: 'Alfabeto georgiano e tubulação amarela aérea de gás cravam a Geórgia.',
      },
      {
        id: 'tr-turkish',
        label: 'Idioma turco (ğ, ş, ı sem pingo, "DUR", "Cadde") ou placa "TR"',
        category: 'signs',
        matches: ['TR'],
        explanation: 'Exclusivo da Turquia.',
      },
      {
        id: 'il-hebrew-yellow',
        label: 'Alfabeto hebraico ou placas de carro amarelas (IL)',
        category: 'signs',
        matches: ['IL'],
        explanation: 'Hebraico e placas amarelas cravam Israel na hora.',
      },
      {
        id: 'jo-black-car',
        label: 'Árabe + Inglês + Google Car PRETO + casas de pedra bege',
        category: 'googleCar',
        matches: ['JO'],
        explanation: 'Carro preto em ambiente árabe/inglês entrega a Jordânia.',
      },
      {
        id: 'ae-futuristic',
        label: 'Árabe + Inglês + autoestradas gigantes/arranha-céus no deserto arenoso',
        category: 'roadLines',
        matches: ['AE'],
        explanation: 'Infraestrutura futurista + dunas entregam os Emirados Árabes.',
      },
    ],
  },
];
