import { Country } from '../types/geo';

export const EXTRA_COUNTRIES: Country[] = [
  // ==================== DUELO 6: JP x KR x TW ====================
  {
    code: 'JP',
    isoNumeric: '392',
    name: 'Japão',
    englishName: 'Japan',
    flag: '🇯🇵',
    continent: 'Ásia',
    hemisphere: 'Norte',
    duelId: 'asia-oriental',
    script: 'Japonês',
    roadLineType: 'borda-branca',
    drivingSide: 'Esquerda',
    domain: '.jp',
    phoneCode: '+81',
    languages: ['Japonês'],
    currency: 'Iene (¥)',
    speedUnit: 'km/h',
    streetWords: ['通り', '丁目', '市', '町', '県'],
    uniqueChars: ['の', 'あ', 'を', 'と', '止まれ'],
    goldenTip:
      'Mão ESQUERDA + câmera baixa (lowcam) + escrita Hiragana/Katakana misturada com Kanji + placa triangular invertida "止まれ".',
    metaPoints: [
      {
        title: 'Mão esquerda e câmera baixa (lowcam)',
        detail:
          'Entre Japão, Coreia do Sul e Taiwan, apenas o Japão dirige na mão esquerda. Além disso, o Google Car japonês usa câmera mais baixa que o normal.',
        level: 'Básico',
      },
      {
        title: 'Hiragana e Katakana entregam na hora',
        detail:
          'Traços simples e curvos como の, あ, か, を junto a ideogramas densos (Kanji) diferenciam o japonês do chinês de Taiwan e do Hangul coreano.',
        level: 'Básico',
      },
      {
        title: 'Placas de parada "止まれ" + placas verticais nos postes',
        detail:
          'Triângulo vermelho invertido escrito 止まれ (Tomare) e placas refletivas verticais amarelas/pretas nos postes de energia.',
        level: 'Intermediário',
      },
      {
        title: 'Region Guessing: Hokkaido vs Sul',
        detail:
          'Em Hokkaido (norte), setas vermelhas/brancas apontando para baixo marcam a borda da estrada para a neve e casas têm telhados metálicos inclinados.',
        level: 'Region Guessing',
      },
    ],
    clues: {
      roadLines: {
        title: 'Bordas brancas + centro amarelo ou branco',
        summary: 'Mão esquerda; linhas brancas nas bordas e centro branco tracejado ou amarelo contínuo.',
        tags: ['mão esquerda', 'borda branca', 'centro amarelo'],
        svgId: 'road-nz',
      },
      bollards: {
        title: 'Setas de neve (Hokkaido) / balizadores laranjas',
        summary: 'Balizadores flexíveis laranjas no centro ou setas suspensas no norte para neve.',
        tags: ['laranja', 'neve', 'hokkaido'],
        svgId: 'bollard-fi',
      },
      signs: {
        title: 'Triângulo invertido 止まれ + placas azuis',
        summary: 'Placa de parada é um triângulo vermelho invertido (止まれ); direções em azul bilíngue.',
        tags: ['止まれ', 'triângulo', 'azul'],
        svgId: 'sign-jp',
      },
      plates: {
        title: 'Brancas ou AMARELAS (kei cars)',
        summary: 'Carros comuns usam placa branca curta; carros compactos (kei) usam placa AMARELA brilhante.',
        tags: ['branca', 'amarela', 'kei car'],
        svgId: 'plate-jp',
      },
      poles: {
        title: 'Placas verticais amarelas/pretas + degraus laterais',
        summary: 'Postes de concreto cilíndricos com placas refletivas verticais, pinos de subida e protetor amarelo.',
        tags: ['concreto', 'vertical', 'fios'],
        svgId: 'pole-wood',
        imageUrl: '/images/poles/pole-jp-vertical.jpg',
        imageCaption: 'Poste japonês com refletor listrado vertical, pinos laterais, chapas brancas e estai amarelo.',
        imageCredit: 'Plonk It / Google Street View',
      },
      googleCar: {
        title: 'Lowcam (câmera baixa)',
        summary: 'Câmera visivelmente mais baixa com para-choque branco largo sob o borrão.',
        tags: ['lowcam', 'gen 3', 'gen 4'],
        svgId: 'car-jp-low',
        imageUrl: '/images/cars/car-jp-lowcam.jpg',
        imageCaption: 'Câmera baixa (Lowcam) do Japão exibindo a faixa branca larga do carro e detalhe da antena.',
        imageCredit: 'Plonk It / Google Street View',
      },
    },
  },
  {
    code: 'KR',
    isoNumeric: '410',
    name: 'Coreia do Sul',
    englishName: 'South Korea',
    flag: '🇰🇷',
    continent: 'Ásia',
    hemisphere: 'Norte',
    duelId: 'asia-oriental',
    script: 'Hangul',
    roadLineType: 'centro-amarelo',
    drivingSide: 'Direita',
    domain: '.kr',
    phoneCode: '+82',
    languages: ['Coreano'],
    currency: 'Won (₩)',
    speedUnit: 'km/h',
    streetWords: ['로', '길', '대로', '시', '구'],
    uniqueChars: ['ㅇ', 'ㅎ', '가', '서울', '정지'],
    goldenTip:
      'Alfabeto Hangul (cheio de CÍRCULOS ㅇ e blocos geométricos) + mão direita + placas de rua azuis bilíngues.',
    metaPoints: [
      {
        title: 'Círculos (ㅇ) no texto cravam Coreia',
        detail:
          'Nenhuma outra escrita do Leste Asiático tem tantos círculos e ovais simétricos quanto o Hangul coreano.',
        level: 'Básico',
      },
      {
        title: 'Mão direita e placas azuis de endereço',
        detail:
          'Diferente do Japão, dirige na direita. Placas de rua são retangulares azuis com seta e nome em Hangul + romanização.',
        level: 'Básico',
      },
      {
        title: 'Faixas horizontais amarelas e pretas nos postes',
        detail:
          'Postes costumam ter envoltórios horizontais listrados (não diagonais como Taiwan) na parte inferior.',
        level: 'Intermediário',
      },
    ],
    clues: {
      roadLines: {
        title: 'Centro amarelo + bordas brancas',
        summary: 'Mão direita; linha central amarela simples ou dupla e bordas brancas.',
        tags: ['centro amarelo', 'borda branca', 'mão direita'],
        svgId: 'road-latam',
      },
      bollards: {
        title: 'Branco com refletor CIRCULAR branco/amarelo em faixa preta',
        summary: 'Balizador branco com faixa preta inclinada e refletor circular (branco na frente, amarelo atrás) — além de bastões laranjas urbanos.',
        tags: ['laranja', 'circular'],
        svgId: 'bollard-fi',
        imageUrl: '/images/bollards/bollard-kr.jpg',
        imageCaption: 'Bollard sul-coreano branco com faixa preta inclinada e refletor redondo (branco na frente, amarelo atrás).',
      },
      signs: {
        title: 'Placas azuis bilíngues (Hangul)',
        summary: 'Sinalização direcional azul ou verde sempre em Hangul e inglês; aviso em triângulo amarelo.',
        tags: ['hangul', 'azul', 'aviso amarelo'],
        svgId: 'sign-kr',
      },
      plates: {
        title: 'Brancas longas ou curtas (táxis laranjas/azuis)',
        summary: 'Placas geralmente brancas (ou verdes antigas); cobertura antiga tem carros sem antena.',
        tags: ['branca', 'verde'],
        svgId: 'plate-white-generic',
      },
      poles: {
        title: 'Faixas diagonais preto/amarelo ACIMA do chão',
        summary: 'Adesivo/pintura diagonal amarela e preta que para acima da base (diferente de Taiwan, que vai até o chão!).',
        tags: ['faixas diagonais', 'concreto'],
        svgId: 'pole-wood',
        imageUrl: '/images/poles/pole-kr-diagonal.jpg',
        imageCaption: 'Poste sul-coreano: note como a faixa amarela e preta termina bem acima da base de concreto.',
        imageCredit: 'Plonk It / Google Street View',
      },
      googleCar: {
        title: 'Gen 3 / cobertura específica limitada',
        summary: 'Cobertura concentrada em grandes cidades e rodovias principais (Seul, Busan, Jeju).',
        tags: ['gen 3', 'urbano'],
        svgId: 'car-gen3',
      },
    },
  },
  {
    code: 'TW',
    isoNumeric: '158',
    name: 'Taiwan',
    englishName: 'Taiwan',
    flag: '🇹🇼',
    continent: 'Ásia',
    hemisphere: 'Norte',
    duelId: 'asia-oriental',
    script: 'Chinês',
    roadLineType: 'centro-amarelo',
    drivingSide: 'Direita',
    domain: '.tw',
    phoneCode: '+886',
    languages: ['Mandarim (Chinês Tradicional)'],
    currency: 'Novo Dólar Taiwanês (NT$)',
    speedUnit: 'km/h',
    streetWords: ['路', '街', '段', '巷', '市'],
    uniqueChars: ['路', '街', '台灣', '慢'],
    goldenTip:
      'Chinês Tradicional (SEM hiragana e SEM círculos) + POSTES COM FAIXAS DIAGONAIS PRETAS E AMARELAS até o chão + mão direita.',
    metaPoints: [
      {
        title: 'Postes listrados até o chão (Taiwanese Pole)',
        detail:
          'Os postes de concreto em Taiwan são pintados com faixas diagonais pretas e amarelas que descem até a base — uma das pistas mais famosas do GeoGuessr.',
        level: 'Básico',
      },
      {
        title: 'Chinês Tradicional puro',
        detail:
          'Todas as letras são ideogramas complexos (sem caracteres simples curvos do Japão e sem círculos do coreano).',
        level: 'Básico',
      },
      {
        title: 'Mão direita + scooters em massa',
        detail:
          'Diferente do Japão (mão esquerda), Taiwan dirige na mão direita e tem muitas faixas exclusivas para motos.',
        level: 'Intermediário',
      },
    ],
    clues: {
      roadLines: {
        title: 'Centro amarelo + bordas brancas (ou vermelhas/amarelas urbanas)',
        summary: 'Mão direita; faixas centrais amarelas e meio-fio pintado de vermelho/amarelo nas cidades.',
        tags: ['centro amarelo', 'mão direita'],
        svgId: 'road-latam',
      },
      bollards: {
        title: 'Placa preta com 3 círculos amarelos ou refletor circular no topo',
        summary: 'Sinalizadores verticais listrados preto/amarelo com placa de 3 pontos amarelos e refletores redondos sobre guard-rails.',
        tags: ['laranja', 'amarelo'],
        svgId: 'bollard-fi',
        imageUrl: '/images/bollards/bollard-tw.jpg',
        imageCaption: 'Balizador taiwanês com listras amarelas/pretas e refletor circular no topo do guard-rail.',
      },
      signs: {
        title: 'Placas verdes/azuis em Chinês Tradicional',
        summary: 'Ideogramas tradicionais sem Kana; escudos de rodovia em formato de flor de ameixeira (nacionais).',
        tags: ['chinês', 'verde', 'azul'],
        svgId: 'sign-stop-generic',
      },
      plates: {
        title: 'Brancas curtas (caracteres pretos)',
        summary: 'Placas brancas com 2 ou 3 letras + 4 números separados por hífen.',
        tags: ['branca'],
        svgId: 'plate-white-generic',
      },
      poles: {
        title: 'Postes listrados DIAGONAIS preto/amarelo ATÉ O CHÃO',
        summary: 'Faixas diagonais contínuas pretas e amarelas pintadas até encostar na base do poste.',
        tags: ['listrado', 'diagonal', 'preto e amarelo'],
        svgId: 'pole-tw',
        imageUrl: '/images/poles/pole-tw-stripes.jpg',
        imageCaption: 'Assinatura nº 1 de Taiwan: pintura listrada amarela e preta descendo até encostar no chão.',
        imageCredit: 'Plonk It / Google Street View',
      },
      googleCar: {
        title: 'Gen 3 / Gen 4 limpo',
        summary: 'Cobertura extensa em Gen 4 nas cidades e estradas montanhosas do interior.',
        tags: ['gen 4'],
        svgId: 'car-gen4',
      },
    },
  },

  // ==================== DUELO 7: TH x ID x MY x KH ====================
  {
    code: 'TH',
    isoNumeric: '764',
    name: 'Tailândia',
    englishName: 'Thailand',
    flag: '🇹🇭',
    continent: 'Ásia',
    hemisphere: 'Norte',
    duelId: 'sudeste-asiatico',
    script: 'Tailandês',
    roadLineType: 'centro-amarelo',
    drivingSide: 'Esquerda',
    domain: '.th',
    phoneCode: '+66',
    languages: ['Tailandês'],
    currency: 'Baht (฿)',
    speedUnit: 'km/h',
    streetWords: ['ถนน', 'ซอย', 'หมู่', 'ตำบล', 'อำเภอ'],
    uniqueChars: ['ก', 'ข', 'ค', 'ง', 'จ', 'ร', 'อ'],
    goldenTip:
      'Escrita tailandesa (cheia de bolinhas nas pontas!) + mão ESQUERDA + postes QUADRADOS de concreto com furos no meio.',
    metaPoints: [
      {
        title: 'Escrita tailandesa sem espaços',
        detail:
          'Caracteres verticais finos com pequenas bolinhas nas extremidades e sem espaço entre as palavras.',
        level: 'Básico',
      },
      {
        title: 'Postes quadrados de concreto com furos',
        detail:
          'Os postes elétricos tailandeses têm seção quadrada com uma fileira de aberturas retangulares no centro.',
        level: 'Básico',
      },
      {
        title: 'Bandeiras amarelas / retratos reais + mão esquerda',
        detail:
          'Bandeiras reais amarelas nas calçadas e direção na mão esquerda separam de imediato do Camboja (mão direita).',
        level: 'Intermediário',
      },
    ],
    clues: {
      roadLines: {
        title: 'Centro amarelo + bordas brancas',
        summary: 'Mão esquerda; linha central amarela dupla ou tracejada e bordas brancas.',
        tags: ['centro amarelo', 'mão esquerda'],
        svgId: 'road-latam',
      },
      bollards: {
        title: 'Marcos de concreto brancos ou postes listrados P&B',
        summary: 'Marcos quilométricos brancos baixos e balizadores listrados preto/branco em estradas secundárias.',
        tags: ['branco', 'preto', 'marco'],
        svgId: 'bollard-za',
        imageUrl: '/images/bollards/bollard-th.jpg',
        imageCaption: 'Balizador tailandês escuro com três faixas refletivas brancas em rodovias do interior.',
      },
      signs: {
        title: 'Placas brancas/azuis em Tailandês + número de rota',
        summary: 'Placas direcionais verdes ou azuis com escrita tailandesa; escudos brancos numerados.',
        tags: ['tailandês', 'verde', 'azul'],
        svgId: 'sign-stop-generic',
      },
      plates: {
        title: 'Brancas limpas (táxis/caminhonetes verdes)',
        summary: 'Carros particulares usam placa branca (bem diferente das placas pretas da Indonésia e Malásia).',
        tags: ['branca'],
        svgId: 'plate-white-generic',
      },
      poles: {
        title: 'Postes QUADRADOS de concreto com furos',
        summary: 'Poste de concreto quadrado com fileira de furos/entalhes ao longo do tronco.',
        tags: ['quadrado', 'furado', 'concreto'],
        svgId: 'pole-th',
        imageUrl: '/images/poles/pole-th-square.jpg',
        imageCaption: 'Poste tailandês quadrado de concreto com fileira de pequenos furos retangulares.',
        imageCredit: 'Plonk It / Google Street View',
      },
      googleCar: {
        title: 'Gen 3 / Gen 4',
        summary: 'Cobertura excelente em Gen 3 e Gen 4 em quase todo o país.',
        tags: ['gen 4'],
        svgId: 'car-gen4',
      },
    },
  },
  {
    code: 'ID',
    isoNumeric: '360',
    name: 'Indonésia',
    englishName: 'Indonesia',
    flag: '🇮🇩',
    continent: 'Ásia',
    hemisphere: 'Sul',
    duelId: 'sudeste-asiatico',
    script: 'Latino',
    roadLineType: 'borda-branca',
    drivingSide: 'Esquerda',
    domain: '.id',
    phoneCode: '+62',
    languages: ['Indonésio (Bahasa Indonesia)'],
    currency: 'Rúpia Indonésia (Rp)',
    speedUnit: 'km/h',
    streetWords: ['Jalan', 'Jl.', 'Gang', 'Kabupaten', 'Kecamatan'],
    goldenTip:
      'Mão ESQUERDA + escrita LATINA (Jalan/Jl.) + PLACAS DE CARRO PRETAS com 3 blocos brancos + telhados de telha de barro laranja.',
    metaPoints: [
      {
        title: 'Placas de carro pretas com 3 blocos',
        detail:
          'Os carros particulares na Indonésia usam placa PRETA com 3 grupos brancos (ex.: B 1234 ABC) e uma linha fina embaixo para a validade.',
        level: 'Básico',
      },
      {
        title: 'Alfabeto latino + "Jalan" + muitos anúncios de cigarro/celular',
        detail:
          'Diferente da Tailândia e Camboja, Indonésia e Malásia usam alfabeto latino. Telhados de telha cerâmica laranja e lojas com "Toko / Warung" apontam para Indonésia.',
        level: 'Básico',
      },
      {
        title: 'Region Guessing: Java vs Sumatra vs Sulawesi/Kalimantan',
        detail:
          'Java é super densa e com telhados de barro por toda parte; Sumatra e Kalimantan têm mais plantações de palma e estradas retas.',
        level: 'Region Guessing',
      },
    ],
    clues: {
      roadLines: {
        title: 'Brancas ou sem pintura em vias locais',
        summary: 'Mão esquerda; rodovias maiores usam linhas brancas ou amarelas no centro.',
        tags: ['mão esquerda', 'borda branca'],
        svgId: 'road-au',
      },
      bollards: {
        title: 'Marcos de concreto amarelos/brancos (waystones) ou blocos P&B',
        summary: 'Marcos quilométricos altos pintados de amarelo e branco com siglas de cidades e distâncias nas faces.',
        tags: ['preto e branco', 'amarelo'],
        svgId: 'bollard-za',
        imageUrl: '/images/bollards/bollard-id.jpg',
        imageCaption: 'Marcos quilométricos indonésios amarelos e brancos indicando siglas de cidades e distâncias.',
      },
      signs: {
        title: 'Placas verdes/amarelas em Bahasa Indonesia',
        summary: 'Avisos amarelos em losango e placas de direção verdes; nomes de lojas com Toko, Warung, Jalan.',
        tags: ['latino', 'losango amarelo'],
        svgId: 'sign-stop-generic',
      },
      plates: {
        title: 'PRETAS com 3 blocos brancos',
        summary: 'Fundo preto com 3 conjuntos brancos separados (1-2 letras + 4 dígitos + 2-3 letras).',
        tags: ['preta', '3 blocos'],
        svgId: 'plate-id',
      },
      poles: {
        title: 'Postes metálicos finos (muitas vezes com topo colorido)',
        summary: 'Postes cilíndricos de metal finos, sem a etiqueta preta típica da Malásia.',
        tags: ['metálico', 'fino'],
        svgId: 'pole-wood',
      },
      googleCar: {
        title: 'Gen 3 / Gen 4',
        summary: 'Cobertura gigante em Java, Sumatra, Bali, Sulawesi e Kalimantan.',
        tags: ['gen 3', 'gen 4'],
        svgId: 'car-gen4',
      },
    },
  },
  {
    code: 'MY',
    isoNumeric: '458',
    name: 'Malásia',
    englishName: 'Malaysia',
    flag: '🇲🇾',
    continent: 'Ásia',
    hemisphere: 'Norte',
    duelId: 'sudeste-asiatico',
    script: 'Latino',
    roadLineType: 'borda-branca',
    drivingSide: 'Esquerda',
    domain: '.my',
    phoneCode: '+60',
    languages: ['Malaio', 'Inglês', 'Chinês', 'Tâmil'],
    currency: 'Ringgit (RM)',
    speedUnit: 'km/h',
    streetWords: ['Jalan', 'Lebuh', 'Lorong', 'Lebuhraya', 'Taman'],
    goldenTip:
      'Mão ESQUERDA + placas de carro PRETAS com 2 blocos + ETIQUETA PRETA com números brancos nos postes + faixas centrais BRANCAS duplas.',
    metaPoints: [
      {
        title: 'Etiqueta preta com código branco nos postes',
        detail:
          'Os postes da Malásia peninsular têm uma plaquinha preta retangular com códigos/números brancos colada na altura dos olhos.',
        level: 'Básico',
      },
      {
        title: 'Linha central dupla BRANCA (sem amarelo)',
        detail:
          'Ao contrário da Tailândia e Indonésia que costumam usar amarelo no centro, a Malásia usa linhas duplas BRANCAS no meio da pista.',
        level: 'Básico',
      },
      {
        title: 'Placas hexagonais amarelas + multilinguismo',
        detail:
          'Escudos de rodovia federais são hexágonos amarelos; placas urbanas frequentemente misturam malaio (Jalan), inglês e chinês.',
        level: 'Intermediário',
      },
    ],
    clues: {
      roadLines: {
        title: 'Centro BRANCO duplo + bordas brancas',
        summary: 'Mão esquerda; linhas duplas brancas no centro e bordas brancas contínuas.',
        tags: ['centro branco duplo', 'mão esquerda'],
        svgId: 'road-my',
      },
      bollards: {
        title: 'Postes brancos com refletor / marcos amarelos',
        summary: 'Marcos de concreto pequenos amarelos/brancos ou refletores em guard-rails.',
        tags: ['amarelo', 'branco'],
        svgId: 'bollard-au',
      },
      signs: {
        title: 'Hexágonos amarelos + losangos amarelos',
        summary: 'Placas de rodovia em hexágono amarelo; placas verdes/azuis em malaio e inglês.',
        tags: ['hexágono amarelo', 'jalan'],
        svgId: 'sign-stop-generic',
      },
      plates: {
        title: 'PRETAS com 2 blocos brancos',
        summary: 'Fundo preto com 2 grupos de texto branco (ex.: WXY 1234), sem o terceiro bloco da Indonésia.',
        tags: ['preta', '2 blocos'],
        svgId: 'plate-my',
      },
      poles: {
        title: 'Postes com ETIQUETA PRETA de código branco',
        summary: 'Adesivo/plaqueta preta com letras e números brancos (TNB) presa ao poste de concreto.',
        tags: ['etiqueta preta', 'concreto'],
        svgId: 'pole-my',
        imageUrl: '/images/poles/pole-my-sticker.jpg',
        imageCaption: 'Etiqueta preta com código branco da rede elétrica da Malásia Continental.',
        imageCredit: 'Plonk It / Google Street View',
      },
      googleCar: {
        title: 'Gen 3 / Gen 4',
        summary: 'Excelente cobertura na Malásia Peninsular e em Bornéu (Sabah e Sarawak).',
        tags: ['gen 4'],
        svgId: 'car-gen4',
      },
    },
  },
  {
    code: 'KH',
    isoNumeric: '116',
    name: 'Camboja',
    englishName: 'Cambodia',
    flag: '🇰🇭',
    continent: 'Ásia',
    hemisphere: 'Norte',
    duelId: 'sudeste-asiatico',
    script: 'Khmer',
    roadLineType: 'centro-amarelo',
    drivingSide: 'Direita',
    domain: '.kh',
    phoneCode: '+855',
    languages: ['Khmer'],
    currency: 'Riel (KHR) / Dólar',
    speedUnit: 'km/h',
    streetWords: ['ផ្លូវ', 'វិថី', 'ភូមិ', 'ឃុំ'],
    uniqueChars: ['ក', 'ខ', 'ភ', 'ព', 'ម'],
    goldenTip:
      'ÚNICO do Sudeste Asiático na MÃO DIREITA + escrita Khmer (coroas no topo, sem as bolinhas do tailandês) + placas de cerveja Angkor/Cambodia.',
    metaPoints: [
      {
        title: 'Mão direita resolve na hora',
        detail:
          'Tailândia, Indonésia e Malásia dirigem na mão esquerda. Se os carros estão na mão DIREITA no Sudeste Asiático, é Camboja (ou Filipinas/Laos).',
        level: 'Básico',
      },
      {
        title: 'Khmer vs Tailandês',
        detail:
          'As letras do Khmer parecem ter "coroas" onduladas no topo e traços mais largos, sem as bolinhas redondas nas pontas típicas do tailandês.',
        level: 'Básico',
      },
      {
        title: 'Terra vermelha e propagandas de cerveja',
        detail:
          'Estradas rurais de terra avermelhada e placas azuis/vermelhas de "Angkor Beer" e "Cambodia Beer" por todo o país.',
        level: 'Intermediário',
      },
    ],
    clues: {
      roadLines: {
        title: 'Centro amarelo + bordas brancas',
        summary: 'Mão DIREITA; rodovias asfaltadas com centro amarelo e muitas estradas de terra.',
        tags: ['mão direita', 'centro amarelo'],
        svgId: 'road-latam',
      },
      bollards: {
        title: 'Marcos de concreto vermelhos e brancos',
        summary: 'Marcos quilométricos baixos listrados vermelho/branco ou brancos com topo vermelho.',
        tags: ['vermelho', 'branco'],
        svgId: 'bollard-za',
        imageUrl: '/images/bollards/bollard-kh.jpg',
        imageCaption: 'Balizadores cambojanos de concreto com faixas vermelhas e brancas ou topo vermelho.',
      },
      signs: {
        title: 'Placas azuis bilíngues (Khmer + Inglês)',
        summary: 'Muitas placas informativas e lojas de partidos políticos em azul na beira da estrada.',
        tags: ['khmer', 'azul'],
        svgId: 'sign-stop-generic',
      },
      plates: {
        title: 'Brancas com faixa azul no topo ou texto azul',
        summary: 'Placas brancas curtas com caracteres escuros/azuis.',
        tags: ['branca'],
        svgId: 'plate-white-generic',
      },
      poles: {
        title: 'Postes simples de concreto fino',
        summary: 'Postes retos e finos sem os furos quadrados da Tailândia nem etiquetas da Malásia.',
        tags: ['concreto', 'fino'],
        svgId: 'pole-wood',
      },
      googleCar: {
        title: 'Gen 3 predominante',
        summary: 'Cobertura em Gen 3 por grande parte do país.',
        tags: ['gen 3'],
        svgId: 'car-gen3',
      },
    },
  },

  // ==================== DUELO 8: PT x ES x FR x IT ====================
  {
    code: 'PT',
    isoNumeric: '620',
    name: 'Portugal',
    englishName: 'Portugal',
    flag: '🇵🇹',
    continent: 'Europa',
    hemisphere: 'Norte',
    duelId: 'europa-ocidental',
    script: 'Latino',
    roadLineType: 'borda-branca',
    drivingSide: 'Direita',
    domain: '.pt',
    phoneCode: '+351',
    languages: ['Português'],
    currency: 'Euro (€)',
    speedUnit: 'km/h',
    streetWords: ['Rua', 'Avenida', 'Estrada', 'Praça', 'Largo'],
    uniqueChars: ['ç', 'ã', 'õ'],
    goldenTip:
      'Português na Europa + FAIXA AMARELA no lado direito da placa veicular + calçada portuguesa + placas de aviso brancas.',
    metaPoints: [
      {
        title: 'Faixa amarela na placa do carro (lado direito)',
        detail:
          'Placas portuguesas tradicionais têm a faixa azul da UE à esquerda E uma faixa amarela vertical à direita (com o ano/mês do registro).',
        level: 'Básico',
      },
      {
        title: 'Português europeu vs Brasil',
        detail:
          'Mesmo idioma, mas com placas europeias (faixa azul UE), velocidade em círculo vermelho, arquitetura de pedra/azulejos e ausência das costas pretas brasileiras.',
        level: 'Básico',
      },
      {
        title: 'Postes de concreto cilíndricos e muros caiados',
        detail:
          'Casas brancas com telha cerâmica laranja, calçadas de pedrinhas pretas/brancas e sobreiros no Alentejo.',
        level: 'Intermediário',
      },
    ],
    clues: {
      roadLines: {
        title: 'Brancas padrão europeu',
        summary: 'Linhas brancas contínuas nas bordas e tracejadas no centro.',
        tags: ['borda branca', 'europa'],
        svgId: 'road-fi',
      },
      bollards: {
        title: 'Branco com faixa preta inclinada e refletor',
        summary: 'Balizadores brancos cilíndricos ou planos com faixa preta inclinada e refletor branco.',
        tags: ['branco', 'topo preto'],
        svgId: 'bollard-se',
        imageUrl: '/images/bollards/bollard-pt.jpg',
        imageCaption: 'Bollard português branco com faixa preta diagonal e refletor branco.',
      },
      signs: {
        title: 'Aviso branco + setas direcionais azuis/brancas',
        summary: 'Triângulos de aviso brancos; placas urbanas em azul com texto branco.',
        tags: ['aviso branco', 'português'],
        svgId: 'sign-eu-warn',
      },
      plates: {
        title: 'Faixa azul à esquerda + FAIXA AMARELA à direita',
        summary: 'Identificador mais rápido de Portugal: a barra amarela na extremidade direita (carros pré-2020).',
        tags: ['faixa amarela', 'ue', 'portugal'],
        svgId: 'plate-pt',
      },
      poles: {
        title: 'Postes de cimento estreitos com degraus vazados',
        summary: 'Postes de concreto mais finos com aberturas retangulares/degraus e eucaliptos ao fundo.',
        tags: ['concreto', 'escada'],
        svgId: 'pole-wood',
        imageUrl: '/images/poles/pole-pt-ladder.jpg',
        imageCaption: 'Postes portugueses de concreto com furos/degraus estreitos.',
        imageCredit: 'Plonk It / Google Street View',
      },
      googleCar: {
        title: 'Gen 3 / Gen 4',
        summary: 'Cobertura moderna e nítida em todo o território continental e ilhas.',
        tags: ['gen 4'],
        svgId: 'car-gen4',
      },
    },
  },
  {
    code: 'ES',
    isoNumeric: '724',
    name: 'Espanha',
    englishName: 'Spain',
    flag: '🇪🇸',
    continent: 'Europa',
    hemisphere: 'Norte',
    duelId: 'europa-ocidental',
    script: 'Latino',
    roadLineType: 'borda-branca',
    drivingSide: 'Direita',
    domain: '.es',
    phoneCode: '+34',
    languages: ['Espanhol', 'Catalão', 'Galego', 'Basco'],
    currency: 'Euro (€)',
    speedUnit: 'km/h',
    streetWords: ['Calle', 'Avenida', 'Carretera', 'Plaza', 'Carrer'],
    uniqueChars: ['ñ'],
    goldenTip:
      'Espanhol na Europa + placa de pedestre com 8 LISTRAS + guarda-corpos com refletores laranjas/amarelos + placa UE padrão (E).',
    metaPoints: [
      {
        title: 'Placa de pedestre com 8 listras',
        detail:
          'A placa azul de faixa de pedestre na Espanha tem 8 listras finas na faixa (França tem 5, Itália 4, Portugal 5).',
        level: 'Básico',
      },
      {
        title: 'Espanha vs América Latina',
        detail:
          'Idioma espanhol, mas com placas de aviso em TRIÂNGULO branco (não losango amarelo), placas de carro com faixa azul UE e linhas de estrada brancas.',
        level: 'Básico',
      },
      {
        title: 'Region Guessing: Catalunha e País Basco',
        detail:
          'Placa "Carrer" (em vez de Calle) indica Catalunha/Valência; "Kalea" indica País Basco; norte (Galícia/Astúrias) é bem mais verde que Andaluzia/Castela.',
        level: 'Region Guessing',
      },
    ],
    clues: {
      roadLines: {
        title: 'Brancas contínuas nas bordas',
        summary: 'Linhas externas brancas e centro branco (amarelo só em obras).',
        tags: ['borda branca', 'europa'],
        svgId: 'road-fi',
      },
      bollards: {
        title: 'Brancos com refletor amarelo/laranja (ou guard-rails)',
        summary: 'Postes brancos com faixa escura inclinada, refletor amarelo na frente e 2 bolinhas brancas atrás.',
        tags: ['laranja', 'amarelo'],
        svgId: 'bollard-es',
        imageUrl: '/images/bollards/bollard-es.jpg',
        imageCaption: 'Bollard espanhol com refletor amarelo retangular na frente e 2 bolinhas brancas no verso.',
        imageCredit: 'Plonk It / Google Street View',
      },
      signs: {
        title: 'Pedestre com 8 LISTRAS + Aviso branco',
        summary: 'Placa azul de faixa de pedestre com 8 listras e triângulo de aviso branco.',
        tags: ['8 listras', 'aviso branco', 'ñ'],
        svgId: 'sign-es',
      },
      plates: {
        title: 'Padrão UE branca (faixa azul "E" à esquerda)',
        summary: 'Placa europeia comum apenas com faixa azul à esquerda (sem barra amarela de Portugal).',
        tags: ['ue', 'faixa azul'],
        svgId: 'plate-eu',
      },
      poles: {
        title: 'Postes espanhóis vazados ("escada") ou madeira',
        summary: 'Postes de concreto cinza com furos densos em escada ou postes rurais de madeira escura.',
        tags: ['concreto', 'madeira'],
        svgId: 'pole-wood',
        imageUrl: '/images/poles/pole-es-ladder.jpg',
        imageCaption: 'Postes espanhóis vazados em escada e poste de madeira rural.',
        imageCredit: 'Plonk It / Google Street View',
      },
      googleCar: {
        title: 'Gen 4 predominante',
        summary: 'Cobertura excelente em Gen 4 por toda a Espanha.',
        tags: ['gen 4'],
        svgId: 'car-gen4',
      },
    },
  },
  {
    code: 'FR',
    isoNumeric: '250',
    name: 'França',
    englishName: 'France',
    flag: '🇫🇷',
    continent: 'Europa',
    hemisphere: 'Norte',
    duelId: 'europa-ocidental',
    script: 'Latino',
    roadLineType: 'tracejada-curta',
    drivingSide: 'Direita',
    domain: '.fr',
    phoneCode: '+33',
    languages: ['Francês'],
    currency: 'Euro (€)',
    speedUnit: 'km/h',
    streetWords: ['Rue', 'Avenue', 'Boulevard', 'Chemin', 'Place'],
    uniqueChars: ['ç', 'é', 'è', 'ê', 'à'],
    goldenTip:
      'Bollard CILÍNDRICO/ARREDONDADO branco com anel VERMELHO + placa UE com faixa azul nas DUAS pontas (ou fundo amarelo atrás) + francês (Rue).',
    metaPoints: [
      {
        title: 'Bollard cilíndrico branco com anel vermelho',
        detail:
          'O famoso bollard francês é um cilindro branco largo com uma faixa vermelha horizontal (ou refletor branco nos mais recentes) no meio.',
        level: 'Básico',
      },
      {
        title: 'Linhas externas tracejadas longas + placas com dupla faixa azul',
        detail:
          'Muitas estradas secundárias (D-roads) têm borda branca tracejada longa; placas de carro francesas modernas têm faixa azul à esquerda E à direita (código do departamento).',
        level: 'Básico',
      },
      {
        title: 'Postes de concreto com degraus metálicos',
        detail:
          'Postes de concreto cinza arredondados/quadrados com degraus ou suportes azuis/brancos na base.',
        level: 'Intermediário',
      },
    ],
    clues: {
      roadLines: {
        title: 'Borda branca tracejada (ou contínua em autoestradas)',
        summary: 'Traços brancos nas bordas em estradas departamentais; centro branco.',
        tags: ['tracejada', 'borda branca'],
        svgId: 'road-se',
      },
      bollards: {
        title: 'CILÍNDRICO branco com faixa vermelha',
        summary: 'Poste cilíndrico branco com ponta cônica e anel vermelho — marca registrada da França.',
        tags: ['cilíndrico', 'vermelho', 'branco'],
        svgId: 'bollard-fr',
        imageUrl: '/images/bollards/bollard-fr.jpg',
        imageCaption: 'Clássico bollard cilíndrico francês com topo pontudo e anel vermelho (ou cinza).',
        imageCredit: 'Plonk It / Google Street View',
      },
      signs: {
        title: 'Aviso branco + placas de direção em grupo',
        summary: 'Placas direcionais brancas, verdes e azuis empilhadas; nomes de cidade com fundo branco e borda vermelha.',
        tags: ['aviso branco', 'francês'],
        svgId: 'sign-fr',
      },
      plates: {
        title: 'Faixa azul à esquerda E à direita (ou amarela antiga atrás)',
        summary: 'Placas modernas têm dupla faixa azul (como Itália, mas mais comprida na frente).',
        tags: ['dupla faixa azul', 'ue'],
        svgId: 'plate-it',
      },
      poles: {
        title: 'Postes "waffle" (rebaixados sem vazar) + etiqueta azul',
        summary: 'Postes de concreto com quadradinhos afundados (não furados de lado a lado!) e chapinha azul.',
        tags: ['concreto', 'azul', 'waffle'],
        svgId: 'pole-wood',
        imageUrl: '/images/poles/pole-fr-waffle.jpg',
        imageCaption: 'Postes franceses estilo "waffle": retângulos afundados no concreto (sem atravessar o poste).',
        imageCredit: 'Plonk It / Google Street View',
      },
      googleCar: {
        title: 'Gen 4 predominante',
        summary: 'Cobertura ampla e atualizada em Gen 4.',
        tags: ['gen 4'],
        svgId: 'car-gen4',
      },
    },
  },
  {
    code: 'IT',
    isoNumeric: '380',
    name: 'Itália',
    englishName: 'Italy',
    flag: '🇮🇹',
    continent: 'Europa',
    hemisphere: 'Norte',
    duelId: 'europa-ocidental',
    script: 'Latino',
    roadLineType: 'borda-branca',
    drivingSide: 'Direita',
    domain: '.it',
    phoneCode: '+39',
    languages: ['Italiano'],
    currency: 'Euro (€)',
    speedUnit: 'km/h',
    streetWords: ['Via', 'Piazza', 'Corso', 'Viale', 'Strada'],
    goldenTip:
      'Placa dianteira CURTA com DUPLA FAIXA AZUL (esquerda e direita!) + bollard branco com topo preto reto + ruas chamadas "Via".',
    metaPoints: [
      {
        title: 'Placa dianteira curta com dupla faixa azul',
        detail:
          'A placa frontal dos carros italianos é bem mais curta que o padrão europeu e possui faixas azuis nas duas pontas — fácil de reconhecer mesmo borrada.',
        level: 'Básico',
      },
      {
        title: 'Bollard italiano (topo preto + refletor pequeno)',
        detail:
          'Poste branco largo com topo preto reto/chanfrado e um pequeno refletor vermelho à direita / branco à esquerda.',
        level: 'Básico',
      },
      {
        title: 'Palavras-chave em Italiano: Via, Uscita, Rallentare',
        detail:
          'Ruas quase sempre se chamam "Via" ou "Piazza"; placas de rodovia verdes indicam Autostrada e azuis indicam estradas estaduais.',
        level: 'Intermediário',
      },
    ],
    clues: {
      roadLines: {
        title: 'Brancas contínuas nas bordas',
        summary: 'Bordas brancas contínuas; faixas amarelas apenas em estacionamentos pagos ou obras.',
        tags: ['borda branca', 'europa'],
        svgId: 'road-fi',
      },
      bollards: {
        title: 'Branco com topo preto inclinado + refletor vertical',
        summary: 'Poste branco com capuz preto cobrindo toda a ponta superior e refletor vermelho/branco.',
        tags: ['topo preto', 'refletor pequeno'],
        svgId: 'bollard-it',
        imageUrl: '/images/bollards/bollard-it.jpg',
        imageCaption: 'Bollard italiano com topo totalmente preto e refletor retangular vermelho ou branco.',
        imageCredit: 'Plonk It / Google Street View',
      },
      signs: {
        title: 'Aviso branco + verso com adesivo de homologação',
        summary: 'Triângulos de aviso brancos; placas de direção verdes (Autostrada) ou azuis.',
        tags: ['aviso branco', 'via', 'italiano'],
        svgId: 'sign-eu-warn',
      },
      plates: {
        title: 'DUPLA faixa azul + placa dianteira CURTA',
        summary: 'Faixas azuis nos dois lados da placa (placa da frente visivelmente menor que a traseira).',
        tags: ['dupla faixa azul', 'placa curta'],
        svgId: 'plate-it',
      },
      poles: {
        title: 'Postes de concreto cilíndricos + pinheiros mediterrâneos',
        summary: 'Paisagem com ciprestes, pinheiros guarda-chuva e construções de pedra/ocre.',
        tags: ['concreto', 'mediterrâneo'],
        svgId: 'pole-wood',
      },
      googleCar: {
        title: 'Gen 3 / Gen 4',
        summary: 'Cobertura densa e nítida em todo o território italiano.',
        tags: ['gen 4'],
        svgId: 'car-gen4',
      },
    },
  },

  // ==================== DUELO 9: RU x UA x BG x RS ====================
  {
    code: 'RU',
    isoNumeric: '643',
    name: 'Rússia',
    englishName: 'Russia',
    flag: '🇷🇺',
    continent: 'Europa',
    hemisphere: 'Norte',
    duelId: 'cirilico-leste',
    script: 'Cirílico',
    roadLineType: 'borda-branca',
    drivingSide: 'Direita',
    domain: '.ru',
    phoneCode: '+7',
    languages: ['Russo'],
    currency: 'Rublo (₽)',
    speedUnit: 'km/h',
    streetWords: ['Улица', 'ул.', 'Проспект', 'Шоссе', 'Переулок'],
    uniqueChars: ['ы', 'э', 'ё'],
    goldenTip:
      'Cirílico com ы/э/ё + placa de carro SEM faixa azul + ANTENA LONGA preta em boa parte da cobertura + bétulas e cobertura de verão.',
    metaPoints: [
      {
        title: 'Letras ы, э, ё + ausência de faixa azul na placa',
        detail:
          'Placas russas são totalmente brancas (sem a barra azul da UE à esquerda). As letras ы, э, ё aparecem no russo (e não no ucraniano nem no sérvio).',
        level: 'Básico',
      },
      {
        title: 'Antena longa preta no Google Car',
        detail:
          'Grande parte da cobertura russa em Gen 3/4 exibe uma antena longa fina na parte traseira do carro — diferenciando rapidamente da Ucrânia (carro vermelho) e Sérvia (sem antena).',
        level: 'Básico',
      },
      {
        title: 'Region Guessing: Rússia Europeia vs Sibéria vs Extremo Oriente',
        detail:
          'Oeste tem bétulas e pinheiros verdes; estepe sul é plana e seca; Extremo Oriente (Vladivostok) tem muitos carros com volante na direita importados do Japão.',
        level: 'Region Guessing',
      },
    ],
    clues: {
      roadLines: {
        title: 'Brancas padrão europeu',
        summary: 'Linhas brancas nas bordas e centro branco (amarelo raro em obras).',
        tags: ['borda branca', 'cirílico'],
        svgId: 'road-fi',
      },
      bollards: {
        title: 'Branco com faixa preta inclinada',
        summary: 'Poste branco reto/achatado com faixa preta diagonal ou topo preto e pequeno refletor vermelho/branco.',
        tags: ['faixa preta', 'branco'],
        svgId: 'bollard-ru',
        imageUrl: '/images/bollards/bollard-ru.jpg',
        imageCaption: 'Principais modelos de bollards brancos com faixa preta na Rússia.',
        imageCredit: 'Plonk It / Google Street View',
      },
      signs: {
        title: 'Aviso branco + placas azuis de cidade',
        summary: 'Triângulos de aviso brancos; nome da cidade em placa azul ou branca com escrita cirílica.',
        tags: ['cirílico', 'aviso branco'],
        svgId: 'sign-eu-warn',
      },
      plates: {
        title: 'Branca SEM faixa azul à esquerda',
        summary: 'Placa totalmente branca com código da região à direita (sem barra azul da UE).',
        tags: ['sem faixa azul', 'branca'],
        svgId: 'plate-ru',
      },
      poles: {
        title: 'Postes de concreto cilíndricos/octogonais e madeira',
        summary: 'Base dos postes muitas vezes pintada de branco e cercas de madeira rurais.',
        tags: ['concreto', 'madeira'],
        svgId: 'pole-wood',
      },
      googleCar: {
        title: 'Antena longa preta (Gen 3 / Gen 4)',
        summary: 'Antena longa característica visível na traseira do Google Car.',
        tags: ['antena longa', 'gen 3', 'gen 4'],
        svgId: 'car-antenna',
      },
    },
  },
  {
    code: 'UA',
    isoNumeric: '804',
    name: 'Ucrânia',
    englishName: 'Ukraine',
    flag: '🇺🇦',
    continent: 'Europa',
    hemisphere: 'Norte',
    duelId: 'cirilico-leste',
    script: 'Cirílico',
    roadLineType: 'borda-branca',
    drivingSide: 'Direita',
    domain: '.ua',
    phoneCode: '+380',
    languages: ['Ucraniano', 'Russo'],
    currency: 'Hryvnia (₴)',
    speedUnit: 'km/h',
    streetWords: ['Вулиця', 'вул.', 'Проспект', 'Провулок'],
    uniqueChars: ['ї', 'є', 'і', 'ґ'],
    goldenTip:
      'GOOGLE CAR VERMELHO com antena longa em grande parte do país + letras exclusivas ї / є / і + placa com faixa azul/amarela.',
    metaPoints: [
      {
        title: 'Google Car vermelho (meta clássico!)',
        detail:
          'Se você olhar para baixo e vir o capô/traseira VERMELHA do Google Car com antena longa em ambiente cirílico, é Ucrânia quase instantaneamente.',
        level: 'Básico',
      },
      {
        title: 'Letras ї, є, і e palavra Вулиця',
        detail:
          'O ucraniano usa o "i" latino (і), "ї" (com dois pontos) e "є" (virado para a direita), além de "Вулиця" (com В no começo, em vez de Улица).',
        level: 'Básico',
      },
      {
        title: 'Faixa azul e amarela na placa de carro',
        detail:
          'Placas ucranianas modernas têm uma faixa azul (em cima) e amarela (embaixo) na ponta esquerda.',
        level: 'Intermediário',
      },
    ],
    clues: {
      roadLines: {
        title: 'Brancas padrão europeu',
        summary: 'Linhas brancas nas bordas e centro branco.',
        tags: ['borda branca', 'cirílico'],
        svgId: 'road-fi',
      },
      bollards: {
        title: 'Brancos simples ou postes pintados',
        summary: 'Balizadores brancos com refletor escuro/vermelho; árvores com tronco pintado de branco.',
        tags: ['branco'],
        svgId: 'bollard-ru',
      },
      signs: {
        title: 'Aviso branco + placas "Вулиця"',
        summary: 'Sinalização cirílica com uso de і, ї, є em textos e placas azuis de cidade.',
        tags: ['ї', 'є', 'і', 'вулиця'],
        svgId: 'sign-eu-warn',
      },
      plates: {
        title: 'Branca com faixa azul/amarela à esquerda',
        summary: 'Bandeira azul e amarela na ponta esquerda da placa.',
        tags: ['azul e amarela', 'ucrânia'],
        svgId: 'plate-ua',
      },
      poles: {
        title: 'Postes de concreto + troncos pintados de branco',
        summary: 'Base das árvores e postes na beira da estrada frequentemente caiados de branco.',
        tags: ['concreto', 'caiado'],
        svgId: 'pole-wood',
      },
      googleCar: {
        title: 'CARRO VERMELHO com antena longa (Gen 3)',
        summary: 'Parte traseira/dianteira vermelha do veículo visível ao olhar para baixo.',
        tags: ['carro vermelho', 'antena longa', 'gen 3'],
        svgId: 'car-ua-red',
        imageUrl: '/images/cars/car-ua-red.jpg',
        imageCaption: 'Clássico Google Car vermelho da Ucrânia (com e sem antena visível).',
        imageCredit: 'Plonk It / Google Street View',
      },
    },
  },
  {
    code: 'BG',
    isoNumeric: '100',
    name: 'Bulgária',
    englishName: 'Bulgaria',
    flag: '🇧🇬',
    continent: 'Europa',
    hemisphere: 'Norte',
    duelId: 'cirilico-leste',
    script: 'Cirílico',
    roadLineType: 'borda-branca',
    drivingSide: 'Direita',
    domain: '.bg',
    phoneCode: '+359',
    languages: ['Búlgaro'],
    currency: 'Lev (лв)',
    speedUnit: 'km/h',
    streetWords: ['Улица', 'ул.', 'Булевард', 'Площад'],
    uniqueChars: ['ъ'],
    goldenTip:
      'Único país cirílico da UNIÃO EUROPEIA (placa com faixa azul BG!) + cobertura famosa de INVERNO/OUTONO (árvores secas) + letra ъ.',
    metaPoints: [
      {
        title: 'Único cirílico com placa da União Europeia',
        detail:
          'Rússia, Ucrânia e Sérvia NÃO estão na UE. Viu cirílico + faixa azul padrão da UE à esquerda da placa → Bulgária!',
        level: 'Básico',
      },
      {
        title: 'Cobertura de inverno sem folhas',
        detail:
          'Boa parte da Bulgária no Street View foi fotografada no fim do outono/inverno, com árvores peladas e luz acinzentada.',
        level: 'Básico',
      },
      {
        title: 'Uso frequente da letra "ъ" + palavra БЪЛГАРИЯ',
        detail:
          'A letra ъ aparece no meio das palavras com muito mais frequência no búlgaro do que no russo.',
        level: 'Intermediário',
      },
    ],
    clues: {
      roadLines: {
        title: 'Brancas padrão europeu',
        summary: 'Linhas brancas nas bordas e centro branco.',
        tags: ['borda branca', 'ue'],
        svgId: 'road-fi',
      },
      bollards: {
        title: 'Branco com faixa preta e refletor vermelho/branco fino',
        summary: 'Balizadores brancos com faixa preta horizontal e tira refletora fina vermelha (frente) ou branca (verso).',
        tags: ['branco', 'preto', 'vermelho'],
        svgId: 'bollard-ru',
        imageUrl: '/images/bollards/bollard-bg.jpg',
        imageCaption: 'Bollard búlgaro branco com faixa preta e tira refletora vertical vermelha (frente) ou branca (verso).',
      },
      signs: {
        title: 'Aviso branco + placas bilíngues (Cirílico + Latino)',
        summary: 'Muitas placas rodoviárias novas trazem o nome da cidade em cirílico em cima e latino embaixo.',
        tags: ['cirílico', 'ue', 'ъ'],
        svgId: 'sign-eu-warn',
      },
      plates: {
        title: 'Padrão UE branca (faixa azul "BG")',
        summary: 'Único país cirílico desse grupo com a faixa azul oficial da UE.',
        tags: ['ue', 'faixa azul'],
        svgId: 'plate-eu',
      },
      poles: {
        title: 'Postes de concreto + árvores secas (inverno)',
        summary: 'Vegetação seca/invernal em grande parte da cobertura e montanhas dos Bálcãs ao fundo.',
        tags: ['inverno', 'concreto'],
        svgId: 'pole-wood',
      },
      googleCar: {
        title: 'Gen 3 / Gen 4 sem antena longa',
        summary: 'Sem o carro vermelho da Ucrânia e geralmente sem antena longa russa.',
        tags: ['gen 3', 'gen 4'],
        svgId: 'car-gen4',
      },
    },
  },
  {
    code: 'RS',
    isoNumeric: '688',
    name: 'Sérvia',
    englishName: 'Serbia',
    flag: '🇷🇸',
    continent: 'Europa',
    hemisphere: 'Norte',
    duelId: 'cirilico-leste',
    script: 'Cirílico',
    roadLineType: 'borda-branca',
    drivingSide: 'Direita',
    domain: '.rs',
    phoneCode: '+381',
    languages: ['Sérvio'],
    currency: 'Dinar Sérvio (RSD)',
    speedUnit: 'km/h',
    streetWords: ['Улица', 'Ulica', 'Булевар', 'Bulevar', 'Трг'],
    uniqueChars: ['ђ', 'ћ', 'љ', 'њ', 'џ', 'ј'],
    goldenTip:
      'Mistura constante de CIRÍLICO + LATINO nas mesmas ruas + letras exclusivas ђ, ћ, љ, њ + SEM antena no Google Car.',
    metaPoints: [
      {
        title: 'Cirílico + Latino lado a lado',
        detail:
          'A Sérvia usa os dois alfabetos oficialmente. É muito comum ver metade das placas da rua em latino (Ulica) e metade em cirílico (Улица).',
        level: 'Básico',
      },
      {
        title: 'Letras exclusivas: ђ, ћ, љ, њ, ј',
        detail:
          'O cirílico sérvio usa o "j" latino no meio das palavras cirílicas (ex.: Београд / Србија) e ligaduras como љ e њ.',
        level: 'Básico',
      },
      {
        title: 'Google Car sem antena + placa sem estrelas da UE',
        detail:
          'Em grande parte do Gen 3/4 sérvio não há antena visível, e as placas têm apenas uma faixa azul estreita "SRB" sem estrelas.',
        level: 'Intermediário',
      },
    ],
    clues: {
      roadLines: {
        title: 'Brancas padrão europeu',
        summary: 'Linhas externas brancas e centro branco.',
        tags: ['borda branca', 'europa'],
        svgId: 'road-fi',
      },
      bollards: {
        title: 'Branco c/ faixa preta inclinada ou topo preto',
        summary: 'Balizadores brancos com faixa preta inclinada ou topo preto e refletor vermelho (frente) / branco (verso).',
        tags: ['branco', 'preto', 'vermelho'],
        svgId: 'bollard-ru',
        imageUrl: '/images/bollards/bollard-rs.jpg',
        imageCaption: 'Bollards sérvios (frente com refletor vermelho, verso com refletor branco).',
      },
      signs: {
        title: 'Placas amarelas de cidade + mistura Cirílico/Latino',
        summary: 'Nomes de cidade frequentemente em placa amarela com texto em cirílico e latino.',
        tags: ['cirílico', 'latino', 'ђ'],
        svgId: 'sign-eu-yellow',
      },
      plates: {
        title: 'Branca com faixa azul estreita "SRB"',
        summary: 'Faixa azul à esquerda (sem círculo de estrelas da UE) e pequeno brasão vermelho no meio.',
        tags: ['faixa azul', 'sérvia'],
        svgId: 'plate-eu',
      },
      poles: {
        title: 'Postes de concreto + casas de tijolo aparente',
        summary: 'Casas sem reboco (tijolo vermelho à vista) e telhados de telha marrom são muito típicos.',
        tags: ['tijolo', 'concreto'],
        svgId: 'pole-wood',
      },
      googleCar: {
        title: 'Gen 3 / Gen 4 sem antena',
        summary: 'Geralmente sem antena longa visível (ajuda a separar de Rússia e Ucrânia).',
        tags: ['sem antena', 'gen 3', 'gen 4'],
        svgId: 'car-gen4',
      },
    },
  },

  // ==================== DUELO 10: GB x IE ====================
  {
    code: 'GB',
    isoNumeric: '826',
    name: 'Reino Unido',
    englishName: 'United Kingdom',
    flag: '🇬🇧',
    continent: 'Europa',
    hemisphere: 'Norte',
    duelId: 'ilhas-britanicas',
    script: 'Latino',
    roadLineType: 'borda-branca',
    drivingSide: 'Esquerda',
    domain: '.uk',
    phoneCode: '+44',
    languages: ['Inglês', 'Galês', 'Gaélico Escocês'],
    currency: 'Libra Esterlina (£)',
    speedUnit: 'mph',
    streetWords: ['Street', 'Road', 'Lane', 'Close', 'Drive'],
    goldenTip:
      'Mão ESQUERDA + PLACA TRASEIRA AMARELA nos carros + velocidade em MPH + apenas inglês (exceto País de Gales).',
    metaPoints: [
      {
        title: 'Placa traseira AMARELA é instantânea',
        detail:
          'No Reino Unido, TODO carro tem placa dianteira branca e placa traseira AMARELA brilhante. Na Irlanda, frente e trás são brancas.',
        level: 'Básico',
      },
      {
        title: 'Velocidade em mph e bordas brancas',
        detail:
          'Placas redondas de velocidade mostram números de milhas (30, 40, 60 mph) sem escrever "km/h". Nas margens da pista, as linhas são brancas (não amarelas tracejadas como na Irlanda).',
        level: 'Básico',
      },
      {
        title: 'Belisha Beacons e País de Gales bilíngue',
        detail:
          'Globo laranja piscante sobre poste listrado preto/branco marca faixa de pedestre. No País de Gales, placas são bilíngues (Inglês + Galês: palavras com w, y, ll, dd).',
        level: 'Region Guessing',
      },
    ],
    clues: {
      roadLines: {
        title: 'Bordas brancas (nunca amarela tracejada)',
        summary: 'Mão esquerda; linhas externas brancas e faixas duplas amarelas só no meio-fio para proibir estacionar.',
        tags: ['borda branca', 'mão esquerda'],
        svgId: 'road-au',
      },
      bollards: {
        title: 'Poste preto/branco baixo com refletor vermelho ou branco',
        summary: 'Bollards pretos com faixa central branca larga e refletor vermelho (esquerda) ou branco (direita).',
        tags: ['preto', 'branco', 'refletor'],
        svgId: 'bollard-au',
        imageUrl: '/images/bollards/bollard-gb.jpg',
        imageCaption: 'Bollard britânico preto com corpo central branco e refletor vermelho (frente) ou branco (verso).',
      },
      signs: {
        title: 'Velocidade em MPH + só Inglês',
        summary: 'Placas de velocidade redondas (30, 50, 60 mph); placas direcionais verdes (principais) e azuis (motorways).',
        tags: ['mph', 'inglês'],
        svgId: 'sign-gb',
      },
      plates: {
        title: 'DIANTEIRA BRANCA + TRASEIRA AMARELA',
        summary: 'O diferencial mais rápido contra a Irlanda: traseira sempre amarela.',
        tags: ['traseira amarela', 'branca'],
        svgId: 'plate-gb',
      },
      poles: {
        title: 'Postes de madeira + casas de tijolo',
        summary: 'Arquitetura típica de tijolos vermelhos/pedra e postes de energia de madeira.',
        tags: ['madeira', 'tijolo'],
        svgId: 'pole-wood',
      },
      googleCar: {
        title: 'Gen 4 predominante',
        summary: 'Cobertura extremamente completa e nítida em Gen 4.',
        tags: ['gen 4'],
        svgId: 'car-gen4',
      },
    },
  },
  {
    code: 'IE',
    isoNumeric: '372',
    name: 'Irlanda',
    englishName: 'Ireland',
    flag: '🇮🇪',
    continent: 'Europa',
    hemisphere: 'Norte',
    duelId: 'ilhas-britanicas',
    script: 'Latino',
    roadLineType: 'borda-amarela',
    drivingSide: 'Esquerda',
    domain: '.ie',
    phoneCode: '+353',
    languages: ['Inglês', 'Irlandês (Gaélico)'],
    currency: 'Euro (€)',
    speedUnit: 'km/h',
    streetWords: ['Street', 'Road', 'Sráid', 'Bóthar'],
    uniqueChars: ['á', 'é', 'í', 'ó', 'ú'],
    goldenTip:
      'Mão ESQUERDA + LINHA EXTERNA AMARELA TRACEJADA + placas de carro BRANCAS (frente e trás, faixa UE IRL) + placas bilíngues com gaélico em ITÁLICO.',
    metaPoints: [
      {
        title: 'Linha externa amarela tracejada',
        detail:
          'Na Europa, a Irlanda é praticamente inconfundível pelas suas linhas externas amarelas tracejadas nas rodovias.',
        level: 'Básico',
      },
      {
        title: 'Placas brancas frente e trás + velocidade em km/h',
        detail:
          'Diferente da placa traseira amarela do Reino Unido, a Irlanda usa placas brancas com faixa azul da UE (IRL) e limites de velocidade com "km/h" escrito.',
        level: 'Básico',
      },
      {
        title: 'Gaélico em itálico acima do inglês + aviso em losango amarelo',
        detail:
          'Placas direcionais verdes trazem o nome em irlandês em itálico no topo e em inglês embaixo. Placas de aviso são losangos amarelos (como nas Américas, raro na Europa!).',
        level: 'Intermediário',
      },
    ],
    clues: {
      roadLines: {
        title: 'Borda AMARELA TRACEJADA + centro branco',
        summary: 'Mão esquerda; linhas externas amarelas tracejadas — assinatura visual imediata da Irlanda.',
        tags: ['borda amarela', 'tracejada', 'mão esquerda'],
        svgId: 'road-ie',
      },
      bollards: {
        title: 'Postes VERDES cilíndricos com faixas brancas',
        summary: 'Balizadores cilíndricos verdes com uma ou duas faixas refletivas brancas — muito típicos na Irlanda.',
        tags: ['verde', 'branco'],
        svgId: 'bollard-za',
        imageUrl: '/images/bollards/bollard-ie.jpg',
        imageCaption: 'Bollards irlandeses verdes cilíndricos com faixas refletivas brancas.',
      },
      signs: {
        title: 'Bilíngue (Gaélico itálico + Inglês) + KM/H + Losango amarelo',
        summary: 'Placas verdes com texto irlandês em itálico; placas de aviso em losango amarelo (não triângulo branco!).',
        tags: ['km/h', 'bilíngue', 'losango amarelo'],
        svgId: 'sign-ie',
      },
      plates: {
        title: 'BRANCAS frente e trás (faixa azul UE "IRL")',
        summary: 'Nunca usa placa traseira amarela como o Reino Unido.',
        tags: ['branca', 'ue', 'faixa azul'],
        svgId: 'plate-eu',
      },
      poles: {
        title: 'Postes de madeira + muros de pedra seca',
        summary: 'Campos muito verdes divididos por muros baixos de pedra e sebes.',
        tags: ['madeira', 'pedra'],
        svgId: 'pole-wood',
      },
      googleCar: {
        title: 'Gen 4 predominante',
        summary: 'Cobertura moderna em Gen 4 em toda a ilha.',
        tags: ['gen 4'],
        svgId: 'car-gen4',
      },
    },
  },
];
