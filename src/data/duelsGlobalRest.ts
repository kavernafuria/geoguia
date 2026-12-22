import { Duel } from '../types/geo';

export const GLOBAL_REST_DUELS: Duel[] = [
  {
    id: 'america-central-caribe',
    title: 'Guatemala × Costa Rica × Panamá × Rep. Dominicana × Porto Rico',
    subtitle: 'América Central & Caribe • Roof Racks, ALTO/PARE e Placas',
    badge: 'Clássico #25',
    countries: ['GT', 'CR', 'PA', 'DO', 'PR'],
    whyConfusing:
      'Todos falam espanhol no Hemisfério Norte tropical, usam linha central amarela com borda branca e têm paisagens de palmeiras, montanhas verdes e clima caribenho.',
    quickRule:
      'ROOF RACK c/ espelhos + ALTO → Guatemala. ROOF RACK c/ borrachas pretas + PARE → Rep. Dominicana. CAMINHONETE Gen 4 + sem placa frontal + ALTO → Panamá. Padrão EUA em espanhol (mph) + sem rack + PARE → Porto Rico. Selva muito verde + ALTO + sem rack (Colón ₡) → Costa Rica.',
    comparisonRows: [
      {
        label: 'Google Car & Rack',
        category: 'googleCar',
        values: {
          GT: {
            text: 'ROOF RACK prata + espelhos laterais',
            highlight: true,
            svgId: 'car-gt-rack',
            imageUrl: '/images/cars/car-gt-rack.jpg',
            imageCaption: 'Espelhos laterais visíveis junto ao roof rack prateado na Guatemala.',
          },
          CR: { text: 'Gen 4 limpo / Trekker (sem rack)', svgId: 'car-gen4' },
          PA: {
            text: 'CAMINHONETE borrão marrom (Gen 4) / stubby',
            highlight: true,
            svgId: 'car-pickup',
            imageUrl: '/images/cars/car-pa-pickup.jpg',
            imageCaption: 'Borrão marrom da pickup Gen 4 e antena curta Gen 3 no Panamá.',
          },
          DO: {
            text: 'ROOF RACK c/ borrachas pretas grossas',
            highlight: true,
            svgId: 'car-do-rack',
            imageUrl: '/images/cars/car-do-rack.jpg',
            imageCaption: 'Rack com faixas de borracha pretas na República Dominicana.',
          },
          PR: { text: 'Gen 3/4 limpo (sem rack)', svgId: 'car-gen4' },
        },
      },
      {
        label: 'Placa de Parada & Placa Frontal',
        category: 'signs',
        values: {
          GT: { text: 'ALTO • Com placa frontal ("P-xxx") • Q', svgId: 'sign-mx' },
          CR: { text: 'ALTO • Com placa frontal • Colón (₡)', svgId: 'sign-mx' },
          PA: { text: 'ALTO • SEM placa frontal • B/. / $', highlight: true },
          DO: { text: 'PARE • SEM placa frontal • RD$ / 809', highlight: true, svgId: 'sign-co' },
          PR: { text: 'PARE • SEM placa frontal • MPH + 787', highlight: true, svgId: 'sign-us' },
        },
      },
    ],
    eliminatorClues: [
      {
        id: 'gt-mirrors-rack',
        label: 'Roof rack prateado com espelhos retrovisores visíveis + ALTO',
        category: 'googleCar',
        matches: ['GT'],
        explanation: 'O rack com espelhos laterais crava a Guatemala.',
      },
      {
        id: 'do-black-rubber-rack',
        label: 'Roof rack com borrachas pretas grossas + PARE (ou telefones 809)',
        category: 'googleCar',
        matches: ['DO'],
        explanation: 'Rack com faixas pretas grossas + PARE entregam a República Dominicana.',
      },
      {
        id: 'pa-pickup-alto',
        label: 'Caminhonete branca (Gen 4) + sem placa frontal + ALTO',
        category: 'googleCar',
        matches: ['PA'],
        explanation: 'Pickup Gen 4 + sem placa dianteira + ALTO cravam o Panamá.',
      },
      {
        id: 'pr-usa-mph',
        label: 'Infraestrutura dos EUA (velocidade em mph / Walgreens) em Espanhol + PARE',
        category: 'signs',
        matches: ['PR'],
        explanation: 'Padrão americano + espanhol + sem roof rack entregam Porto Rico.',
      },
      {
        id: 'cr-lush-colon',
        label: 'Sem rack + placa ALTO + floresta muito densa ou preços em ₡',
        category: 'signs',
        matches: ['CR'],
        explanation: 'Selva densa, ALTO e moeda Colón apontam para a Costa Rica.',
      },
    ],
  },
  {
    id: 'asia-central-golfo',
    title: 'Cazaquistão × Quirguistão × Omã × Catar',
    subtitle: 'Ásia Central & Golfo • Cirílico, Árabe e Cores de Placa',
    badge: 'Clássico #26',
    countries: ['KZ', 'KG', 'OM', 'QA'],
    whyConfusing:
      'Dois pares clássicos de confusão na Ásia: Cazaquistão × Quirguistão (cirílico na Ásia Central) e Omã × Catar (árabe + inglês no Golfo Pérsico).',
    quickRule:
      'Cirílico + CAMINHONETE Gen 4 + estepe plana → Cazaquistão. Cirílico + ROOF RACK + placa c/ FAIXA VERMELHA + montanhas → Quirguistão. Árabe + placas AMARELAS + montanhas escuras → Omã. Árabe + placa c/ FAIXA BORDÔ + deserto plano → Catar.',
    comparisonRows: [
      {
        label: 'Placas de Carro (Diferenciador nº 1)',
        category: 'plates',
        values: {
          KZ: { text: 'Branca c/ bandeira azul "KZ"', svgId: 'plate-ru' },
          KG: { text: 'Branca c/ FAIXA VERMELHA ("KG")', highlight: true, svgId: 'plate-kg' },
          OM: { text: 'AMARELAS (particulares!)', highlight: true, svgId: 'plate-co' },
          QA: { text: 'Branca c/ FAIXA BORDÔ ("QATAR")', highlight: true, svgId: 'plate-qa' },
        },
      },
      {
        label: 'Google Car & Relevo',
        category: 'googleCar',
        values: {
          KZ: {
            text: 'CAMINHONETE branca (Gen 4) • Estepe plana',
            highlight: true,
            svgId: 'car-pickup',
            imageUrl: '/images/cars/car-kz-pickup.jpg',
            imageCaption: 'Caminhonete branca Gen 4 com suportes pretos na caçamba no Cazaquistão.',
          },
          KG: {
            text: 'ROOF RACK prata + espelhos (Gen 3) • Montanhas',
            highlight: true,
            svgId: 'car-gt-rack',
            imageUrl: '/images/cars/car-kg-rack.jpg',
            imageCaption: 'Roof rack prateado com retrovisores quadrados visíveis no Quirguistão.',
          },
          OM: { text: 'Gen 4 • Montanhas rochosas escuras + casas brancas', svgId: 'car-gen4' },
          QA: { text: 'Gen 4 • Deserto 100% plano + Doha', svgId: 'car-gen4' },
        },
      },
    ],
    eliminatorClues: [
      {
        id: 'kz-pickup-steppe',
        label: 'Cirílico + caminhonete branca Gen 4 + estepe plana (letras қ, ғ, ң)',
        category: 'googleCar',
        matches: ['KZ'],
        explanation: 'Pickup Gen 4 na estepe cirílica crava o Cazaquistão.',
      },
      {
        id: 'kg-red-plate-rack',
        label: 'Cirílico + placa com faixa vermelha à esquerda + roof rack + montanhas',
        category: 'plates',
        matches: ['KG'],
        explanation: 'Faixa vermelha na placa e montanhas Tian Shan entregam o Quirguistão.',
      },
      {
        id: 'om-yellow-plate',
        label: 'Árabe + Inglês (sem hebraico) + placas de carro AMARELAS + montanhas escuras',
        category: 'plates',
        matches: ['OM'],
        explanation: 'Placas amarelas em ambiente árabe/inglês cravam Omã.',
      },
      {
        id: 'qa-maroon-plate',
        label: 'Árabe + Inglês + placa branca com faixa BORDÔ à esquerda + deserto plano',
        category: 'plates',
        matches: ['QA'],
        explanation: 'Faixa bordô na placa e terreno plano entregam o Catar.',
      },
    ],
  },
  {
    id: 'ilhas-territorios',
    title: 'Ilhas Faroé × Groenlândia × Curaçao × Reunião × Guam',
    subtitle: 'Ilhas & Territórios Clássicos • Metas de Carro e Clima',
    badge: 'Clássico #27',
    isIslandDuel: true,
    countries: ['FO', 'GL', 'CW', 'RE', 'GU'],
    whyConfusing:
      'Territórios insulares icônicos que caem com frequência no GeoGuessr e têm metas de veículo/roof rack muito específicos que resolvem a rodada em segundos.',
    quickRule:
      'Roof rack + penhascos verdes + telhado de grama + ø → Faroé. Casas coloridas na rocha/gelo + barco/quadriciclo → Groenlândia. Roof rack barra preta + Holandês/Papiamento + cactos → Curaçao. Fita preta ATRÁS à direita + Francês + Sol ao Norte → Reunião. Padrão EUA + postes grossos anti-tufão + palmeiras → Guam.',
    comparisonRows: [
      {
        label: 'Veículo / Roof Rack',
        category: 'googleCar',
        values: {
          FO: {
            text: 'ROOF RACK prata (Gen 3)',
            svgId: 'car-gt-rack',
            imageUrl: '/images/cars/car-fo-rack.jpg',
            imageCaption: 'Barras prateadas do roof rack e espelho esquerdo nas Ilhas Faroé.',
          },
          GL: {
            text: 'Barco / Quadriciclo / Trator / Trekker ártico',
            highlight: true,
            svgId: 'car-mn-rack',
            imageUrl: '/images/cars/car-gl-arctic.jpg',
            imageCaption: 'Veículos especiais da cobertura ártica na Groenlândia.',
          },
          CW: {
            text: 'ROOF RACK barra preta grossa',
            highlight: true,
            svgId: 'car-do-rack',
            imageUrl: '/images/cars/car-cw-rack.jpg',
            imageCaption: 'Roof rack característico visto em Curaçao.',
          },
          RE: {
            text: 'FITA PRETA TRASEIRA direita (não frente!)',
            highlight: true,
            svgId: 'car-gh-tape',
            imageUrl: '/images/cars/car-re-tape.jpg',
            imageCaption: 'Fita preta na barra traseira direita na Ilha da Reunião.',
          },
          GU: { text: 'Gen 3 antena curta • Postes grossos', svgId: 'car-stubby' },
        },
      },
      {
        label: 'Idioma & Ambiente',
        values: {
          FO: { text: 'Feroês (ø, ð) • Penhascos verdes sem árvores' },
          GL: { text: 'Groenlandês (q, k, aa) • Gelo e casas coloridas' },
          CW: { text: 'Holandês / Papiamento ("Kaya") • Cactos no Caribe', highlight: true },
          RE: { text: 'FRANCÊS + placas UE 974 • Vulcão tropical (Sul)', highlight: true },
          GU: { text: 'Inglês + Chamorro • "SPEED LIMIT" (mph) tropical', highlight: true },
        },
      },
    ],
    eliminatorClues: [
      {
        id: 'fo-cliffs',
        label: 'Penhascos verdes sem árvores + telhados de grama + roof rack + letra ø',
        category: 'poles',
        matches: ['FO'],
        explanation: 'Assinatura visual das Ilhas Faroé.',
      },
      {
        id: 'gl-arctic',
        label: 'Casas coloridas sobre rocha/gelo + cobertura de barco/quadriciclo',
        category: 'googleCar',
        matches: ['GL'],
        explanation: 'Inconfundível: Groenlândia.',
      },
      {
        id: 'cw-dutch-cactus',
        label: 'Roof rack barra preta + Holandês/Papiamento ("Kaya") + cactos',
        category: 'signs',
        matches: ['CW'],
        explanation: 'Holandês/Papiamento em ilha seca caribenha crava Curaçao.',
      },
      {
        id: 're-back-tape',
        label: 'Fita preta na barra traseira direita + Francês + placas francesas + sol ao norte',
        category: 'googleCar',
        matches: ['RE'],
        explanation: 'Fita preta traseira + francês no Hemisfério Sul entrega a Ilha da Reunião.',
      },
      {
        id: 'gu-usa-typhoon',
        label: 'Sinalização dos EUA (SPEED LIMIT mph) + postes de concreto grossos + palmeiras',
        category: 'signs',
        matches: ['GU'],
        explanation: 'Padrão americano tropical no Pacífico com postes anti-tufão entrega Guam.',
      },
    ],
  },
];
