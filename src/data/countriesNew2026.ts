import { Country } from '../types/geo';

export const NEW_2026_COUNTRIES: Country[] = [
  {
    code: 'PY',
    isoNumeric: '600',
    name: 'Paraguai',
    englishName: 'Paraguay',
    flag: '🇵🇾',
    continent: 'América do Sul',
    hemisphere: 'Sul',
    duelId: 'cone-sul',
    script: 'Latino',
    roadLineType: 'centro-amarelo',
    drivingSide: 'Direita',
    domain: '.py',
    phoneCode: '+595',
    languages: ['Espanhol', 'Guarani'],
    currency: 'Guarani (₲ / Gs.)',
    speedUnit: 'km/h',
    streetWords: ['Calle', 'Avenida', 'Ruta', 'PY02', 'Tape'],
    uniqueChars: ['ñ', 'ỹ', 'ã'],
    goldenTip:
      'Parece muito o interior do Brasil (terra vermelha + poste escada + costas pretas nas placas!), MAS com CAMINHONETE em Gen 4 + ESPANHOL/GUARANI + portais nas entradas das cidades e preços em "Gs."!',
    metaPoints: [
      {
        title: 'CAMINHONETE (Pickup) c/ antena curta em Gen 4 (separa de AR, UY e BR!)',
        detail:
          'A cobertura oficial do Paraguai (lançada no fim de 2025) foi capturada com caminhonetes (pickups) brancas/prateadas/cinzas com antena curta (stubby) em Gen 4 — diferente do carro preto Gen 3 de Argentina/Uruguai!',
        level: 'Básico',
      },
      {
        title: 'Regra "Parece Brasil, mas fala Espanhol" + Portais de cidade',
        detail:
          'O leste paraguaio tem a mesma terra roxa/vermelha, postes escada e verso preto nas placas do Paraná e Mato Grosso do Sul, porém com comércio em Espanhol (e palavras em Guarani), números grossos nas placas de km/h e arcos decorativos na entrada das cidades.',
        level: 'Básico',
      },
      {
        title: 'Region Guessing: Leste Agrícola Vermelho × Chaco Seco a Oeste',
        detail:
          'A leste do Rio Paraguai (Assunção, Ciudad del Este, Encarnación) há colinas verdes de soja, palmeiras e barro vermelho intenso; a oeste (Chaco / Ruta Bioceánica) o terreno é 100% plano, seco e arbustivo.',
        level: 'Region Guessing',
      },
    ],
    clues: {
      roadLines: {
        title: 'Centro amarelo + bordas brancas',
        summary: 'Padrão sul-americano em asfalto novo nas rotas PY, frequentemente com acostamento de terra vermelha.',
        tags: ['centro amarelo', 'terra vermelha'],
        svgId: 'road-latam',
      },
      bollards: {
        title: 'Raros / Marcos simples nas rotas PY',
        summary: 'Poucos balizadores padronizados; observe os arcos/portais municipais na entrada das cidades.',
        tags: ['simples'],
        svgId: 'bollard-mx',
      },
      signs: {
        title: 'PARE + Costas pretas + Velocidade com dígitos grossos',
        summary: 'Muitas placas têm o verso pintado de preto (como no Brasil!), mas tudo escrito em Espanhol ("PARE", "DESPACIO").',
        tags: ['pare', 'costas pretas', 'espanhol'],
        svgId: 'sign-pare-latam',
      },
      plates: {
        title: 'Mercosul (faixa azul no topo) ou branca c/ detalhes vermelhos',
        summary: 'Frota moderna usa placa Mercosul ("PARAGUAY"); carros mais antigos têm placa branca com topo/letras avermelhadas.',
        tags: ['mercosul', 'vermelha'],
        svgId: 'plate-mercosul',
      },
      poles: {
        title: 'Poste escada (vazado embaixo) c/ base branca + madeira',
        summary: 'Mistura postes de concreto vazados na metade inferior (muitas vezes com a base pintada de branco) e postes de madeira.',
        tags: ['escada', 'base branca', 'concreto'],
        svgId: 'pole-br',
        imageUrl: '/images/poles/pole-br-ladder.jpg',
        imageCaption: 'Postes em escada com base caiada de branco são muito comuns no Paraguai (confira o idioma Espanhol para não confundir com o Brasil!).',
        imageCredit: 'Plonk It / Google Street View',
      },
      googleCar: {
        title: 'CAMINHONETE (Pickup) c/ antena curta (Gen 4)',
        summary: 'Caminhonetes brancas/prateadas/cinzas com antena curta (stubby) na cobertura oficial Gen 4 (2025+).',
        tags: ['caminhonete', 'pickup', 'antena curta', 'gen 4'],
        svgId: 'car-pickup',
      },
    },
  },
  {
    code: 'BA',
    isoNumeric: '070',
    name: 'Bósnia e Herzegovina',
    englishName: 'Bosnia and Herzegovina',
    flag: '🇧🇦',
    continent: 'Europa',
    hemisphere: 'Norte',
    duelId: 'balcas-ue',
    script: 'Latino',
    roadLineType: 'borda-branca',
    drivingSide: 'Direita',
    domain: '.ba',
    phoneCode: '+387',
    languages: ['Bósnio', 'Sérvio', 'Croata'],
    currency: 'Marco Conversível (KM)',
    speedUnit: 'km/h',
    streetWords: ['Ulica', 'Put', 'Bulevar', 'Trg', 'Улица'],
    uniqueChars: ['č', 'ć', 'đ', 'š', 'ž'],
    goldenTip:
      'Vales verdes estreitos com rios nos Bálcãs em GEN 4 NÍTIDA (SEM o sky rift de Montenegro/Albânia!) + placa c/ faixa azul "BIH" (sem estrelas da UE) + mistura de Latino e Cirílico + preços em "KM"!',
    metaPoints: [
      {
        title: 'Gen 4 nítida nos Bálcãs (sem Sky Rift e fora da UE!)',
        detail:
          'A cobertura oficial da Bósnia (fim de 2025) é em Gen 4 cristalina: não tem o rasgo no céu de Montenegro/Albânia, tem placas amarelas de entrada de cidade e faixa azul estreita "BIH" sem as estrelas amarelas da União Europeia (separa da Croácia!).',
        level: 'Básico',
      },
      {
        title: 'Placas de carro só usam 7 letras universais (A, E, J, K, M, O, T)',
        detail:
          'Formato `A12-K-345` usando apenas letras idênticas no alfabeto latino e no cirílico para valer nas duas entidades do país.',
        level: 'Intermediário',
      },
      {
        title: 'Region Guessing: Cirílico (Republika Srpska) × Latino (Federação)',
        detail:
          'Viu placas rodoviárias em CIRÍLICO (ou Cirílico acima do Latino)? Você está na Republika Srpska (norte e leste, como Banja Luka e Bijeljina). Só alfabeto Latino com muitos minaretes/mesquitas aponta para a Federação (Sarajevo, Tuzla, Mostar).',
        level: 'Region Guessing',
      },
    ],
    clues: {
      roadLines: {
        title: 'Brancas acompanhando rios e desfiladeiros verdes',
        summary: 'Mão direita; estradas sinuosas margeando rios esverdeados entre montanhas arborizadas.',
        tags: ['borda branca', 'bálcãs'],
        svgId: 'road-fi',
      },
      bollards: {
        title: 'Branco c/ topo preto ou faixa preta inclinada',
        summary: 'Estilo ex-Iugoslávia (semelhante à Croácia/Eslovênia): refletor vermelho no topo/faixa preta na frente e branco atrás.',
        tags: ['topo preto', 'faixa preta', 'vermelho'],
        svgId: 'bollard-it',
        imageUrl: '/images/bollards/bollard-hr.jpg',
        imageCaption: 'Bollard padrão Croácia/Bósnia com faixa preta inclinada próxima ao topo e refletor vermelho.',
      },
      signs: {
        title: 'Placas de cidade AMARELAS (Latino e/ou Cirílico)',
        summary: 'Placas amarelas com borda preta; na Republika Srpska trazem Cirílico em destaque.',
        tags: ['cidade amarela', 'cirílico', 'latino'],
        svgId: 'sign-eu-warn',
      },
      plates: {
        title: 'Branca com faixa azul "BIH" (sem estrelas UE)',
        summary: 'Faixa azul à esquerda sem o círculo de estrelas douradas da União Europeia.',
        tags: ['faixa azul', 'bih'],
        svgId: 'plate-eu',
      },
      poles: {
        title: 'Postes de concreto, madeira e luminárias octogonais',
        summary: 'Mistura postes rurais de madeira/concreto com postes metálicos octogonais altos nas áreas urbanas.',
        tags: ['concreto', 'madeira'],
        svgId: 'pole-wood',
      },
      googleCar: {
        title: 'Gen 4 super nítido (carro/SUV moderno sem rift)',
        summary: 'Cobertura oficial recente (2025+) em alta definição, sem antenas longas nem rasgos no céu.',
        tags: ['gen 4'],
        svgId: 'car-gen4',
      },
    },
  },
  {
    code: 'GE',
    isoNumeric: '268',
    name: 'Geórgia',
    englishName: 'Georgia',
    flag: '🇬🇪',
    continent: 'Ásia',
    hemisphere: 'Norte',
    duelId: 'oriente-medio-eurasia',
    script: 'Georgiano',
    roadLineType: 'borda-branca',
    drivingSide: 'Direita',
    domain: '.ge',
    phoneCode: '+995',
    languages: ['Georgiano'],
    currency: 'Lari Georgiano (₾ / GEL)',
    speedUnit: 'km/h',
    streetWords: ['ქუჩა (Kucha)', 'გამზირი (Gamziri)', 'Street'],
    uniqueChars: ['ა', 'ბ', 'გ', 'ქ', 'თ', 'ღ', 'წ'],
    goldenTip:
      'ALFABETO GEORGIANO exclusivo (`საქართველო` — letras redondas com ganchos que lembram corações!) + CANOS DE GÁS AMARELOS passando por cima dos portões nas ruas + placa branca c/ faixa azul "GE"!',
    metaPoints: [
      {
        title: 'Alfabeto Georgiano (Mkhedruli) mata o país em 1 segundo',
        detail:
          'Nenhuma outra língua no mundo usa essa escrita cheia de curvas redondas, laços e ganchos (`თბილისი`, `ქუჩა`). Nas rodovias principais aparece junto com inglês.',
        level: 'Básico',
      },
      {
        title: 'Tubos de gás AMARELOS aéreos nas calçadas e portões',
        detail:
          'Quando não houver texto visível nas vilas rurais, repare nos canos metálicos pintados de AMARELO correndo a 2–3 metros de altura ao longo dos muros e fazendo um arco sobre cada portão de garagem!',
        level: 'Básico',
      },
      {
        title: 'Cobertura Gen 4 / Caminhonete / Smallcam + Cáucaso',
        detail:
          'Lançada em meados de 2026 com Gen 4 nítida, caminhonetes/smallcam e trekkers alpinos. Grande Cáucaso nevado fica ao norte (Svaneti/Kazbegi), litoral úmido com palmeiras a oeste (Batumi) e vinhedos em Kakheti a leste.',
        level: 'Region Guessing',
      },
    ],
    clues: {
      roadLines: {
        title: 'Brancas padrão europeu/caucasiano',
        summary: 'Mão direita; linhas brancas em rodovias e estradas montanhosas.',
        tags: ['borda branca', 'cáucaso'],
        svgId: 'road-fi',
      },
      bollards: {
        title: 'Postes brancos c/ topo preto e refletor vermelho (estilo russo)',
        summary: 'Balizadores brancos com topo preto e refletor vermelho vertical (estilo pós-soviético) e muretas P&B nas curvas.',
        tags: ['branco', 'vermelho', 'preto e branco'],
        svgId: 'bollard-pl',
        imageUrl: '/images/bollards/bollard-ru.jpg',
        imageCaption: 'Bollard branco com topo preto e refletor vermelho usado na Geórgia e países vizinhos.',
      },
      signs: {
        title: 'Bilíngue GEORGIANO + Inglês (placas azuis/verdes)',
        summary: 'Placas direcionais modernas sempre exibem a escrita georgiana redonda acompanhada da transliteração latina.',
        tags: ['georgiano', 'bilíngue'],
        svgId: 'sign-eu-warn',
      },
      plates: {
        title: 'Branca com faixa azul "GE" à esquerda (`AB-123-CD`)',
        summary: 'Estilo europeu com bandeira vermelha/branca da Geórgia e letras GE sobre faixa azul (muitos carros com volante na direita importados do Japão!).',
        tags: ['faixa azul', 'ge'],
        svgId: 'plate-eu',
      },
      poles: {
        title: 'CANOS DE GÁS AMARELOS aéreos + postes de concreto',
        summary: 'Tubulação amarela externa passando acima dos muros/portões é a maior pista de infraestrutura da Geórgia.',
        tags: ['cano amarelo', 'concreto', 'vinhedos'],
        svgId: 'pole-wood',
      },
      googleCar: {
        title: 'CAMINHONETE / Gen 4 / Smallcam (2026)',
        summary: 'Cobertura moderna (2026) combinando caminhonetes/veículos Gen 4 e câmera compacta (smallcam) nas montanhas.',
        tags: ['caminhonete', 'gen 4', 'smallcam'],
        svgId: 'car-pickup',
      },
    },
  },
];
