import { Country } from '../types/geo';

export const SOUTH_AMERICA_COUNTRIES: Country[] = [
  // ==================== DUELO 11: UY x AR x CL ====================
  {
    code: 'UY',
    isoNumeric: '858',
    name: 'Uruguai',
    englishName: 'Uruguay',
    flag: '🇺🇾',
    continent: 'América do Sul',
    hemisphere: 'Sul',
    duelId: 'cone-sul',
    script: 'Latino',
    roadLineType: 'centro-amarelo',
    drivingSide: 'Direita',
    domain: '.uy',
    phoneCode: '+598',
    languages: ['Espanhol'],
    currency: 'Peso Uruguaio ($U)',
    speedUnit: 'km/h',
    streetWords: ['Calle', 'Avenida', 'Bulevar', 'Ruta', 'Rambla'],
    goldenTip:
      'CARRO PRETO (Gen 3) + LINHA CENTRAL TRIPLA nas rodovias + postes em TRIDENTE + céu nublado sobre campos verdes ondulados + placas sem o ponto central da Argentina.',
    metaPoints: [
      {
        title: 'Linha central TRIPLA nas rodovias (meta clássico!)',
        detail:
          'O Uruguai é famoso pelas linhas centrais triplas (combinações de amarelo e branco no meio da pista) — pista muito mais rápida do que só olhar a cor.',
        level: 'Básico',
      },
      {
        title: 'Postes em tridente ("trident poles") + céu cinzento',
        detail:
          'Postes de energia com suporte de 3 pontas no topo (parecendo um tridente) em campos verdes planos, frequentemente sob céu nublado na cobertura Gen 3.',
        level: 'Básico',
      },
      {
        title: 'Google Car preto sem o ponto central nas placas',
        detail:
          'Divide o Google Car preto com a Argentina, mas as placas uruguaias são brancas/Mercosul limpas (sem o ponto preto no meio da placa argentina).',
        level: 'Intermediário',
      },
    ],
    clues: {
      roadLines: {
        title: 'Linha central TRIPLA (amarelo + branco)',
        summary: 'Muitas rodovias uruguaias usam 3 faixas juntas no centro da pista (amarela/branca) e bordas brancas.',
        tags: ['linha tripla', 'centro amarelo', 'borda branca'],
        svgId: 'road-latam',
      },
      bollards: {
        title: 'Marcos de concreto brancos em série',
        summary: 'Marcos baixos de concreto totalmente brancos alinhados nas curvas e pontes das rotas uruguaias.',
        tags: ['branco', 'simples'],
        svgId: 'bollard-mx',
        imageUrl: '/images/bollards/bollard-uy.jpg',
        imageCaption: 'Balizadores uruguaios de concreto totalmente brancos alinhados à beira da rodovia.',
      },
      signs: {
        title: 'PARE + Velocidade redonda (não retangular)',
        summary: 'Placa de velocidade em círculo vermelho; placas de aviso em losango amarelo.',
        tags: ['pare', 'losango amarelo'],
        svgId: 'sign-pare-latam',
      },
      plates: {
        title: 'Mercosul ou brancas limpas (sem ponto preto)',
        summary: 'Placas brancas com barra azul Mercosul no topo ou antigas cinzas/brancas limpas.',
        tags: ['mercosul', 'branca'],
        svgId: 'plate-mercosul',
      },
      poles: {
        title: 'Postes em TRIDENTE (3 pontas no topo)',
        summary: 'Postes de madeira ou concreto com cruzeta de 3 pontas em forma de tridente e cercas de campo.',
        tags: ['tridente', 'madeira', 'concreto'],
        svgId: 'pole-wood',
        imageUrl: '/images/poles/pole-uy-trident.jpg',
        imageCaption: 'Poste uruguaio em tridente (3 isoladores verticais alinhados no topo).',
        imageCredit: 'Plonk It / Google Street View',
      },
      googleCar: {
        title: 'Carro preto (Gen 3) / Gen 4',
        summary: 'Em grande parte do interior aparece o Google Car preto sem rack em Gen 3.',
        tags: ['carro preto', 'gen 3', 'gen 4'],
        svgId: 'car-gen3',
        imageUrl: '/images/cars/car-ar-black.jpg',
        imageCaption: 'Borda escura do Google Car preto Gen 3 compartilhado por Argentina e Uruguai.',
        imageCredit: 'Plonk It / Google Street View',
      },
    },
  },
  {
    code: 'AR',
    isoNumeric: '032',
    name: 'Argentina',
    englishName: 'Argentina',
    flag: '🇦🇷',
    continent: 'América do Sul',
    hemisphere: 'Sul',
    duelId: 'cone-sul',
    script: 'Latino',
    roadLineType: 'centro-amarelo',
    drivingSide: 'Direita',
    domain: '.ar',
    phoneCode: '+54',
    languages: ['Espanhol'],
    currency: 'Peso Argentino ($)',
    speedUnit: 'km/h',
    streetWords: ['Calle', 'Avenida', 'Ruta', 'Pasaje', 'Diagonal'],
    goldenTip:
      'CARRO PRETO em Gen 3 + PLACA COM PONTO PRETO NO MEIO (modelo antigo) + chevrons VERMELHOS E BRANCOS + pampa plano ou Patagônia.',
    metaPoints: [
      {
        title: 'Placa veicular com ponto preto/escuro no centro',
        detail:
          'A placa argentina tradicional tem um ponto/separador escuro bem no meio que fica muito visível mesmo com o blur do Street View — separa na hora do Uruguai.',
        level: 'Básico',
      },
      {
        title: 'Google Car preto + chevrons vermelhos e brancos',
        detail:
          'Além do Google Car preto em Gen 3, as placas de curva (chevrons) na Argentina costumam ser vermelhas e brancas (diferente do amarelo/preto comum nos vizinhos).',
        level: 'Básico',
      },
      {
        title: 'Region Guessing: Pampa, Norte Árido e Patagônia',
        detail:
          'Pampa (Buenos Aires/Santa Fe/Córdoba) é super plano e agrícola; Norte (Salta/Jujuy) tem terra avermelhada e cactos; Patagônia (sul) tem arbustos baixos e vento constante.',
        level: 'Region Guessing',
      },
    ],
    clues: {
      roadLines: {
        title: 'Centro amarelo + bordas brancas (ou tudo branco em trechos)',
        summary: 'Maioria das rotas nacionais usa centro amarelo e bordas brancas.',
        tags: ['centro amarelo', 'borda branca'],
        svgId: 'road-latam',
      },
      bollards: {
        title: 'Marcos de Ruta Nacional (RN) branco e preto',
        summary: 'Marcos quilométricos com faixa preta superior indicando a Ruta Nacional (RN) e número do km em branco.',
        tags: ['branco', 'ruta'],
        svgId: 'bollard-mx',
        imageUrl: '/images/bollards/bollard-ar.jpg',
        imageCaption: 'Marco quilométrico argentino com faixa preta superior "RN" e quilometragem em fundo branco.',
      },
      signs: {
        title: 'PARE + Estrela amarela / losangos',
        summary: 'Placa octogonal PARE; velocidade redonda e aviso em losango amarelo.',
        tags: ['pare', 'losango amarelo'],
        svgId: 'sign-pare-latam',
      },
      plates: {
        title: 'PRETA c/ letras brancas (efeito "ponto no meio") ou Mercosul',
        summary: 'Placas antigas escuras dão impressão de dois blocos brancos separados por um ponto central.',
        tags: ['preta', 'ponto central', 'mercosul'],
        svgId: 'plate-ar',
      },
      poles: {
        title: 'Postes de concreto com braços alternados ou duplo H',
        summary: 'Postes cilíndricos de concreto com suportes triangulares alternados muito típicos na Argentina.',
        tags: ['madeira', 'concreto'],
        svgId: 'pole-wood',
        imageUrl: '/images/poles/pole-ar-concrete.jpg',
        imageCaption: 'Postes argentinos de concreto com braços alternados e estrutura dupla.',
        imageCredit: 'Plonk It / Google Street View',
      },
      googleCar: {
        title: 'Carro preto (Gen 3) / Gen 4',
        summary: 'Cobertura gigante em Gen 3 com carro preto (e atualização recente em Gen 4).',
        tags: ['carro preto', 'gen 3', 'gen 4'],
        svgId: 'car-gen3',
        imageUrl: '/images/cars/car-ar-black.jpg',
        imageCaption: 'Traseira preta sob o borrão característica da cobertura Gen 3 na Argentina.',
        imageCredit: 'Plonk It / Google Street View',
      },
    },
  },
  {
    code: 'CL',
    isoNumeric: '152',
    name: 'Chile',
    englishName: 'Chile',
    flag: '🇨🇱',
    continent: 'América do Sul',
    hemisphere: 'Sul',
    duelId: 'cone-sul',
    script: 'Latino',
    roadLineType: 'borda-branca',
    drivingSide: 'Direita',
    domain: '.cl',
    phoneCode: '+56',
    languages: ['Espanhol'],
    currency: 'Peso Chileno (CLP)',
    speedUnit: 'km/h',
    streetWords: ['Calle', 'Avenida', 'Pasaje', 'Camino', 'Ruta'],
    goldenTip:
      'CARRO BRANCO + LINHAS 100% CONSISTENTES (tudo branco ou tudo amarelo, nunca misturado!) + mastros de placa com FENDAS verticais + Andes ao leste.',
    metaPoints: [
      {
        title: 'Linhas 100% brancas (ou 100% amarelas, sem misturar)',
        detail:
          'Diferente de Brasil, Argentina e Uruguai (que misturam centro amarelo com borda branca), o Chile usa linhas todas BRANCAS (ou todas amarelas em zonas de neve/neblina).',
        level: 'Básico',
      },
      {
        title: 'Mastros das placas com fendas verticais + Andes a leste',
        detail:
          'Olhando atrás das placas chilenas, os postes metálicos costumam ter ranhuras/fendas verticais recortadas. A Cordilheira dos Andes fica sempre a leste.',
        level: 'Básico',
      },
      {
        title: 'Region Guessing: Atacama vs Centro vs Sul/Patagônia',
        detail:
          'Norte (Atacama) é deserto extremo sem vegetação; Centro (Santiago) é mediterrâneo/vinhedos; Sul (Los Lagos) é muito verde e chuvoso com casas de madeira.',
        level: 'Region Guessing',
      },
    ],
    clues: {
      roadLines: {
        title: 'TUDO BRANCO (centro branco + bordas brancas)',
        summary: 'Diferencial mais rápido na América do Sul: faixa central branca tracejada ou dupla (amarelo só em neve/neblina).',
        tags: ['tudo branco', 'centro branco'],
        svgId: 'road-au',
      },
      bollards: {
        title: 'Branco com faixa preta inclinada e refletor branco/amarelo',
        summary: 'Balizadores brancos de topo chanfrado com faixa preta diagonal e refletor branco (frente) ou amarelo (verso).',
        tags: ['branco', 'preto', 'amarelo'],
        svgId: 'bollard-au',
        imageUrl: '/images/bollards/bollard-cl.jpg',
        imageCaption: 'Bollard chileno branco com faixa preta inclinada e refletor branco (frente) ou amarelo (verso).',
      },
      signs: {
        title: 'PARE + Velocidade redonda + placas "Ruta CH"',
        summary: 'Sinalização limpa com escudo branco/preto e placas de aviso em losango amarelo.',
        tags: ['pare', 'losango amarelo'],
        svgId: 'sign-pare-latam',
      },
      plates: {
        title: 'Brancas limpas (letras pretas)',
        summary: 'Placas totalmente brancas (4 letras + 2 números), sem faixa azul Mercosul.',
        tags: ['branca'],
        svgId: 'plate-white-generic',
      },
      poles: {
        title: 'Postes de concreto com laços ("raquetes") nos cabos',
        summary: 'Postes retangulares/cilíndricos de concreto frequentemente acompanhados de sobras de cabo em formato de raquete.',
        tags: ['concreto', 'andes'],
        svgId: 'pole-wood',
        imageUrl: '/images/poles/pole-cl-loop.jpg',
        imageCaption: 'Poste chileno de concreto com os característicos laços em formato de raquete nos fios.',
        imageCredit: 'Plonk It / Google Street View',
      },
      googleCar: {
        title: 'Carro branco (Gen 3 / Gen 4)',
        summary: 'Google Car branco (diferente do carro preto de Argentina e Uruguai).',
        tags: ['carro branco', 'gen 3', 'gen 4'],
        svgId: 'car-gen4',
      },
    },
  },

  // ==================== DUELO 12: PE x EC x BO ====================
  {
    code: 'PE',
    isoNumeric: '604',
    name: 'Peru',
    englishName: 'Peru',
    flag: '🇵🇪',
    continent: 'América do Sul',
    hemisphere: 'Sul',
    duelId: 'andinos',
    script: 'Latino',
    roadLineType: 'centro-amarelo',
    drivingSide: 'Direita',
    domain: '.pe',
    phoneCode: '+51',
    languages: ['Espanhol', 'Quechua', 'Aymara'],
    currency: 'Sol (S/)',
    speedUnit: 'km/h',
    streetWords: ['Jirón', 'Jr.', 'Avenida', 'Calle', 'Pasaje'],
    goldenTip:
      'MASTROS DE PLACA E GUARD-RAILS LISTRADOS em preto e branco + ruas "Jirón (Jr.)" + tuk-tuks + paisagem andina/deserto costeiro.',
    metaPoints: [
      {
        title: 'Mastros de placas E guard-rails listrados preto e branco',
        detail:
          'A assinatura nº 1 do Peru: os postes das placas de trânsito e muitos guard-rails nas curvas são pintados em listras pretas e brancas.',
        level: 'Básico',
      },
      {
        title: 'Endereços com "Jirón" (Jr.) e tuk-tuks',
        detail:
          'Ruas chamadas "Jirón" (abreviado Jr.) são exclusivas do Peru na América Latina. Mototáxis de 3 rodas são muito comuns nas cidades.',
        level: 'Básico',
      },
      {
        title: 'Region Guessing: Costa Desértica vs Andes vs Selva',
        detail:
          'Costa (Lima/Trujillo/Arequipa oeste) é deserto cinzento/arenoso sem grama; Andes têm vales altos e telhados de barro; Selva (Iquitos/Pucallpa) é Amazônia úmida.',
        level: 'Region Guessing',
      },
    ],
    clues: {
      roadLines: {
        title: 'Centro amarelo + bordas brancas',
        summary: 'Linha central amarela simples ou dupla e bordas brancas.',
        tags: ['centro amarelo', 'borda branca'],
        svgId: 'road-latam',
      },
      bollards: {
        title: 'Marco de concreto triangular com refletor laranja',
        summary: 'Balizadores de concreto cinza/branco de seção triangular com dois refletores laranjas verticais.',
        tags: ['laranja', 'concreto'],
        svgId: 'bollard-za',
        imageUrl: '/images/bollards/bollard-pe.jpg',
        imageCaption: 'Bollard peruano de concreto de seção triangular com refletores laranjas verticais.',
      },
      signs: {
        title: 'PARE + Mastro da placa LISTRADO preto/branco',
        summary: 'Quase toda placa de trânsito tem o poste pintado em listras pretas e brancas.',
        tags: ['mastro listrado', 'pare', 'jirón'],
        svgId: 'sign-pe',
      },
      plates: {
        title: 'Brancas (ou amarelas em táxis/comerciais)',
        summary: 'Carros particulares usam placa branca; táxis e transporte público frequentemente usam placa amarela.',
        tags: ['branca', 'táxi amarelo'],
        svgId: 'plate-white-generic',
      },
      poles: {
        title: 'Mastro listrado preto/branco + tijolo aparente',
        summary: 'Quase toda placa rodoviária peruana usa poste pintado em listras pretas e brancas.',
        tags: ['listrado', 'tijolo'],
        svgId: 'pole-pe',
        imageUrl: '/images/poles/pole-pe-striped.jpg',
        imageCaption: 'Mastro de placa pintado em listras pretas e brancas, marca registrada das rodovias do Peru.',
        imageCredit: 'Plonk It / Google Street View',
      },
      googleCar: {
        title: 'Gen 3 (carro preto ou branco) / Gen 4',
        summary: 'Cobertura extensa em Gen 3 e Gen 4 (em algumas áreas rurais aparece carro preto sem rack).',
        tags: ['gen 3', 'gen 4'],
        svgId: 'car-gen3',
      },
    },
  },
  {
    code: 'EC',
    isoNumeric: '218',
    name: 'Equador',
    englishName: 'Ecuador',
    flag: '🇪🇨',
    continent: 'América do Sul',
    hemisphere: 'Sul',
    duelId: 'andinos',
    script: 'Latino',
    roadLineType: 'centro-amarelo',
    drivingSide: 'Direita',
    domain: '.ec',
    phoneCode: '+593',
    languages: ['Espanhol', 'Kichwa'],
    currency: 'Dólar Americano (US$)',
    speedUnit: 'km/h',
    streetWords: ['Calle', 'Avenida', 'Pasaje', 'Vía', 'Panamericana'],
    goldenTip:
      'CAMINHONETE (pickup) em Gen 4 ou carro branco c/ ANTENA CURTA (Gen 3) + GUARD-RAILS DUPLOS + placas laranjas em táxis/ônibus + moeda em Dólar ($).',
    metaPoints: [
      {
        title: 'Caminhonete (Pickup Truck) em Gen 4 + carro branco c/ stubby em Gen 3',
        detail:
          'A cobertura mais nova (Gen 4) no Equador é feita com caminhonete (pickup) visível ao olhar para baixo. Na Gen 3, usa carro branco com antena curta (stubby) — diferente da Colômbia que usa carro preto.',
        level: 'Básico',
      },
      {
        title: 'Guard-rails duplos + spam de chevrons preto/amarelo',
        detail:
          'Rodovias equatorianas usam muito guard-rail duplo (raro no resto da América do Sul) e sequências densas de placas chevron pretas e amarelas nas curvas.',
        level: 'Básico',
      },
      {
        title: 'Preços em Dólar ($) + placas laranjas em comerciais',
        detail:
          'O Equador usa o Dólar Americano como moeda oficial; carros particulares têm placa branca e táxis/ônibus têm placa LARANJA sólida (ou topo laranja).',
        level: 'Intermediário',
      },
      {
        title: 'Andes verdes e vulcões vs Costa tropical',
        detail:
          'Serra (Quito/Cuenca) tem montanhas muito verdes e nuvens baixas; costa (Guayaquil) é plana, quente e úmida com plantações de banana.',
        level: 'Region Guessing',
      },
    ],
    clues: {
      roadLines: {
        title: 'Centro amarelo + bordas brancas + guard-rails duplos',
        summary: 'Faixas centrais amarelas e bordas brancas, frequentemente acompanhadas de guard-rails duplos e muitos chevrons.',
        tags: ['centro amarelo', 'guard-rail duplo', 'chevrons'],
        svgId: 'road-latam',
      },
      bollards: {
        title: 'Branco com 2 refletores VERMELHOS em faixa preta (ou listrado)',
        summary: 'Bollard chanfrado branco com dois refletores vermelhos em faixa preta inclinada (parecido com o da Tchéquia, mas vermelho) ou poste listrado vermelho/branco.',
        tags: ['guard-rail duplo', 'vermelho', 'bollard'],
        svgId: 'bollard-mx',
        imageUrl: '/images/bollards/bollard-ec.jpg',
        imageCaption: 'Bollards equatorianos: poste listrado vermelho/branco e modelo branco com dois refletores vermelhos.',
      },
      signs: {
        title: 'PARE + Placas de velocidade retangulares brancas',
        summary: 'Escudos de rodovia "E-xx" e placas de aviso em losango amarelo.',
        tags: ['pare', 'dólar'],
        svgId: 'sign-pare-latam',
      },
      plates: {
        title: 'Brancas (particulares) e LARANJAS (táxis/ônibus)',
        summary: 'Diferente da Colômbia (onde particulares são amarelas), aqui particulares são brancas e comerciais são laranjas.',
        tags: ['branca', 'laranja'],
        svgId: 'plate-ec',
      },
      poles: {
        title: 'Postes cilíndricos e postes escada de concreto',
        summary: 'Postes cinza cilíndricos ou em escada rasa (sem as listras pretas/brancas do Peru).',
        tags: ['concreto'],
        svgId: 'pole-wood',
        imageUrl: '/images/poles/pole-ec-concrete.jpg',
        imageCaption: 'Poste cilíndrico liso e poste em escada típicos da rede elétrica do Equador.',
        imageCredit: 'Plonk It / Google Street View',
      },
      googleCar: {
        title: 'CAMINHONETE (Gen 4) ou carro branco c/ antena curta (Gen 3)',
        summary: 'Cobertura Gen 4 feita por caminhonete branca com caçamba visível + Gen 3 com antena curta.',
        tags: ['caminhonete', 'pickup', 'antena curta', 'gen 4'],
        svgId: 'car-pickup',
        imageUrl: '/images/cars/car-ec-pickup.jpg',
        imageCaption: 'Caminhonete branca com trilhos pretos na caçamba na cobertura Gen 4 do Equador.',
        imageCredit: 'Plonk It / Google Street View',
      },
    },
  },
  {
    code: 'BO',
    isoNumeric: '068',
    name: 'Bolívia',
    englishName: 'Bolivia',
    flag: '🇧🇴',
    continent: 'América do Sul',
    hemisphere: 'Sul',
    duelId: 'andinos',
    script: 'Latino',
    roadLineType: 'centro-amarelo',
    drivingSide: 'Direita',
    domain: '.bo',
    phoneCode: '+591',
    languages: ['Espanhol', 'Quechua', 'Aymara'],
    currency: 'Boliviano (Bs)',
    speedUnit: 'km/h',
    streetWords: ['Calle', 'Avenida', 'Pasaje', 'Carretera'],
    goldenTip:
      'EXCLUSIVAMENTE Gen 3 com carro BRANCO + POSTES TORTOS/CURVADOS de madeira/concreto + tijolo vermelho sem reboco no Altiplano + placas brancas c/ texto azul.',
    metaPoints: [
      {
        title: 'Postes tortos/ondulados ("wobbly poles")',
        detail:
          'Postes de madeira ou concreto visivelmente tortos, curvados ou desalinhados são um dos metas mais famosos da Bolívia.',
        level: 'Básico',
      },
      {
        title: 'Altiplano Boliviano + tijolo vermelho sem reboco',
        detail:
          'Cidades como El Alto, La Paz e Oruro têm quilômetros de casas de tijolo aparente laranja/avermelhado em planaltos altos e secos.',
        level: 'Básico',
      },
      {
        title: 'Placas brancas com texto azul + sem mastro listrado do Peru',
        detail:
          'Diferente do Peru, a Bolívia não pinta os mastros das placas de preto e branco e usa placas curtas brancas com fonte azul escura.',
        level: 'Intermediário',
      },
    ],
    clues: {
      roadLines: {
        title: 'Centro amarelo + bordas brancas (ou estradas de terra)',
        summary: 'Rodovias principais com centro amarelo; muitas vias secundárias de terra/paralelepípedo.',
        tags: ['centro amarelo', 'terra'],
        svgId: 'road-latam',
      },
      bollards: {
        title: 'Marcos de concreto baixos ou pedras pintadas',
        summary: 'Marcos simples nas margens das estradas andinas.',
        tags: ['simples'],
        svgId: 'bollard-mx',
      },
      signs: {
        title: 'PARE + Pinturas políticas em muros de adobe/tijolo',
        summary: 'Muros de barro e tijolo frequentemente pintados com siglas políticas ou propagandas locais.',
        tags: ['pare', 'muros pintados'],
        svgId: 'sign-pare-latam',
      },
      plates: {
        title: 'Brancas com caracteres azuis',
        summary: 'Placas pequenas brancas com fonte azul escura.',
        tags: ['branca', 'azul'],
        svgId: 'plate-white-generic',
      },
      poles: {
        title: 'Postes simples de madeira/concreto (sem listras)',
        summary: 'Ao contrário do Peru, não há pintura listrada preta/branca nos mastros das placas.',
        tags: ['concreto', 'tijolo'],
        svgId: 'pole-wood',
      },
      googleCar: {
        title: 'Gen 3 (carro branco sem rack)',
        summary: 'Cobertura em Gen 3 em La Paz, Santa Cruz, Cochabamba, Uyuni e estradas principais.',
        tags: ['carro branco', 'gen 3'],
        svgId: 'car-gen3',
      },
    },
  },
];
