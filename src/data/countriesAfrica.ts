import { Country } from '../types/geo';

export const AFRICA_COUNTRIES: Country[] = [
  // ==================== DUELO 19: ÁFRICA AUSTRAL (BW x LS x SZ x NA) ====================
  {
    code: 'BW',
    isoNumeric: '072',
    name: 'Botsuana',
    englishName: 'Botswana',
    flag: '🇧🇼',
    continent: 'África',
    hemisphere: 'Sul',
    duelId: 'africa-austral',
    script: 'Latino',
    roadLineType: 'borda-amarela',
    drivingSide: 'Esquerda',
    domain: '.bw',
    phoneCode: '+267',
    languages: ['Inglês', 'Tswana'],
    currency: 'Pula (P)',
    speedUnit: 'km/h',
    streetWords: ['Road', 'Street', 'Drive', 'Avenue'],
    goldenTip:
      'Mão ESQUERDA + linha externa AMARELA + terreno MUITO PLANO com acácias e areia clara + placas de carro AZUIS CLARAS na frente (ou brancas) + carro branco Gen 3/4.',
    metaPoints: [
      {
        title: 'Placas azuis claras (dianteira) + padrão SADC',
        detail:
          'Carros particulares em Botsuana usam placa azul bem clara na frente e amarela/azul atrás — mesmo borradas chamam atenção no meio do padrão SADC.',
        level: 'Básico',
      },
      {
        title: 'Terreno super plano e arenoso (Kalahari)',
        detail:
          'Diferente das montanhas do Lesoto e das colinas verdes de Eswatini, Botsuana é quase totalmente plana, seca e cheia de arbustos espinhosos.',
        level: 'Básico',
      },
    ],
    clues: {
      roadLines: {
        title: 'Borda amarela contínua + centro branco',
        summary: 'Mão esquerda; mesmo padrão SADC da África do Sul com linhas externas amarelas.',
        tags: ['borda amarela', 'mão esquerda', 'sadc'],
        svgId: 'road-za',
      },
      bollards: {
        title: 'Marcos de concreto baixos / faixas refletivas',
        summary: 'Poucos bollards; estradas retas no deserto/savana.',
        tags: ['amarelo', 'simples'],
        svgId: 'bollard-za',
      },
      signs: {
        title: 'Placas SADC (azul/verde) + "Gaborone / Francistown"',
        summary: 'Placas direcionais verdes com borda branca (como ZA) e avisos de animais (vacas/elefantes).',
        tags: ['sadc', 'inglês'],
        svgId: 'sign-za',
      },
      plates: {
        title: 'AZUL CLARO (frente) / AMARELA ou AZUL',
        summary: 'Placas azul-bebê são um dos melhores diferenciadores de Botsuana na África Austral.',
        tags: ['azul claro', 'amarela'],
        svgId: 'plate-us',
      },
      poles: {
        title: 'Postes de madeira simples + savana plana',
        summary: 'Vegetação baixa de acácias sobre areia clara.',
        tags: ['madeira', 'plano'],
        svgId: 'pole-wood',
      },
      googleCar: {
        title: 'Carro branco (Gen 3 / Gen 4)',
        summary: 'Sem roof rack nem snorkel; carro branco limpo.',
        tags: ['gen 3', 'gen 4'],
        svgId: 'car-gen4',
      },
    },
  },
  {
    code: 'LS',
    isoNumeric: '426',
    name: 'Lesoto',
    englishName: 'Lesotho',
    flag: '🇱🇸',
    continent: 'África',
    hemisphere: 'Sul',
    duelId: 'africa-austral',
    script: 'Latino',
    roadLineType: 'borda-amarela',
    drivingSide: 'Esquerda',
    domain: '.ls',
    phoneCode: '+266',
    languages: ['Sesotho', 'Inglês'],
    currency: 'Loti (L)',
    speedUnit: 'km/h',
    streetWords: ['Road', 'Street', 'Main North', 'Main South'],
    goldenTip:
      'Mão ESQUERDA + MONTANHAS ALTAS E DRÁSTICAS sem árvores (todo o país acima de 1.400m!) + RONDAVELS (casas redondas de pedra/palha) + placas brancas c/ texto AZUL.',
    metaPoints: [
      {
        title: 'Relevo montanhoso dramático + rondavels de pedra',
        detail:
          'O Lesoto é o "Reino no Céu": vales profundos, montanhas de topo plano cobertas de capim seco/verde sem florestas e casinhas circulares de pedra (rondavels).',
        level: 'Básico',
      },
      {
        title: 'Placas brancas com texto azul + pessoas de cobertor',
        detail:
          'Placas veiculares brancas com caracteres azuis escuros; moradores frequentemente vestem cobertores tradicionais coloridos (Basotho blankets).',
        level: 'Intermediário',
      },
    ],
    clues: {
      roadLines: {
        title: 'Borda amarela contínua + centro branco',
        summary: 'Mão esquerda; padrão SADC em estradas sinuosas de montanha.',
        tags: ['borda amarela', 'mão esquerda'],
        svgId: 'road-za',
      },
      bollards: {
        title: 'Blocos de pedra / muretas baixas nas curvas',
        summary: 'Estradas de serra protegidas por pedras brancas ou muretas simples.',
        tags: ['pedra', 'simples'],
        svgId: 'bollard-za',
      },
      signs: {
        title: 'Placas SADC (azul/verde) + nomes em Sesotho',
        summary: 'Prefixos como Ha-, Thaba-, Mafeteng, Maseru e placas direcionais verdes.',
        tags: ['sadc', 'sesotho'],
        svgId: 'sign-za',
      },
      plates: {
        title: 'Branca com texto AZUL escuro',
        summary: 'Placas brancas limpas com fonte azul (ou antigas azuis).',
        tags: ['branca', 'texto azul'],
        svgId: 'plate-us',
      },
      poles: {
        title: 'Postes de madeira + montanhas sem árvores',
        summary: 'Rondavels de pedra espalhadas nas encostas e quase nenhuma árvore alta.',
        tags: ['montanhas', 'rondavels'],
        svgId: 'pole-wood',
      },
      googleCar: {
        title: 'Carro branco (Gen 3)',
        summary: 'Cobertura em Gen 3 em Maseru e principais rodovias de montanha.',
        tags: ['gen 3'],
        svgId: 'car-gen3',
      },
    },
  },
  {
    code: 'SZ',
    isoNumeric: '748',
    name: 'Eswatini (Suazilândia)',
    englishName: 'Eswatini',
    flag: '🇸🇿',
    continent: 'África',
    hemisphere: 'Sul',
    duelId: 'africa-austral',
    script: 'Latino',
    roadLineType: 'borda-amarela',
    drivingSide: 'Esquerda',
    domain: '.sz',
    phoneCode: '+268',
    languages: ['Swazi', 'Inglês'],
    currency: 'Lilangeni (E)',
    speedUnit: 'km/h',
    streetWords: ['Road', 'Street', 'MR'],
    goldenTip:
      'Mão ESQUERDA + linha externa AMARELA + colinas verdes onduladas com pinheiros/eucaliptos + rodovias "MR" + placas brancas com borda preta ou texto azul ("SD").',
    metaPoints: [
      {
        title: 'Mais verde e arborizado que Botsuana e Lesoto',
        detail:
          'Eswatini tem colinas suaves bem verdes, florestas de pinheiros/eucaliptos e canaviais — muito diferente do deserto plano de Botsuana e das montanhas peladas do Lesoto.',
        level: 'Básico',
      },
      {
        title: 'Rodovias "MR" + placas "SD" (Swaziland)',
        detail:
          'As rodovias principais usam a sigla MR (ex.: MR3, MR1) e muitas placas de carro ainda trazem letras "SD" em fundo branco ou azul claro.',
        level: 'Intermediário',
      },
    ],
    clues: {
      roadLines: {
        title: 'Borda amarela contínua + centro branco',
        summary: 'Mão esquerda; padrão SADC igual ao da África do Sul.',
        tags: ['borda amarela', 'mão esquerda'],
        svgId: 'road-za',
      },
      bollards: {
        title: 'Postes simples / faixas refletivas',
        summary: 'Bollards simples no padrão sul-africano.',
        tags: ['amarelo', 'simples'],
        svgId: 'bollard-za',
      },
      signs: {
        title: 'Placas SADC verdes + códigos "MR"',
        summary: 'Placas rodoviárias verdes com rotas MR (Main Road) e nomes como Mbabane / Manzini.',
        tags: ['sadc', 'mr'],
        svgId: 'sign-za',
      },
      plates: {
        title: 'Brancas com selo azul/preto ("SD")',
        summary: 'Placas retangulares brancas ou azul-claro.',
        tags: ['branca', 'sd'],
        svgId: 'plate-za',
      },
      poles: {
        title: 'Postes de madeira + colinas verdes com pinheiros',
        summary: 'Paisagem subtropical verdejante com solo avermelhado.',
        tags: ['madeira', 'verde'],
        svgId: 'pole-wood',
      },
      googleCar: {
        title: 'Carro branco (Gen 3)',
        summary: 'Cobertura em Gen 3 em quase todas as rodovias MR.',
        tags: ['gen 3'],
        svgId: 'car-gen3',
      },
    },
  },
  {
    code: 'NA',
    isoNumeric: '516',
    name: 'Namíbia',
    englishName: 'Namibia',
    flag: '🇳🇦',
    continent: 'África',
    hemisphere: 'Sul',
    duelId: 'africa-austral',
    script: 'Latino',
    roadLineType: 'borda-amarela',
    drivingSide: 'Esquerda',
    domain: '.na',
    phoneCode: '+264',
    languages: ['Inglês', 'Alemão', 'Africâner'],
    currency: 'Dólar Namibiano (N$)',
    speedUnit: 'km/h',
    streetWords: ['Street', 'Road', 'Straße', 'Straat', 'Ave'],
    goldenTip:
      'Mão ESQUERDA + CAMINHONETE (pickup) em Gen 4 recente + PLACAS DE CARRO AMARELAS + deserto hiper-seco (Namibe) + nomes em Alemão/Africâner/Inglês.',
    metaPoints: [
      {
        title: 'Cobertura Gen 4 nova com caminhonete + placas amarelas',
        detail:
          'A Namíbia entrou recentemente no Street View em Gen 4 nítido (pickup branca/azul) e usa placas de carro AMARELAS com borda preta.',
        level: 'Básico',
      },
      {
        title: 'Alemão + Africâner no Hemisfério Sul',
        detail:
          'Por herança colonial, cidades como Windhoek, Swakopmund e Lüderitz têm ruas em alemão (Straße) misturadas com inglês e africâner — único lugar assim na África!',
        level: 'Básico',
      },
    ],
    clues: {
      roadLines: {
        title: 'Borda amarela contínua + estradas de cascalho',
        summary: 'Mão esquerda; rodovias asfaltadas padrão SADC e muitas estradas retas de cascalho no deserto.',
        tags: ['borda amarela', 'deserto', 'mão esquerda'],
        svgId: 'road-za',
      },
      bollards: {
        title: 'Marcos de concreto / refletores simples',
        summary: 'Estradas retíssimas no deserto com sinalização SADC.',
        tags: ['simples', 'deserto'],
        svgId: 'bollard-za',
      },
      signs: {
        title: 'Placas SADC (B1, C14) + Alemão/Inglês',
        summary: 'Rodovias com códigos B, C e D em placas verdes SADC.',
        tags: ['sadc', 'alemão'],
        svgId: 'sign-za',
      },
      plates: {
        title: 'AMARELAS (frente e trás)',
        summary: 'Frota particular usa placa amarela brilhante (terminando em "NA").',
        tags: ['amarela'],
        svgId: 'plate-co',
      },
      poles: {
        title: 'Postes simples + savana árida / dunas',
        summary: 'Vegetação muito esparsa, solo pedregoso/arenoso e montanhas secas.',
        tags: ['deserto', 'madeira'],
        svgId: 'pole-wood',
      },
      googleCar: {
        title: 'CAMINHONETE (Gen 4 recente)',
        summary: 'Cobertura moderna em Gen 4 feita por pickup.',
        tags: ['caminhonete', 'pickup', 'gen 4'],
        svgId: 'car-pickup',
      },
    },
  },

  // ==================== DUELO 20: ÁFRICA OCIDENTAL (GH x NG x SN) ====================
  {
    code: 'GH',
    isoNumeric: '288',
    name: 'Gana',
    englishName: 'Ghana',
    flag: '🇬🇭',
    continent: 'África',
    hemisphere: 'Norte',
    duelId: 'africa-ocidental',
    script: 'Latino',
    roadLineType: 'borda-branca',
    drivingSide: 'Direita',
    domain: '.gh',
    phoneCode: '+233',
    languages: ['Inglês'],
    currency: 'Cedi (GH₵)',
    speedUnit: 'km/h',
    streetWords: ['Road', 'Street', 'Highway', 'Junction'],
    goldenTip:
      'FITA PRETA NO CANTO DIANTEIRO DIREITO DO ROOF RACK ("Ghana Tape" — meta nº 1 do GeoGuessr!) + mão direita + inglês + terra vermelha.',
    metaPoints: [
      {
        title: 'Fita isolante preta no roof rack ("Ghana Tape")',
        detail:
          'Olhe para baixo: a barra dianteira direita do bagageiro (roof rack) do Google Car tem uma FITA PRETA enrolada — pista mais icônica de todo o jogo!',
        level: 'Básico',
      },
      {
        title: 'Inglês + mão direita + terra vermelha tropical',
        detail:
          'Diferente do Senegal (francês), Gana fala inglês; diferente da Nigéria, não costuma ter carro de escolta policial atrás.',
        level: 'Básico',
      },
    ],
    clues: {
      roadLines: {
        title: 'Brancas (ou sem pintura em estradas de terra)',
        summary: 'Mão direita; rodovias asfaltadas com faixas brancas e acostamento de terra vermelha.',
        tags: ['mão direita', 'terra vermelha'],
        svgId: 'road-au',
      },
      bollards: {
        title: 'Marcos de concreto baixos / postes simples',
        summary: 'Sinalização viária simples e muitas barracas comerciais na beira da estrada.',
        tags: ['simples'],
        svgId: 'bollard-za',
      },
      signs: {
        title: 'Inglês + muitas fachadas religiosas/comerciais',
        summary: 'Placas em inglês com nomes como Accra, Kumasi, Tamale e códigos de telefone +233.',
        tags: ['inglês', 'gana'],
        svgId: 'sign-co',
      },
      plates: {
        title: 'Brancas (particulares) e AMARELAS (comerciais)',
        summary: 'Placas com bandeira de Gana no canto superior direito.',
        tags: ['branca', 'amarela'],
        svgId: 'plate-za',
      },
      poles: {
        title: 'Postes de madeira e concreto + palmeiras',
        summary: 'Vegetação tropical densa no sul e savana mais seca no norte.',
        tags: ['madeira', 'tropical'],
        svgId: 'pole-wood',
      },
      googleCar: {
        title: 'ROOF RACK com FITA PRETA (dianteira direita)',
        summary: 'A lendária "Ghana Tape": fita preta enrolada na barra dianteira direita do rack.',
        tags: ['fita preta', 'roof rack', 'ghana tape'],
        svgId: 'car-gh-tape',
      },
    },
  },
  {
    code: 'NG',
    isoNumeric: '566',
    name: 'Nigéria',
    englishName: 'Nigeria',
    flag: '🇳🇬',
    continent: 'África',
    hemisphere: 'Norte',
    duelId: 'africa-ocidental',
    script: 'Latino',
    roadLineType: 'borda-branca',
    drivingSide: 'Direita',
    domain: '.ng',
    phoneCode: '+234',
    languages: ['Inglês'],
    currency: 'Naira (₦)',
    speedUnit: 'km/h',
    streetWords: ['Road', 'Street', 'Way', 'Expressway', 'Close'],
    goldenTip:
      'CARRO DE ESCOLTA POLICIAL seguindo logo atrás do Google Car + roof rack com barras pretas/amarelas + inglês + placas brancas c/ texto VERDE/AZUL.',
    metaPoints: [
      {
        title: 'Carro de escolta policial atrás ("Follow Car")',
        detail:
          'Olhe para trás: em grande parte da Nigéria, uma caminhonete ou carro da polícia (muitas vezes com sirene/luzes no teto) acompanha o Google Car de perto!',
        level: 'Básico',
      },
      {
        title: 'Roof rack com fita amarela/preta + táxis amarelos (Lagos)',
        detail:
          'Diferente da fita preta única de Gana, na Nigéria o carro costuma ter barras grossas ou fita amarela/preta (ou sem a Ghana Tape) + vans amarelas com listras pretas (Danfo) em Lagos.',
        level: 'Básico',
      },
    ],
    clues: {
      roadLines: {
        title: 'Brancas (ou pistas largas sem marcação)',
        summary: 'Mão direita; grandes vias urbanas movimentadas e rodovias com acostamento de terra.',
        tags: ['mão direita', 'urbano'],
        svgId: 'road-au',
      },
      bollards: {
        title: 'Meio-fio pintado preto/branco',
        summary: 'Poucos bollards; meio-fio urbano frequentemente pintado de preto e branco.',
        tags: ['preto e branco'],
        svgId: 'bollard-za',
      },
      signs: {
        title: 'Inglês + fachadas densas (Lagos, Abuja, Ibadan)',
        summary: 'Muitas placas comerciais em inglês e códigos estaduais nas placas de carro.',
        tags: ['inglês', 'nigéria'],
        svgId: 'sign-co',
      },
      plates: {
        title: 'Brancas com letras AZUIS ou VERDES',
        summary: 'Placas no formato americano com topo verde/branco e texto azul ou verde.',
        tags: ['branca', 'verde', 'azul'],
        svgId: 'plate-mx',
      },
      poles: {
        title: 'Postes de concreto + fiação densa',
        summary: 'Cidades muito populosas com motos, triciclos amarelos (Keke) e terra avermelhada.',
        tags: ['concreto', 'urbano'],
        svgId: 'pole-wood',
      },
      googleCar: {
        title: 'CARRO DE ESCOLTA POLICIAL atrás + roof rack',
        summary: 'Viatura policial escoltando o carro do Street View é a assinatura nº 1 da Nigéria.',
        tags: ['escolta', 'polícia', 'roof rack'],
        svgId: 'car-escort',
      },
    },
  },
  {
    code: 'SN',
    isoNumeric: '686',
    name: 'Senegal',
    englishName: 'Senegal',
    flag: '🇸🇳',
    continent: 'África',
    hemisphere: 'Norte',
    duelId: 'africa-ocidental',
    script: 'Latino',
    roadLineType: 'borda-branca',
    drivingSide: 'Direita',
    domain: '.sn',
    phoneCode: '+221',
    languages: ['Francês', 'Wolof'],
    currency: 'Franco CFA (XOF)',
    speedUnit: 'km/h',
    streetWords: ['Rue', 'Avenue', 'Route', 'Boulevard'],
    goldenTip:
      'FRANCÊS na África Ocidental + RIFT NO CÉU (rasgo no céu em Gen 3!) + BAOBÁS gigantes + placas de carro AZUIS (antigas) ou brancas + solo arenoso seco.',
    metaPoints: [
      {
        title: 'Francês + Rift no céu + Baobás',
        detail:
          'Gana e Nigéria falam inglês. Viu placas em FRANCÊS ("Rue", "Alimentation", "Quincaillerie") + solo arenoso com árvores baobá e rasgo no céu (Gen 3) → Senegal!',
        level: 'Básico',
      },
      {
        title: 'Placas de carro azuis + táxis amarelos/pretos',
        detail:
          'Muitos carros no Senegal usam placas retangulares AZUIS escuras com letras brancas (ou brancas com faixa azul).',
        level: 'Intermediário',
      },
    ],
    clues: {
      roadLines: {
        title: 'Brancas padrão francês (bordas tracejadas)',
        summary: 'Mão direita; sinalização viária herdada do padrão francês.',
        tags: ['mão direita', 'francês'],
        svgId: 'road-se',
      },
      bollards: {
        title: 'Bollards estilo francês (cilíndrico c/ vermelho) em rodovias',
        summary: 'Algumas rodovias principais usam balizadores parecidos com os da França.',
        tags: ['francês', 'vermelho'],
        svgId: 'bollard-fr',
      },
      signs: {
        title: 'FRANCÊS ("Rue", "Route", "Pharmacie")',
        summary: 'Único país da África Ocidental no Street View com francês oficial.',
        tags: ['francês', 'baobá'],
        svgId: 'sign-sk',
      },
      plates: {
        title: 'AZUIS escuras (ou brancas longas)',
        summary: 'Placas totalmente azuis com texto branco são super típicas em Dakar e no interior.',
        tags: ['azul', 'branca'],
        svgId: 'plate-eu',
      },
      poles: {
        title: 'Baobás + postes de concreto estilo francês',
        summary: 'Savana seca (Sahel) com areia bege/alaranjada e árvores baobá de tronco enorme.',
        tags: ['baobá', 'arenoso'],
        svgId: 'pole-wood',
      },
      googleCar: {
        title: 'RIFT NO CÉU (Gen 3) / Gen 4 recente',
        summary: 'Rasgo no céu na cobertura Gen 3 (sem a fita preta de Gana).',
        tags: ['rift no céu', 'gen 3', 'gen 4'],
        svgId: 'car-gen3',
      },
    },
  },

  // ==================== DUELO 21: ÁFRICA ORIENTAL & NORTE (KE x UG x RW x TN) ====================
  {
    code: 'KE',
    isoNumeric: '404',
    name: 'Quênia',
    englishName: 'Kenya',
    flag: '🇰🇪',
    continent: 'África',
    hemisphere: 'Sul',
    duelId: 'africa-oriental-norte',
    script: 'Latino',
    roadLineType: 'centro-amarelo',
    drivingSide: 'Esquerda',
    domain: '.ke',
    phoneCode: '+254',
    languages: ['Inglês', 'Suaíli'],
    currency: 'Xelim Queniano (KSh)',
    speedUnit: 'km/h',
    streetWords: ['Road', 'Street', 'Avenue', 'Lane', 'Barabara'],
    goldenTip:
      'SNORKEL PRETO no lado dianteiro direito do Google Car (meta clássico!) + mão ESQUERDA + placas brancas na frente e AMARELAS atrás + Inglês/Suaíli + terra vermelha.',
    metaPoints: [
      {
        title: 'Snorkel preto no capô direito (Quênia Snorkel)',
        detail:
          'Olhe para a frente direita do carro: boa parte da cobertura do Quênia tem um tubo de snorkel preto subindo ao lado do para-brisa!',
        level: 'Básico',
      },
      {
        title: 'Mão esquerda + placa dianteira branca e traseira amarela',
        detail:
          'Como ex-colônia britânica, o Quênia dirige na esquerda e usa placa branca na frente e AMARELA atrás (assim como Uganda).',
        level: 'Básico',
      },
    ],
    clues: {
      roadLines: {
        title: 'Centro amarelo + bordas brancas (ou tudo branco)',
        summary: 'Mão esquerda; rodovias asfaltadas cercadas por terra vermelha viva.',
        tags: ['mão esquerda', 'terra vermelha'],
        svgId: 'road-latam',
      },
      bollards: {
        title: 'Marcos de concreto brancos / pretos',
        summary: 'Marcos simples nas margens das estradas da savana.',
        tags: ['simples'],
        svgId: 'bollard-za',
      },
      signs: {
        title: 'Inglês + Suaíli ("M-PESA" em todo lugar!)',
        summary: 'Lojas pintadas de verde com "M-PESA" e placas em inglês/suaíli entregam o Quênia na hora.',
        tags: ['m-pesa', 'inglês', 'suaíli'],
        svgId: 'sign-co',
      },
      plates: {
        title: 'Branca frente + AMARELA atrás ("Kxx")',
        summary: 'Placas geralmente começam com a letra K.',
        tags: ['traseira amarela', 'branca'],
        svgId: 'plate-gb',
      },
      poles: {
        title: 'Postes de madeira/concreto + acácias de copa plana',
        summary: 'Savana com acácias guarda-chuva e solo vermelho intenso.',
        tags: ['savana', 'terra vermelha'],
        svgId: 'pole-wood',
      },
      googleCar: {
        title: 'SNORKEL PRETO no capô direito (Gen 3/4)',
        summary: 'O famoso snorkel preto na lateral direita do carro (e cobertura Gen 4 nova com carro preto/prata).',
        tags: ['snorkel', 'gen 3', 'gen 4'],
        svgId: 'car-snorkel',
      },
    },
  },
  {
    code: 'UG',
    isoNumeric: '800',
    name: 'Uganda',
    englishName: 'Uganda',
    flag: '🇺🇬',
    continent: 'África',
    hemisphere: 'Norte',
    duelId: 'africa-oriental-norte',
    script: 'Latino',
    roadLineType: 'borda-branca',
    drivingSide: 'Esquerda',
    domain: '.ug',
    phoneCode: '+256',
    languages: ['Inglês', 'Suaíli', 'Luganda'],
    currency: 'Xelim Ugandense (UGX)',
    speedUnit: 'km/h',
    streetWords: ['Road', 'Street', 'Drive', 'Close'],
    goldenTip:
      'Mão ESQUERDA + CAPÔ BRANCO do Google Car (SEM snorkel!) + terra MUITO VERMELHA + vegetação tropical densa (bananeiras) + placas "Uxx" (branca frente / amarela trás).',
    metaPoints: [
      {
        title: 'Google Car BRANCO sem snorkel (separa do Quênia!)',
        detail:
          'Em Uganda, quase toda a cobertura (concentrada em Kampala, Entebbe e Jinja) mostra o capô/frente BRANCA do carro sem o snorkel preto do Quênia.',
        level: 'Básico',
      },
      {
        title: 'Muito verde, bananeiras e mototáxis (boda-boda)',
        detail:
          'Mais úmido e verde que a savana queniana, com terra vermelho-tijolo marcante e placas começando com "U".',
        level: 'Intermediário',
      },
    ],
    clues: {
      roadLines: {
        title: 'Brancas ou estradas de terra vermelha',
        summary: 'Mão esquerda; muitas vias urbanas e vicinais de barro vermelho.',
        tags: ['mão esquerda', 'terra vermelha'],
        svgId: 'road-au',
      },
      bollards: {
        title: 'Meio-fio simples / marcos de concreto',
        summary: 'Infraestrutura urbana densa em Kampala e entorno.',
        tags: ['simples'],
        svgId: 'bollard-za',
      },
      signs: {
        title: 'Inglês + anúncios "MTN" (amarelo) e "Airtel" (vermelho)',
        summary: 'Muitas fachadas amarelas da MTN (em vez do verde M-PESA do Quênia).',
        tags: ['inglês', 'mtn'],
        svgId: 'sign-co',
      },
      plates: {
        title: 'Branca frente + AMARELA atrás ("Uxx")',
        summary: 'Placas seguem o padrão britânico/leste africano começando com U.',
        tags: ['traseira amarela', 'branca'],
        svgId: 'plate-gb',
      },
      poles: {
        title: 'Postes de madeira + bananeiras e solo vermelho',
        summary: 'Vegetação equatorial exuberante com telhados metálicos enferrujados.',
        tags: ['bananeiras', 'terra vermelha'],
        svgId: 'pole-wood',
      },
      googleCar: {
        title: 'CARRO BRANCO sem snorkel (Gen 3)',
        summary: 'Frente/capô branco visível ao olhar para baixo, sem o snorkel do Quênia.',
        tags: ['carro branco', 'gen 3'],
        svgId: 'car-gen3',
      },
    },
  },
  {
    code: 'RW',
    isoNumeric: '646',
    name: 'Ruanda',
    englishName: 'Rwanda',
    flag: '🇷🇼',
    continent: 'África',
    hemisphere: 'Sul',
    duelId: 'africa-oriental-norte',
    script: 'Latino',
    roadLineType: 'borda-branca',
    drivingSide: 'Direita',
    domain: '.rw',
    phoneCode: '+250',
    languages: ['Kinyarwanda', 'Inglês', 'Francês'],
    currency: 'Franco Ruandês (RWF)',
    speedUnit: 'km/h',
    streetWords: ['KN', 'KG', 'KK', 'Road', 'Avenue'],
    goldenTip:
      'MÃO DIREITA na África Oriental (Quênia e Uganda são esquerda!) + CAMINHONETE cinza/prata com rack (Gen 4) + ruas MUITO LIMPAS e colinas verdes + endereços "KN / KG / KK".',
    metaPoints: [
      {
        title: 'Mão DIREITA + Caminhonete Gen 4',
        detail:
          'Se a paisagem parece África Oriental (colinas verdes e terra vermelha), mas os carros estão na MÃO DIREITA e o veículo é uma pickup prata/cinza em Gen 4 → Ruanda!',
        level: 'Básico',
      },
      {
        title: 'Ruas limpas + códigos KN / KG / KK em Kigali',
        detail:
          'Kigali tem placas de rua padronizadas com códigos KN (Kigali Nyarugenge), KG (Gasabo) e KK (Kicukiro) e calçadas extremamente limpas.',
        level: 'Básico',
      },
    ],
    clues: {
      roadLines: {
        title: 'Brancas bem pintadas (mão DIREITA)',
        summary: 'Mão direita; asfalto novo e bem sinalizado nas colinas.',
        tags: ['mão direita', 'borda branca'],
        svgId: 'road-au',
      },
      bollards: {
        title: 'Meio-fio limpo / refletores modernos',
        summary: 'Infraestrutura viária bem cuidada, com canteiros arborizados.',
        tags: ['limpo'],
        svgId: 'bollard-za',
      },
      signs: {
        title: 'Kinyarwanda + Inglês + Francês ("KN / KG / KK")',
        summary: 'Mistura dos três idiomas e placas de rua com códigos KN/KG/KK em Kigali.',
        tags: ['kinyarwanda', 'kn', 'mão direita'],
        svgId: 'sign-co',
      },
      plates: {
        title: 'Brancas (frente) e AMARELAS (trás) — padrão "RAx"',
        summary: 'Placas começam com R (ex.: RAD, RAE).',
        tags: ['traseira amarela', 'branca'],
        svgId: 'plate-gb',
      },
      poles: {
        title: 'Colinas verdes em terraços ("País das Mil Colinas")',
        summary: 'Relevo muito ondulado e verde com bananeiras, eucaliptos e chá.',
        tags: ['colinas', 'verde'],
        svgId: 'pole-wood',
      },
      googleCar: {
        title: 'CAMINHONETE prata/cinza com rack (Gen 4)',
        summary: 'Cobertura Gen 4 nítida feita por pickup cinza/prata.',
        tags: ['caminhonete', 'pickup', 'gen 4'],
        svgId: 'car-pickup',
      },
    },
  },
  {
    code: 'TN',
    isoNumeric: '788',
    name: 'Tunísia',
    englishName: 'Tunisia',
    flag: '🇹🇳',
    continent: 'África',
    hemisphere: 'Norte',
    duelId: 'africa-oriental-norte',
    script: 'Árabe',
    roadLineType: 'borda-branca',
    drivingSide: 'Direita',
    domain: '.tn',
    phoneCode: '+216',
    languages: ['Árabe', 'Francês'],
    currency: 'Dinar Tunisiano (TND)',
    speedUnit: 'km/h',
    streetWords: ['Avenue', 'Rue', 'Route', 'شارع', 'نهج'],
    uniqueChars: ['تونس', 'شارع'],
    goldenTip:
      'Único país do Norte da África com cobertura ampla + ÁRABE e FRANCÊS juntos + PLACAS DE CARRO PRETAS com texto branco + carro de escolta em vários trechos.',
    metaPoints: [
      {
        title: 'Árabe + Francês + Placas de carro PRETAS',
        detail:
          'Placas bilíngues em Árabe e Francês (enquanto Jordânia e Emirados usam Árabe + Inglês!) combinadas com placas veiculares PRETAS com escrita branca ("تونس") cravam a Tunísia.',
        level: 'Básico',
      },
      {
        title: 'Arquitetura mediterrânea branca e azul + oliveiras',
        detail:
          'Casas cúbicas brancas com portas/janelas azuis, oliveiras e cactos figo-da-índia em solo claro.',
        level: 'Intermediário',
      },
    ],
    clues: {
      roadLines: {
        title: 'Brancas padrão francês',
        summary: 'Mão direita; sinalização viária inspirada no modelo francês.',
        tags: ['mão direita', 'borda branca'],
        svgId: 'road-se',
      },
      bollards: {
        title: 'Marcos de concreto brancos com topo vermelho',
        summary: 'Marcos quilométricos baixos estilo francês (branco + topo vermelho).',
        tags: ['vermelho', 'branco'],
        svgId: 'bollard-fr',
      },
      signs: {
        title: 'Bilíngue ÁRABE + FRANCÊS',
        summary: 'Único país árabe no Street View onde o segundo idioma nas placas é o FRANCÊS.',
        tags: ['árabe', 'francês'],
        svgId: 'sign-ar-fr',
      },
      plates: {
        title: 'PRETAS com números brancos e "تونس" no meio',
        summary: 'Placas pretas longas com dois blocos numéricos brancos separados por texto árabe.',
        tags: ['preta', 'árabe'],
        svgId: 'plate-id',
      },
      poles: {
        title: 'Postes de concreto vazados estilo francês + oliveiras',
        summary: 'Paisagem mediterrânea seca com oliveiras e casas brancas.',
        tags: ['oliveiras', 'mediterrâneo'],
        svgId: 'pole-wood',
      },
      googleCar: {
        title: 'Gen 3/4 (frequentemente com carro de escolta branco)',
        summary: 'Em diversas estradas há um carro branco acompanhando atrás.',
        tags: ['escolta', 'gen 3'],
        svgId: 'car-escort',
      },
    },
  },
];
