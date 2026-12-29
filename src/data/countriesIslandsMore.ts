import { Country } from '../types/geo';

export const ISLANDS_MORE_COUNTRIES: Country[] = [
  {
    code: 'MT',
    isoNumeric: '470',
    name: 'Malta',
    englishName: 'Malta',
    flag: '🇲🇹',
    continent: 'Europa',
    hemisphere: 'Norte',
    duelId: 'ilhas-mediterraneo',
    script: 'Latino',
    roadLineType: 'borda-branca',
    drivingSide: 'Esquerda',
    domain: '.mt',
    phoneCode: '+356',
    languages: ['Maltês', 'Inglês'],
    currency: 'Euro (€)',
    speedUnit: 'km/h',
    streetWords: ['Triq', 'Vjal', 'Misraħ', 'Pjazza', 'Sqaq'],
    uniqueChars: ['ħ', 'ġ', 'ż', 'ċ'],
    goldenTip:
      'MÃO ESQUERDA no Mediterrâneo + arquitetura inteira de PEDRA CALCÁRIA AMARELADA + idioma Maltês (ħ, ġ, ż, "Triq") misturado com Inglês!',
    metaPoints: [
      {
        title: 'Pedra calcária dourada + "Triq" nas esquinas',
        detail:
          'Quase todas as casas e muros de Malta usam calcário bege/amarelado com sacadas de madeira coloridas ("gallariji") e placas de rua com "Triq" (rua em maltês).',
        level: 'Básico',
      },
      {
        title: 'Mão esquerda + placas brancas estilo britânico (mas km/h)',
        detail:
          'Herança britânica na mão esquerda e nas caixas de correio vermelhas, porém velocidade em km/h e placas de carro europeias brancas na frente e atrás.',
        level: 'Intermediário',
      },
      {
        title: 'Region Guessing: Ilha principal vs Gozo',
        detail:
          'Gozo (norte) é mais rural, com morros planos (mesas) e menos trânsito; Valletta/Sliema/St. Julian’s (leste) são bem densas e urbanas.',
        level: 'Region Guessing',
      },
    ],
    clues: {
      roadLines: {
        title: 'Bordas brancas / amarelas urbanas',
        summary: 'Mão esquerda; linhas brancas simples e meios-fios pintados de amarelo em zonas de proibição.',
        tags: ['mão esquerda', 'branca'],
        svgId: 'road-au',
      },
      bollards: {
        title: 'Raros / Marcos de pedra',
        summary: 'Poucos bollards plásticos; muros baixos de pedra calcária dominam as estradas rurais.',
        tags: ['pedra', 'simples'],
        svgId: 'bollard-za',
      },
      signs: {
        title: 'Estilo britânico + Inglês / Maltês ("Triq")',
        summary: 'Placas europeias brancas com palavras em Maltês (Triq, Żona) e Inglês; limite em km/h.',
        tags: ['triq', 'maltês', 'inglês'],
        svgId: 'sign-eu-warn',
      },
      plates: {
        title: 'Padrão UE branca frente e trás ("M")',
        summary: 'Diferente do Reino Unido e Chipre, carros particulares de Malta usam placa BRANCA na traseira também.',
        tags: ['ue', 'branca'],
        svgId: 'plate-eu',
      },
      poles: {
        title: 'Cabos na fachada / postes curtos de concreto',
        summary: 'Muitos cabos passam rente às fachadas de pedra calcária bege; poucos postes de madeira altos.',
        tags: ['pedra calcária', 'fachada'],
        svgId: 'pole-wood',
      },
      googleCar: {
        title: 'Gen 3 / Gen 4 limpo',
        summary: 'Cobertura moderna e nítida de verão em Malta e Gozo.',
        tags: ['gen 4'],
        svgId: 'car-gen4',
      },
    },
  },
  {
    code: 'CY',
    isoNumeric: '196',
    name: 'Chipre',
    englishName: 'Cyprus',
    flag: '🇨🇾',
    continent: 'Europa',
    hemisphere: 'Norte',
    duelId: 'ilhas-mediterraneo',
    script: 'Grego',
    roadLineType: 'borda-branca',
    drivingSide: 'Esquerda',
    domain: '.cy',
    phoneCode: '+357',
    languages: ['Grego', 'Inglês'],
    currency: 'Euro (€)',
    speedUnit: 'km/h',
    streetWords: ['Odos', 'Οδός', 'Leoforos', 'Λεωφόρος', 'Street', 'Road'],
    goldenTip:
      'MÃO ESQUERDA + ALFABETO GREGO + Inglês juntos! E placas de carro têm TRASEIRA AMARELA (e carros alugados usam placa VERMELHA)!',
    metaPoints: [
      {
        title: 'Único país do mundo com Mão Esquerda + Alfabeto Grego',
        detail:
          'Se você leu letras gregas (Δ, Λ, Σ, Ω) e os carros andam na mão esquerda, é Chipre 100% das vezes (Grécia anda na direita!).',
        level: 'Básico',
      },
      {
        title: 'Placa traseira AMARELA + placas VERMELHAS de aluguel',
        detail:
          'Herança britânica: carros comuns têm placa branca na frente e amarela atrás (ou amarela antiga), e carros de locadora têm placa inteira VERMELHA.',
        level: 'Básico',
      },
      {
        title: 'Region Guessing: Litoral sul × Troodos × Nicósia',
        detail:
          'Montanhas de Troodos no centro têm pinheiros e estradas sinuosas; costa sul (Limassol, Paphos, Larnaca) é seca com oliveiras e palmeiras.',
        level: 'Region Guessing',
      },
    ],
    clues: {
      roadLines: {
        title: 'Bordas brancas (ou amarela dupla urbana)',
        summary: 'Mão esquerda; rodovias limpas com faixas brancas e setas pintadas no asfalto estilo britânico.',
        tags: ['mão esquerda', 'branca'],
        svgId: 'road-au',
      },
      bollards: {
        title: 'Branco chanfrado com refletor vermelho/branco',
        summary: 'Balizadores brancos de topo chanfrado com refletor quadrado vermelho (frente) e branco (verso).',
        tags: ['branco', 'vermelho'],
        svgId: 'bollard-au',
        imageUrl: '/images/bollards/bollard-cy.jpg',
        imageCaption: 'Bollard cipriota branco com topo chanfrado e refletor retangular vermelho (frente) e branco (verso).',
      },
      signs: {
        title: 'Bilíngue GREGO + INGLÊS',
        summary: 'Placas direcionais verdes/azuis sempre trazem o nome em alfabeto grego e logo abaixo em inglês.',
        tags: ['grego', 'inglês', 'bilíngue'],
        svgId: 'sign-eu-warn',
      },
      plates: {
        title: 'Traseira AMARELA (e locadoras VERMELHA)',
        summary: 'Carros comuns têm traseira amarela (UE CY) e veículos de aluguel usam placa vermelha chamativa.',
        tags: ['amarela', 'vermelha', 'ue'],
        svgId: 'plate-gb',
      },
      poles: {
        title: 'Postes de madeira simples estilo britânico',
        summary: 'Postes de madeira escuros finos e caixas d’água brancas/painéis solares nos telhados planos.',
        tags: ['madeira', 'telhado plano'],
        svgId: 'pole-wood',
      },
      googleCar: {
        title: 'Gen 4 nítido',
        summary: 'Cobertura moderna e ensolarada em toda a parte sul da ilha.',
        tags: ['gen 4'],
        svgId: 'car-gen4',
      },
    },
  },
];
