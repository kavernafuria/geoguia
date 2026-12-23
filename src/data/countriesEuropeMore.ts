import { Country } from '../types/geo';

export const EUROPE_MORE_COUNTRIES: Country[] = [
  // ==================== DUELO 13: BÁLTICOS (EE x LV x LT) ====================
  {
    code: 'EE',
    isoNumeric: '233',
    name: 'Estônia',
    englishName: 'Estonia',
    flag: '🇪🇪',
    continent: 'Europa',
    hemisphere: 'Norte',
    duelId: 'balticos',
    script: 'Latino',
    roadLineType: 'borda-branca',
    drivingSide: 'Direita',
    domain: '.ee',
    phoneCode: '+372',
    languages: ['Estoniano'],
    currency: 'Euro (€)',
    speedUnit: 'km/h',
    streetWords: ['Tänav', 'Tee', 'Maantee', 'Puiestee'],
    uniqueChars: ['õ', 'ä', 'ö', 'ü'],
    goldenTip:
      'Idioma parecido com Finlandês (õ, ä, ö, ü + palavras -tee / -tänav) + BOLLARD branco com faixa preta inclinada e refletor branco/vermelho + placas direcionais AZUIS.',
    metaPoints: [
      {
        title: 'Estoniano: letras õ, ä, ö, ü (com til no õ!)',
        detail:
          'O estoniano pertence à mesma família do finlandês (não é báltico como letão/lituano!). O caractere "õ" junto com ä, ö, ü é assinatura fortíssima na Europa.',
        level: 'Básico',
      },
      {
        title: 'Bollards e placas parecidos com a Finlândia',
        detail:
          'Bollard branco retangular/cilíndrico com faixa preta e refletor branco; placas de aviso com fundo BRANCO (diferente da Suécia/Finlândia que usam amarelo).',
        level: 'Intermediário',
      },
      {
        title: 'Ruas com "Tee" e "Tänav" + casas de madeira',
        detail:
          'Nomes terminando em -tee (estrada) e -tänav (rua), cercados por florestas planas de bétula e pinheiro.',
        level: 'Básico',
      },
    ],
    clues: {
      roadLines: {
        title: 'Bordas brancas contínuas (ou tracejadas em vias menores)',
        summary: 'Linhas brancas padrão europeu com centro branco.',
        tags: ['borda branca', 'bálticos'],
        svgId: 'road-fi',
      },
      bollards: {
        title: 'CILÍNDRICO (tubo): retângulo na frente + 2 bolinhas atrás',
        summary: 'Diferente da Letônia (chato) e Lituânia (cunha), o bollard estoniano é cilíndrico/tubular com 1 refletor retangular na frente e 2 redondos atrás.',
        tags: ['cilíndrico', '2 bolinhas atrás', 'branco'],
        svgId: 'bollard-no',
      },
      signs: {
        title: 'Aviso branco + Pedestre azul + texto "õ / ä / ö / ü"',
        summary: 'Triângulo de aviso branco; direções principais em placas AZUIS.',
        tags: ['õ', 'tänav', 'tee'],
        svgId: 'sign-cz',
      },
      plates: {
        title: 'Padrão UE branca (faixa azul "EST")',
        summary: 'Placa europeia branca com faixa azul à esquerda.',
        tags: ['ue', 'faixa azul'],
        svgId: 'plate-eu',
      },
      poles: {
        title: 'Postes de madeira e concreto + florestas planas',
        summary: 'Terreno muito plano com pinheiros, bétulas e casas de madeira.',
        tags: ['madeira', 'plano'],
        svgId: 'pole-wood',
      },
      googleCar: {
        title: 'Gen 3 / Gen 4',
        summary: 'Cobertura moderna e limpa em Gen 4 em quase todo o país.',
        tags: ['gen 4'],
        svgId: 'car-gen4',
      },
    },
  },
  {
    code: 'LV',
    isoNumeric: '428',
    name: 'Letônia',
    englishName: 'Latvia',
    flag: '🇱🇻',
    continent: 'Europa',
    hemisphere: 'Norte',
    duelId: 'balticos',
    script: 'Latino',
    roadLineType: 'borda-branca',
    drivingSide: 'Direita',
    domain: '.lv',
    phoneCode: '+371',
    languages: ['Letão'],
    currency: 'Euro (€)',
    speedUnit: 'km/h',
    streetWords: ['Iela', 'Gatve', 'Ceļš', 'Šoseja'],
    uniqueChars: ['ā', 'ē', 'ī', 'ū', 'ķ', 'ļ', 'ņ', 'ģ'],
    goldenTip:
      'MÁCRONS (traço reto em cima das vogais: ā, ē, ī, ū) + cedilhas em consoantes (ķ, ļ, ņ) + palavra "Iela" (rua) + muito comum final em -s nos nomes masculinos.',
    metaPoints: [
      {
        title: 'Traço reto em cima das vogais (ā, ē, ī, ū) = Letônia',
        detail:
          'Entre os três bálticos, apenas a Letônia usa mácons (barrinhas horizontais) em cima de ā, ē, ī, ū, além de vírgulas embaixo de ķ, ļ, ņ.',
        level: 'Básico',
      },
      {
        title: 'Palavra "Iela" + placas de cidade azuis',
        detail:
          'Ruas quase sempre se chamam "Iela" (Lituânia usa "Gatvė", Estônia usa "Tänav").',
        level: 'Básico',
      },
      {
        title: 'Estradas de cascalho bem largas',
        detail:
          'A Letônia tem muitas estradas rurais de terra/cascalho claro cercadas por florestas de bétulas e pinheiros.',
        level: 'Intermediário',
      },
    ],
    clues: {
      roadLines: {
        title: 'Brancas padrão europeu (muitas estradas de terra)',
        summary: 'Rodovias asfaltadas com borda branca; interior com muitas estradas de cascalho.',
        tags: ['borda branca', 'cascalho'],
        svgId: 'road-fi',
      },
      bollards: {
        title: 'PLANO/ACHATADO: retângulo na frente + 2 bolinhas atrás',
        summary: 'Mesmo padrão de refletores da Estônia, mas o poste é fino e plano/levemente curvado (não tubular).',
        tags: ['plano', 'achatado', 'branco'],
        svgId: 'bollard-ru',
      },
      signs: {
        title: 'Aviso branco + letras ā, ē, ī, ū / "Iela"',
        summary: 'Placas azuis de cidade e nomes com barras retas sobre as vogais.',
        tags: ['ā ē ī ū', 'iela'],
        svgId: 'sign-cz',
      },
      plates: {
        title: 'Padrão UE branca (faixa azul "LV")',
        summary: 'Placa europeia branca com faixa azul à esquerda.',
        tags: ['ue', 'faixa azul'],
        svgId: 'plate-eu',
      },
      poles: {
        title: 'Postes de concreto cilíndricos e madeira',
        summary: 'Postes cinzentos ou de madeira ao lado de florestas densas e planas.',
        tags: ['concreto', 'madeira'],
        svgId: 'pole-wood',
      },
      googleCar: {
        title: 'Gen 3 / Gen 4',
        summary: 'Cobertura ampla em Gen 3 e Gen 4.',
        tags: ['gen 4'],
        svgId: 'car-gen4',
      },
    },
  },
  {
    code: 'LT',
    isoNumeric: '440',
    name: 'Lituânia',
    englishName: 'Lithuania',
    flag: '🇱🇹',
    continent: 'Europa',
    hemisphere: 'Norte',
    duelId: 'balticos',
    script: 'Latino',
    roadLineType: 'borda-branca',
    drivingSide: 'Direita',
    domain: '.lt',
    phoneCode: '+370',
    languages: ['Lituano'],
    currency: 'Euro (€)',
    speedUnit: 'km/h',
    streetWords: ['Gatvė', 'g.', 'Prospektas', 'Kelias', 'Alėja'],
    uniqueChars: ['ą', 'ę', 'į', 'ų', 'ė', 'ū', 'š', 'ž', 'č'],
    goldenTip:
      'Letra exclusiva "ė" (E com ponto em cima!) + vogais com ogonek (ą, ę, į, ų) + final -as / -is / -us + palavra "Gatvė (g.)" + bollards brancos com refletor LARANJA/VERMELHO.',
    metaPoints: [
      {
        title: 'Letra "ė" (E com ponto acima) crava Lituânia',
        detail:
          'O "ė" com um ponto em cima é praticamente exclusivo do lituano na Europa. Também usa ą, ę, į, ų (ogonek) e ū.',
        level: 'Básico',
      },
      {
        title: 'Palavra "Gatvė" (abreviada g.) + finais -as/-is/-ė',
        detail:
          'Endereços quase sempre terminam em "g." (Gatvė) e nomes de lugares costumam terminar em -ai, -iai, -as, -ė (ex.: Vilnius, Kaunas, Šiauliai).',
        level: 'Básico',
      },
      {
        title: 'Postes de concreto no estilo polonês/soviético',
        detail:
          'Mais postes de concreto vazados ou em A perto da fronteira sul, além de cruzes de madeira tradicionais nas vilas.',
        level: 'Intermediário',
      },
    ],
    clues: {
      roadLines: {
        title: 'Brancas padrão europeu',
        summary: 'Bordas brancas contínuas e centro branco tracejado.',
        tags: ['borda branca', 'bálticos'],
        svgId: 'road-fi',
      },
      bollards: {
        title: 'Em CUNHA: refletor RETANGULAR na frente E atrás',
        summary: 'Diferenciador clássico nos Bálticos: formato em cunha com refletor retangular nos dois lados (sem as 2 bolinhas atrás de EE/LV).',
        tags: ['cunha', 'retangular frente e verso', 'laranja'],
        svgId: 'bollard-se',
      },
      signs: {
        title: 'Aviso branco + letra "ė" e "Gatvė (g.)"',
        summary: 'Placas de cidade brancas com borda preta fina e abreviação "g." nas ruas.',
        tags: ['ė', 'gatvė', 'ogonek'],
        svgId: 'sign-cz',
      },
      plates: {
        title: 'Padrão UE branca (faixa azul "LT")',
        summary: 'Placa europeia branca com faixa azul à esquerda.',
        tags: ['ue', 'faixa azul'],
        svgId: 'plate-eu',
      },
      poles: {
        title: 'Postes de concreto cilíndricos / em A',
        summary: 'Paisagem agrícola ondulada suave com casas de madeira e concreto.',
        tags: ['concreto'],
        svgId: 'pole-wood',
      },
      googleCar: {
        title: 'Gen 3 / Gen 4',
        summary: 'Cobertura moderna e completa em Gen 4.',
        tags: ['gen 4'],
        svgId: 'car-gen4',
      },
    },
  },

  // ==================== DUELO 14: DACH (DE x AT x CH) ====================
  {
    code: 'DE',
    isoNumeric: '276',
    name: 'Alemanha',
    englishName: 'Germany',
    flag: '🇩🇪',
    continent: 'Europa',
    hemisphere: 'Norte',
    duelId: 'dach',
    script: 'Latino',
    roadLineType: 'borda-branca',
    drivingSide: 'Direita',
    domain: '.de',
    phoneCode: '+49',
    languages: ['Alemão'],
    currency: 'Euro (€)',
    speedUnit: 'km/h',
    streetWords: ['Straße', 'Str.', 'Weg', 'Allee', 'Platz'],
    uniqueChars: ['ß', 'ä', 'ö', 'ü'],
    goldenTip:
      'Letra "ß" (Eszett — NÃO existe na Suíça!) + placas de cidade AMARELAS retangulares + cobertura 2023/2024 em Gen 4 ultra-nítida + bollard branco c/ faixa preta e refletor retangular.',
    metaPoints: [
      {
        title: 'Letra "ß" (Straße) separa da Suíça na hora',
        detail:
          'A Suíça aboliu o "ß" (escreve "Strasse"). Se aparecer "Straße" com ß, é Alemanha ou Áustria!',
        level: 'Básico',
      },
      {
        title: 'Placas amarelas de entrada de cidade + placas direcionais amarelas',
        detail:
          'Na Alemanha, o nome da cidade na entrada vem numa placa AMARELA com borda preta, e estradas federais (Bundesstraße) usam placas amarelas.',
        level: 'Básico',
      },
      {
        title: 'Bollard alemão padrão (Leitpfosten)',
        detail:
          'Poste branco com faixa preta inclinada no topo e UM refletor retangular branco na direita (ou dois pontos redondos na esquerda).',
        level: 'Intermediário',
      },
    ],
    clues: {
      roadLines: {
        title: 'Bordas brancas contínuas padrão',
        summary: 'Asfalto bem conservado com linhas externas brancas contínuas.',
        tags: ['borda branca', 'europa'],
        svgId: 'road-fi',
      },
      bollards: {
        title: 'Branco com faixa preta no topo + refletor vertical',
        summary: 'O clássico Leitpfosten alemão (muito parecido com o austríaco, mas refletor branco/laranja fino).',
        tags: ['faixa preta', 'branco'],
        svgId: 'bollard-no',
      },
      signs: {
        title: 'Placas amarelas de cidade + "Straße (ß)"',
        summary: 'Nome da cidade em placa retangular amarela; autoestradas (Autobahn) em azul.',
        tags: ['ß', 'placa amarela', 'alemão'],
        svgId: 'sign-de',
      },
      plates: {
        title: 'Padrão UE branca (faixa azul "D")',
        summary: 'Placa europeia com faixa azul "D" à esquerda.',
        tags: ['ue', 'faixa azul'],
        svgId: 'plate-eu',
      },
      poles: {
        title: 'Fios subterrâneos (quase sem postes nas cidades)',
        summary: 'Cidades alemãs quase não têm postes de fiação aérea; zonas rurais usam postes de madeira/concreto limpos.',
        tags: ['subterrâneo', 'limpo'],
        svgId: 'pole-wood',
      },
      googleCar: {
        title: 'Gen 4 super nítido (atualização 2023+)',
        summary: 'A Alemanha recebeu cobertura nacional nova em Gen 4 com imagem muito viva e nítida.',
        tags: ['gen 4'],
        svgId: 'car-gen4',
      },
    },
  },
  {
    code: 'AT',
    isoNumeric: '040',
    name: 'Áustria',
    englishName: 'Austria',
    flag: '🇦🇹',
    continent: 'Europa',
    hemisphere: 'Norte',
    duelId: 'dach',
    script: 'Latino',
    roadLineType: 'borda-branca',
    drivingSide: 'Direita',
    domain: '.at',
    phoneCode: '+43',
    languages: ['Alemão'],
    currency: 'Euro (€)',
    speedUnit: 'km/h',
    streetWords: ['Straße', 'Gasse', 'Weg', 'Platz', 'Allee'],
    uniqueChars: ['ß', 'ä', 'ö', 'ü'],
    goldenTip:
      'Bollard branco com FAIXA PRETA e refletor LARANJA/VERMELHO grande + placas de cidade BRANCAS com borda azul + Alpes e casas estilo tirolês + "Gasse" nas ruas.',
    metaPoints: [
      {
        title: 'Placas de cidade brancas com borda AZUL',
        detail:
          'Diferente da Alemanha (placas amarelas), na Áustria a placa de entrada da cidade é BRANCA com borda azul grossa!',
        level: 'Básico',
      },
      {
        title: 'Bollard austríaco vs alemão',
        detail:
          'O bollard da Áustria tem topo preto com um refletor retangular VERMELHO/LARANJA bem visível (na Alemanha é menor/branco).',
        level: 'Básico',
      },
      {
        title: 'Relevo alpino + placas de velocidade com ß',
        detail:
          'Usa "ß" (como a Alemanha), mas com muito mais montanhas alpinas, chalés com varandas de madeira florida e palavras como "Gasse".',
        level: 'Intermediário',
      },
    ],
    clues: {
      roadLines: {
        title: 'Bordas brancas contínuas',
        summary: 'Linhas brancas padrão europeu; muitas estradas sinuosas de montanha.',
        tags: ['borda branca', 'alpes'],
        svgId: 'road-fi',
      },
      bollards: {
        title: 'Branco com topo preto + refletor VERMELHO/LARANJA',
        summary: 'Faixa preta no topo com refletor vermelho bem visível no lado direito.',
        tags: ['topo preto', 'refletor vermelho'],
        svgId: 'bollard-se',
      },
      signs: {
        title: 'Cidade BRANCA c/ borda azul + "Straße / Gasse"',
        summary: 'Placas de entrada de cidade brancas contornadas de azul; setas direcionais brancas.',
        tags: ['borda azul', 'ß', 'gasse'],
        svgId: 'sign-at',
      },
      plates: {
        title: 'Padrão UE branca (faixa azul "A")',
        summary: 'Placa europeia com faixa azul "A" e duas linhas finas vermelhas na borda.',
        tags: ['ue', 'faixa azul'],
        svgId: 'plate-eu',
      },
      poles: {
        title: 'Postes de madeira alpinos + chalés',
        summary: 'Arquitetura alpina com telhados largos e florestas de pinheiros em encostas.',
        tags: ['madeira', 'alpes'],
        svgId: 'pole-wood',
      },
      googleCar: {
        title: 'Gen 3 / Gen 4',
        summary: 'Cobertura moderna e muito limpa em Gen 4.',
        tags: ['gen 4'],
        svgId: 'car-gen4',
      },
    },
  },
  {
    code: 'CH',
    isoNumeric: '756',
    name: 'Suíça',
    englishName: 'Switzerland',
    flag: '🇨🇭',
    continent: 'Europa',
    hemisphere: 'Norte',
    duelId: 'dach',
    script: 'Latino',
    roadLineType: 'borda-branca',
    drivingSide: 'Direita',
    domain: '.ch',
    phoneCode: '+41',
    languages: ['Alemão', 'Francês', 'Italiano', 'Romanche'],
    currency: 'Franco Suíço (CHF)',
    speedUnit: 'km/h',
    streetWords: ['Strasse', 'Rue', 'Via', 'Weg', 'Gasse'],
    goldenTip:
      'CÂMERA BAIXA (lowcam!) na Europa + PLACAS SEM FAIXA AZUL DA UE (com pequeno brasão) + "Strasse" (SEM ß!) + faixas de pedestre AMARELAS.',
    metaPoints: [
      {
        title: 'Lowcam na Europa + faixas de pedestre AMARELAS',
        detail:
          'A Suíça é famosa por duas assinaturas instantâneas: câmera do Street View bem baixa (lowcam) e faixas de pedestre pintadas de AMARELO nas ruas!',
        level: 'Básico',
      },
      {
        title: 'Placas de carro SEM faixa azul da UE',
        detail:
          'A Suíça não faz parte da UE: placas brancas totalmente limpas (dianteira bem curta!) sem barra azul à esquerda.',
        level: 'Básico',
      },
      {
        title: 'Nunca usa "ß" + 3 idiomas por região',
        detail:
          'Escreve sempre "Strasse" com dois s. Norte/Centro falam alemão; Oeste (Genebra/Lausanne) fala francês; Sul (Ticino) fala italiano.',
        level: 'Region Guessing',
      },
    ],
    clues: {
      roadLines: {
        title: 'Brancas + faixas de pedestre AMARELAS',
        summary: 'Bordas brancas (às vezes tracejadas nas laterais) e faixas de pedestre amarelas nas cidades.',
        tags: ['borda branca', 'pedestre amarelo'],
        svgId: 'road-fi',
      },
      bollards: {
        title: 'Branco com faixa preta e refletor retangular',
        summary: 'Bollard parecido com o alemão, geralmente mais fino/arredondado.',
        tags: ['faixa preta', 'branco'],
        svgId: 'bollard-no',
      },
      signs: {
        title: 'Autoestrada VERDE + direções AZUIS (sem "ß")',
        summary: 'Na Suíça, autoestradas são VERDES e estradas principais são AZUIS (o inverso da Alemanha!).',
        tags: ['strasse', 'verde', 'azul'],
        svgId: 'sign-de',
      },
      plates: {
        title: 'Branca SEM faixa azul UE (dianteira curta)',
        summary: 'Placa branca limpa sem barra azul e dianteira bem estreita.',
        tags: ['sem faixa azul', 'placa curta'],
        svgId: 'plate-ru',
      },
      poles: {
        title: 'Postes de madeira/metal limpos + Alpes',
        summary: 'Infraestrutura impecável, hidrantes amarelos e paisagem alpina.',
        tags: ['alpes', 'limpo'],
        svgId: 'pole-wood',
      },
      googleCar: {
        title: 'LOWCAM (câmera baixa)',
        summary: 'Câmera baixa característica com borrão largo no asfalto em quase toda a Suíça.',
        tags: ['lowcam', 'gen 3', 'gen 4'],
        svgId: 'car-jp-low',
        imageUrl: '/images/cars/car-ch-lowcam.jpg',
        imageCaption: 'Perspectiva rebaixada (Lowcam) com borrão largo cobrindo quase toda a faixa na Suíça.',
        imageCredit: 'Plonk It / Google Street View',
      },
    },
  },

  // ==================== DUELO 15: BENELUX (NL x BE x LU) ====================
  {
    code: 'NL',
    isoNumeric: '528',
    name: 'Países Baixos (Holanda)',
    englishName: 'Netherlands',
    flag: '🇳🇱',
    continent: 'Europa',
    hemisphere: 'Norte',
    duelId: 'benelux',
    script: 'Latino',
    roadLineType: 'tracejada-curta',
    drivingSide: 'Direita',
    domain: '.nl',
    phoneCode: '+31',
    languages: ['Holandês'],
    currency: 'Euro (€)',
    speedUnit: 'km/h',
    streetWords: ['Straat', 'Weg', 'Laan', 'Gracht', 'Plein'],
    goldenTip:
      'PLACAS DE CARRO AMARELAS (frente e trás!) + ciclovias de asfalto AVERMELHADO + terreno 100% plano + idioma Holandês (ij, aa, oo, Straat).',
    metaPoints: [
      {
        title: 'Placas amarelas na frente E atrás',
        detail:
          'Quase todo carro nos Países Baixos tem placa AMARELA com faixa azul UE dos dois lados (no Reino Unido só a traseira é amarela).',
        level: 'Básico',
      },
      {
        title: 'Ciclovias vermelhas + paisagem 100% plana',
        detail:
          'Faixas de bicicleta pintadas com asfalto avermelhado/tijolo ao lado das ruas e horizonte completamente plano com canais e moinhos.',
        level: 'Básico',
      },
      {
        title: 'Dígrafo "ij" + placas de rua azuis/brancas',
        detail:
          'Palavras com "ij" (Dijk, Rijksweg, IJssel) e arquitetura de tijolos escuros com grandes janelas entregam a Holanda.',
        level: 'Intermediário',
      },
    ],
    clues: {
      roadLines: {
        title: 'Bordas tracejadas + ciclovias vermelhas',
        summary: 'Estradas locais frequentemente sem linha central e com bordas tracejadas + ciclovia vermelha lateral.',
        tags: ['tracejada', 'ciclovia vermelha'],
        svgId: 'road-se',
      },
      bollards: {
        title: 'Branco com faixa vermelha inclinada / refletor vermelho',
        summary: 'Balizadores brancos baixos com faixa vermelha diagonal ou refletor vermelho/branco.',
        tags: ['vermelho', 'branco'],
        svgId: 'bollard-pl',
      },
      signs: {
        title: 'Placas direcionais AZUIS + Holandês (Straat, Weg)',
        summary: 'Sinalização direcional azul limpa e placas de trânsito bem padronizadas.',
        tags: ['holandês', 'azul', 'ij'],
        svgId: 'sign-de',
      },
      plates: {
        title: 'AMARELAS frente e trás (com faixa azul UE)',
        summary: 'Assinatura visual mais rápida da Holanda (Luxemburgo também usa amarela, mas tem relevo mais ondulado e francês).',
        tags: ['amarela', 'ue'],
        svgId: 'plate-nl',
      },
      poles: {
        title: 'Postes metálicos modernos (raros fios aéreos)',
        summary: 'Fiação subterrânea em quase todo o país e postes de iluminação cinza elegantes.',
        tags: ['subterrâneo', 'plano'],
        svgId: 'pole-wood',
      },
      googleCar: {
        title: 'Gen 4 predominante',
        summary: 'Cobertura excelente e nítida em todo o país.',
        tags: ['gen 4'],
        svgId: 'car-gen4',
      },
    },
  },
  {
    code: 'BE',
    isoNumeric: '056',
    name: 'Bélgica',
    englishName: 'Belgium',
    flag: '🇧🇪',
    continent: 'Europa',
    hemisphere: 'Norte',
    duelId: 'benelux',
    script: 'Latino',
    roadLineType: 'borda-branca',
    drivingSide: 'Direita',
    domain: '.be',
    phoneCode: '+32',
    languages: ['Holandês (Flamengo)', 'Francês', 'Alemão'],
    currency: 'Euro (€)',
    speedUnit: 'km/h',
    streetWords: ['Straat', 'Rue', 'Steenweg', 'Chaussée', 'Avenue'],
    goldenTip:
      'Placas de carro BRANCAS com LETRAS VERMELHAS (efeito rosado no blur!) + postes de luz em "L" altos nas rodovias + mistura de Holandês (norte) e Francês (sul).',
    metaPoints: [
      {
        title: 'Placas brancas com letras vermelhas/bordô',
        detail:
          'A Bélgica é o único país da Europa com placas brancas escritas em VERMELHO escuro — mesmo borradas parecem brancas com mancha rosada.',
        level: 'Básico',
      },
      {
        title: 'Postes de iluminação nas autoestradas + arquitetura de tijolos',
        detail:
          'Rodovias belgas são famosas por serem iluminadas por longas fileiras de postes metálicos curvos ou duplos.',
        level: 'Intermediário',
      },
      {
        title: 'Region Guessing: Flandres (Norte) vs Valônia (Sul)',
        detail:
          'Norte (Flandres: Antuérpia, Gent) fala holandês ("Straat") e é plano; Sul (Valônia: Liège, Namur) fala francês ("Rue") e tem colinas verdes.',
        level: 'Region Guessing',
      },
    ],
    clues: {
      roadLines: {
        title: 'Brancas (ou blocos de concreto nas vias rurais)',
        summary: 'Bordas brancas; várias estradas rurais têm faixas de concreto ou asfalto remendado.',
        tags: ['borda branca', 'europa'],
        svgId: 'road-fi',
      },
      bollards: {
        title: 'Brancos ou laranjas em rodovias',
        summary: 'Balizadores brancos com refletor amarelo/branco ou marcadores amarelos em curvas.',
        tags: ['branco', 'laranja'],
        svgId: 'bollard-es',
      },
      signs: {
        title: 'Bilíngue / Holandês + Francês + placa de pedestre laranja/azul',
        summary: 'Placas de direção azuis ou brancas; Bruxelas tem placas bilíngues (Rue / Straat).',
        tags: ['bilíngue', 'holandês', 'francês'],
        svgId: 'sign-cz',
      },
      plates: {
        title: 'BRANCA com TEXTO VERMELHO (UE "B")',
        summary: 'Diferenciador nº 1 contra Holanda e Luxemburgo (que usam placas amarelas).',
        tags: ['texto vermelho', 'branca', 'ue'],
        svgId: 'plate-be',
      },
      poles: {
        title: 'Postes de concreto estilo "waffle" e iluminação em rodovias',
        summary: 'Postes com retângulos rebaixados semelhantes aos franceses e casas de tijolo escuro.',
        tags: ['tijolo', 'iluminação'],
        svgId: 'pole-wood',
        imageUrl: '/images/poles/pole-fr-waffle.jpg',
        imageCaption: 'Postes de concreto com gomos rebaixados comuns na Bélgica e na França.',
        imageCredit: 'Plonk It / Google Street View',
      },
      googleCar: {
        title: 'Gen 4 predominante',
        summary: 'Cobertura moderna em todo o país.',
        tags: ['gen 4'],
        svgId: 'car-gen4',
      },
    },
  },
  {
    code: 'LU',
    isoNumeric: '442',
    name: 'Luxemburgo',
    englishName: 'Luxembourg',
    flag: '🇱🇺',
    continent: 'Europa',
    hemisphere: 'Norte',
    duelId: 'benelux',
    script: 'Latino',
    roadLineType: 'borda-branca',
    drivingSide: 'Direita',
    domain: '.lu',
    phoneCode: '+352',
    languages: ['Luxemburguês', 'Francês', 'Alemão'],
    currency: 'Euro (€)',
    speedUnit: 'km/h',
    streetWords: ['Rue', 'Strooss', 'Avenue', 'Route'],
    goldenTip:
      'Placas de carro AMARELAS (como na Holanda!), mas com textos em FRANCÊS / LUXEMBURGUÊS ("Rue", "Strooss") e relevo de colinas e florestas (não plano!).',
    metaPoints: [
      {
        title: 'Placa amarela + idioma Francês/Alemão = Luxemburgo',
        detail:
          'Se você vir placas amarelas nos carros (parecendo Holanda), mas os textos estiverem em francês ("Rue", "Sortie") e houver colinas/vales verdes, é Luxemburgo!',
        level: 'Básico',
      },
      {
        title: 'Sufixos de cidades em -ange / -ingen / -bourg',
        detail:
          'Nomes como Esch-sur-Alzette, Differdange, Ettelbruck e palavras em luxemburguês como "Strooss" (rua) confirmam na hora.',
        level: 'Intermediário',
      },
    ],
    clues: {
      roadLines: {
        title: 'Bordas brancas contínuas',
        summary: 'Asfalto muito bem conservado com linhas brancas contínuas.',
        tags: ['borda branca', 'europa'],
        svgId: 'road-fi',
      },
      bollards: {
        title: 'Branco com faixa preta e refletor',
        summary: 'Bollard branco com faixa preta no topo.',
        tags: ['faixa preta', 'branco'],
        svgId: 'bollard-no',
      },
      signs: {
        title: 'Francês ("Rue") + Alemão/Luxemburguês ("Strooss")',
        summary: 'Placas direcionais amarelas ou azuis com textos em francês.',
        tags: ['francês', 'strooss'],
        svgId: 'sign-de',
      },
      plates: {
        title: 'AMARELAS (UE "L")',
        summary: 'Fundo amarelo como na Holanda (mas em relevo montanhoso e ambiente francófono).',
        tags: ['amarela', 'ue'],
        svgId: 'plate-nl',
      },
      poles: {
        title: 'Colinas arborizadas e casas de pedra clara',
        summary: 'Muito mais ondulado e florestado que a Holanda.',
        tags: ['colinas', 'florestas'],
        svgId: 'pole-wood',
      },
      googleCar: {
        title: 'Gen 4 predominante',
        summary: 'Excelente qualidade de imagem em todo o Grão-Ducado.',
        tags: ['gen 4'],
        svgId: 'car-gen4',
      },
    },
  },

  // ==================== DUELO 16: NÓRDICOS ATLÂNTICOS (DK x IS) ====================
  {
    code: 'DK',
    isoNumeric: '208',
    name: 'Dinamarca',
    englishName: 'Denmark',
    flag: '🇩🇰',
    continent: 'Europa',
    hemisphere: 'Norte',
    duelId: 'nordicos-atlanticos',
    script: 'Latino',
    roadLineType: 'tracejada-curta',
    drivingSide: 'Direita',
    domain: '.dk',
    phoneCode: '+45',
    languages: ['Dinamarquês'],
    currency: 'Coroa Dinamarquesa (DKK)',
    speedUnit: 'km/h',
    streetWords: ['Vej', 'Gade', 'Allé', 'Bakke', 'Torv'],
    uniqueChars: ['æ', 'ø', 'å'],
    goldenTip:
      'Mesmo alfabeto da Noruega (æ, ø, å), mas TERRENO PLANO agrícola + casas de tijolo + placas de rua BRANCAS baixinhas + placas comerciais AMARELAS ou branco/amarelo ("papegøjeplader").',
    metaPoints: [
      {
        title: 'Dinamarca vs Noruega: plano vs montanhas',
        detail:
          'Ambas usam æ, ø, å! Mas a Dinamarca é super plana, agrícola, sem linha central amarela e com casas de tijolo ou estuque.',
        level: 'Básico',
      },
      {
        title: 'Bollards amarelos e brancos / placas "Vej" e "Gade"',
        detail:
          'Palavras terminando em -vej (estrada) e -gade (rua) — diferente de -vei / -gate da Noruega. Bollards dinamarqueses têm faixa preta e refletor amarelo.',
        level: 'Básico',
      },
      {
        title: 'Placas comerciais amarelas ou meio-amarelas',
        detail:
          'Vans e carros de trabalho usam placas totalmente amarelas ou metade branca / metade amarela.',
        level: 'Intermediário',
      },
    ],
    clues: {
      roadLines: {
        title: 'Bordas brancas tracejadas (ou sem linha central)',
        summary: 'Traços brancos nas bordas em vias rurais; nunca usa centro amarelo como a Noruega.',
        tags: ['tracejada', 'borda branca'],
        svgId: 'road-se',
      },
      bollards: {
        title: 'Branco com faixa preta e refletor AMARELO',
        summary: 'Bollard branco com faixa preta inclinada e refletor amarelo/laranja.',
        tags: ['faixa preta', 'amarelo'],
        svgId: 'bollard-se',
      },
      signs: {
        title: 'Aviso branco + placas de rua baixas + "Vej / Gade"',
        summary: 'Triângulo de aviso branco; placas direcionais brancas com texto vermelho ou azul.',
        tags: ['ø', 'æ', 'vej'],
        svgId: 'sign-cz',
      },
      plates: {
        title: 'Branca UE ("DK") ou AMARELA/MEIO-AMARELA em vans',
        summary: 'Carros comuns usam placa branca; comerciais usam placa amarela ou bicolor.',
        tags: ['ue', 'amarela'],
        svgId: 'plate-eu',
      },
      poles: {
        title: 'Fiação quase toda subterrânea + campos planos',
        summary: 'Campos cultivados planos, turbinas eólicas e casas de tijolo com telhado inclinado.',
        tags: ['plano', 'tijolo'],
        svgId: 'pole-wood',
      },
      googleCar: {
        title: 'Gen 4 predominante',
        summary: 'Cobertura moderna e nítida em todo o país.',
        tags: ['gen 4'],
        svgId: 'car-gen4',
      },
    },
  },
  {
    code: 'IS',
    isoNumeric: '352',
    name: 'Islândia',
    englishName: 'Iceland',
    flag: '🇮🇸',
    continent: 'Europa',
    hemisphere: 'Norte',
    duelId: 'nordicos-atlanticos',
    script: 'Latino',
    roadLineType: 'borda-branca',
    drivingSide: 'Direita',
    domain: '.is',
    phoneCode: '+354',
    languages: ['Islandês'],
    currency: 'Coroa Islandesa (ISK)',
    speedUnit: 'km/h',
    streetWords: ['Vegur', 'Gata', 'Braut', 'Stígur'],
    uniqueChars: ['þ', 'ð', 'æ', 'ö', 'á', 'é', 'í', 'ó', 'ú', 'ý'],
    goldenTip:
      'BOLLARDS AMARELOS brilhantes na estrada + paisagem vulcânica SEM ÁRVORES + letras exclusivas "þ" e "ð" + placas de aviso AMARELAS.',
    metaPoints: [
      {
        title: 'Bollards AMARELOS brilhantes + paisagem lunar sem árvores',
        detail:
          'A combinação de solo vulcânico escuro, musgo verde/bege, quase zero árvores e bollards totalmente AMARELOS com faixa preta entrega a Islândia em 1 segundo.',
        level: 'Básico',
      },
      {
        title: 'Letras exclusivas "þ" (thorn) e "ð" (eth)',
        detail:
          'O islandês é o único idioma europeu moderno no Street View que usa "þ" e "ð" (ex.: Þingvellir, Norðurland).',
        level: 'Básico',
      },
      {
        title: 'Casas de chapa ondulada colorida',
        detail:
          'Nas cidades e vilarejos, casas revestidas de metal ondulado colorido são super características.',
        level: 'Intermediário',
      },
    ],
    clues: {
      roadLines: {
        title: 'Bordas brancas (ou estradas de cascalho)',
        summary: 'Rodovia Ring Road (Rota 1) com bordas brancas; interior com muitas pistas de cascalho.',
        tags: ['borda branca', 'vulcânico'],
        svgId: 'road-fi',
      },
      bollards: {
        title: 'TOTALMENTE AMARELO com faixa preta',
        summary: 'Postes balizadores finos e amarelos brilhantes — assinatura inconfundível da Islândia.',
        tags: ['amarelo', 'preto'],
        svgId: 'bollard-is',
      },
      signs: {
        title: 'Aviso AMARELO + letras þ e ð',
        summary: 'Triângulos de aviso com fundo amarelo e palavras islandesas com þ, ð, æ, ö.',
        tags: ['þ', 'ð', 'aviso amarelo'],
        svgId: 'sign-pl',
      },
      plates: {
        title: 'Branca limpa com texto AZUL escuro (sem faixa UE)',
        summary: 'Placa branca com letras azuis e pequeno selo colorido no meio (sem faixa azul UE).',
        tags: ['branca', 'texto azul'],
        svgId: 'plate-us',
      },
      poles: {
        title: 'Sem árvores altas + postes baixos de madeira/metal',
        summary: 'Montanhas planas basálticas, cachoeiras, lava e ausência quase total de florestas.',
        tags: ['sem árvores', 'vulcânico'],
        svgId: 'pole-wood',
      },
      googleCar: {
        title: 'Gen 3 / Gen 4',
        summary: 'Cobertura em toda a Ring Road e principais rotas costeiras.',
        tags: ['gen 4'],
        svgId: 'car-gen4',
      },
    },
  },

  // ==================== DUELO 17: BÁLCÃS UE & CENTRO-SUL (HU x RO x HR x SI) ====================
  {
    code: 'HU',
    isoNumeric: '348',
    name: 'Hungria',
    englishName: 'Hungary',
    flag: '🇭🇺',
    continent: 'Europa',
    hemisphere: 'Norte',
    duelId: 'balcas-ue',
    script: 'Latino',
    roadLineType: 'borda-branca',
    drivingSide: 'Direita',
    domain: '.hu',
    phoneCode: '+36',
    languages: ['Húngaro'],
    currency: 'Forint (Ft)',
    speedUnit: 'km/h',
    streetWords: ['Utca', 'Út', 'Tér', 'Körút'],
    uniqueChars: ['ő', 'ű', 'á', 'é', 'í', 'ó', 'ö', 'ú', 'ü'],
    goldenTip:
      'Letras EXCLUSIVAS "ő" e "ű" (dois risquinhos agudos em cima!) + palavra "Utca" (rua) + postes de concreto vazados + placas de direção VERDES.',
    metaPoints: [
      {
        title: 'Acentos duplos "ő" e "ű" são exclusivos do húngaro',
        detail:
          'Se você vir "ő" ou "ű" (com dois tracinhos inclinados, não dois pontos!), é Hungria 100% das vezes.',
        level: 'Básico',
      },
      {
        title: 'Palavra "Utca" + idioma totalmente não-eslavo',
        detail:
          'O húngaro é parente distante do finlandês/estoniano — palavras longas cheias de sz, cs, zs, gy e "Utca" (rua) ou "Út" (estrada).',
        level: 'Básico',
      },
      {
        title: 'Postes de concreto vazados + cobertura de inverno/primavera',
        detail:
          'Postes de concreto com furos retangulares (parecidos com os da Polônia e Romênia), em paisagem bem plana.',
        level: 'Intermediário',
      },
    ],
    clues: {
      roadLines: {
        title: 'Brancas padrão europeu',
        summary: 'Linhas externas brancas contínuas e centro branco.',
        tags: ['borda branca', 'europa'],
        svgId: 'road-fi',
      },
      bollards: {
        title: 'Branco com topo preto inclinado + refletor laranja',
        summary: 'Poste branco com faixa preta inclinada e refletor laranja/vermelho.',
        tags: ['topo preto', 'laranja'],
        svgId: 'bollard-se',
      },
      signs: {
        title: 'Aviso branco + letras ő / ű + "Utca"',
        summary: 'Sinalização com o idioma húngaro inconfundível; placas de rua brancas.',
        tags: ['ő', 'ű', 'utca'],
        svgId: 'sign-cz',
      },
      plates: {
        title: 'Padrão UE branca (faixa azul "H")',
        summary: 'Placa europeia branca com faixa azul à esquerda.',
        tags: ['ue', 'faixa azul'],
        svgId: 'plate-eu',
      },
      poles: {
        title: 'Postes de concreto vazados largos ("holey poles")',
        summary: 'Postes retangulares largos com aberturas grandes no meio (sem a pintura branca romena).',
        tags: ['vazado', 'concreto'],
        svgId: 'pole-pl',
        imageUrl: '/images/poles/pole-hu-holey.jpg',
        imageCaption: 'Poste vazado largo húngaro e poste rural de madeira.',
        imageCredit: 'Plonk It / Google Street View',
      },
      googleCar: {
        title: 'Gen 3 / Gen 4',
        summary: 'Cobertura moderna e extensa em todo o país.',
        tags: ['gen 4'],
        svgId: 'car-gen4',
      },
    },
  },
  {
    code: 'RO',
    isoNumeric: '642',
    name: 'Romênia',
    englishName: 'Romania',
    flag: '🇷🇴',
    continent: 'Europa',
    hemisphere: 'Norte',
    duelId: 'balcas-ue',
    script: 'Latino',
    roadLineType: 'borda-branca',
    drivingSide: 'Direita',
    domain: '.ro',
    phoneCode: '+40',
    languages: ['Romeno'],
    currency: 'Leu (lei)',
    speedUnit: 'km/h',
    streetWords: ['Strada', 'Str.', 'Bulevardul', 'Calea', 'Șoseaua'],
    uniqueChars: ['ă', 'â', 'î', 'ș', 'ț'],
    goldenTip:
      'Postes de concreto vazados com BASE CAIADA DE BRANCO + letras romenas ă, ș, ț + palavra "Strada" (latim!) + muitos Dacia na rua.',
    metaPoints: [
      {
        title: 'Postes vazados com a base pintada de branco',
        detail:
          'A Romênia também usa postes vazados ("holey poles"), mas quase sempre pinta o metro inferior dos postes e das árvores de BRANCO!',
        level: 'Básico',
      },
      {
        title: 'Idioma latino no Leste Europeu (ă, ș, ț + "Strada")',
        detail:
          'O romeno parece uma mistura de italiano/português com letras especiais (ă, ș, ț) — palavras como Strada, Drumul, Județul entregam rápido.',
        level: 'Básico',
      },
      {
        title: 'Poços de água na calçada e portões ornamentados',
        detail:
          'Nas vilas rurais romenas há pequenos poços cobertos na frente das casas e portões metálicos/madeira bem trabalhados.',
        level: 'Intermediário',
      },
    ],
    clues: {
      roadLines: {
        title: 'Brancas padrão europeu',
        summary: 'Linhas brancas nas bordas e centro branco.',
        tags: ['borda branca', 'europa'],
        svgId: 'road-fi',
      },
      bollards: {
        title: 'Marcos quilométricos vermelhos e brancos',
        summary: 'Marcos de concreto baixos com topo vermelho (DJ/DN) e refletores simples.',
        tags: ['vermelho', 'branco'],
        svgId: 'bollard-za',
      },
      signs: {
        title: 'Aviso branco + Romeno (ă, ș, ț, Strada)',
        summary: 'Placas com idioma românico e acentos exclusivos ă, ș, ț.',
        tags: ['ă', 'ș', 'ț', 'strada'],
        svgId: 'sign-cz',
      },
      plates: {
        title: 'Padrão UE branca (faixa azul "RO")',
        summary: 'Placa europeia branca com faixa azul à esquerda.',
        tags: ['ue', 'faixa azul'],
        svgId: 'plate-eu',
      },
      poles: {
        title: 'Postes vazados com BASE PINTADA DE BRANCO',
        summary: 'Postes furados de concreto com a metade inferior caiada de branco (e etiqueta amarela).',
        tags: ['vazado', 'base branca'],
        svgId: 'pole-pl',
        imageUrl: '/images/poles/pole-ro-whitebase.jpg',
        imageCaption: 'Postes vazados romenos com a clássica pintura branca na parte inferior.',
        imageCredit: 'Plonk It / Google Street View',
      },
      googleCar: {
        title: 'Gen 3 / Gen 4',
        summary: 'Cobertura ampla em Gen 3 e Gen 4 (incluindo os Cárpatos).',
        tags: ['gen 4'],
        svgId: 'car-gen4',
      },
    },
  },
  {
    code: 'HR',
    isoNumeric: '191',
    name: 'Croácia',
    englishName: 'Croatia',
    flag: '🇭🇷',
    continent: 'Europa',
    hemisphere: 'Norte',
    duelId: 'balcas-ue',
    script: 'Latino',
    roadLineType: 'borda-branca',
    drivingSide: 'Direita',
    domain: '.hr',
    phoneCode: '+385',
    languages: ['Croata'],
    currency: 'Euro (€)',
    speedUnit: 'km/h',
    streetWords: ['Ulica', 'ul.', 'Cesta', 'Trg', 'Put'],
    uniqueChars: ['č', 'ć', 'đ', 'š', 'ž'],
    goldenTip:
      'Bollard branco com FAIXA VERMELHA horizontal/inclinada e topo preto (parecido com Eslovênia!) + idioma croata ("Ulica", "Trg", letras đ, č, ć) + placas de cidade AMARELAS ou brancas.',
    metaPoints: [
      {
        title: 'Croata: letras č, ć, đ, š, ž + "Ulica" e "Trg"',
        detail:
          'Diferente da Eslovênia (que não usa "ć" nem "đ"), o croata usa muito "ć" (sobrenomes em -ić) e "đ". E nunca usa cirílico como a Sérvia!',
        level: 'Básico',
      },
      {
        title: 'Costa Dálmata rochosa vs Interior da Eslavônia',
        detail:
          'Litoral (Split, Dubrovnik, Ístria) tem calcário branco, ciprestes, mar Adriático azul e casas de pedra; interior leste é plano e agrícola.',
        level: 'Region Guessing',
      },
    ],
    clues: {
      roadLines: {
        title: 'Brancas padrão europeu',
        summary: 'Bordas brancas contínuas e centro branco.',
        tags: ['borda branca', 'europa'],
        svgId: 'road-fi',
      },
      bollards: {
        title: 'Branco com faixa vermelha / topo preto',
        summary: 'Balizador branco com faixa preta inclinada e refletor vermelho.',
        tags: ['vermelho', 'topo preto'],
        svgId: 'bollard-ru',
      },
      signs: {
        title: 'Aviso branco + Croata (č, ć, đ) + placas amarelas de vila',
        summary: 'Nomes de vilarejos frequentemente em placa amarela; autoestradas em verde.',
        tags: ['ć', 'đ', 'ulica'],
        svgId: 'sign-pl',
      },
      plates: {
        title: 'Padrão UE branca (faixa azul "HR")',
        summary: 'Placa europeia com faixa azul "HR" e pequeno brasão xadrez no meio.',
        tags: ['ue', 'faixa azul'],
        svgId: 'plate-eu',
      },
      poles: {
        title: 'Postes de concreto e madeira + pedra calcária',
        summary: 'No litoral, muros de pedra branca e telhados de telha terracota.',
        tags: ['concreto', 'calcário'],
        svgId: 'pole-wood',
      },
      googleCar: {
        title: 'Gen 3 / Gen 4',
        summary: 'Cobertura excelente em toda a costa e interior.',
        tags: ['gen 4'],
        svgId: 'car-gen4',
      },
    },
  },
  {
    code: 'SI',
    isoNumeric: '705',
    name: 'Eslovênia',
    englishName: 'Slovenia',
    flag: '🇸🇮',
    continent: 'Europa',
    hemisphere: 'Norte',
    duelId: 'balcas-ue',
    script: 'Latino',
    roadLineType: 'borda-branca',
    drivingSide: 'Direita',
    domain: '.si',
    phoneCode: '+386',
    languages: ['Esloveno'],
    currency: 'Euro (€)',
    speedUnit: 'km/h',
    streetWords: ['Ulica', 'Cesta', 'Pot', 'Trg'],
    uniqueChars: ['č', 'š', 'ž'],
    goldenTip:
      'Bollard branco com FAIXA VERMELHA + letras č, š, ž (SEM ć e SEM đ da Croácia!) + paisagem alpina muito verde com celeiros tradicionais (Kozolec).',
    metaPoints: [
      {
        title: 'Eslovênia vs Croácia: sem "ć" e sem "đ"',
        detail:
          'O esloveno usa apenas č, š, ž (não usa ć nem đ como o croata). Além disso, placas de nome de cidade são AMARELAS com borda preta grossa.',
        level: 'Básico',
      },
      {
        title: 'Paisagem alpina + "Kozolec" (secadores de feno)',
        detail:
          'Terreno muito mais montanhoso e verde (Alpes Julianos) com estruturas de madeira para secar feno nos campos.',
        level: 'Intermediário',
      },
    ],
    clues: {
      roadLines: {
        title: 'Brancas padrão europeu',
        summary: 'Linhas brancas bem cuidadas nas bordas e centro.',
        tags: ['borda branca', 'alpes'],
        svgId: 'road-fi',
      },
      bollards: {
        title: 'Branco com faixa vermelha e topo preto',
        summary: 'Bollard parecido com o croata/austríaco.',
        tags: ['vermelho', 'topo preto'],
        svgId: 'bollard-ru',
      },
      signs: {
        title: 'Cidade AMARELA + Esloveno (č, š, ž sem ć/đ)',
        summary: 'Placas amarelas de cidade e palavra "Cesta" (estrada) muito comum.',
        tags: ['cesta', 'placa amarela'],
        svgId: 'sign-pl',
      },
      plates: {
        title: 'Padrão UE branca (faixa azul "SLO")',
        summary: 'Placa europeia branca com faixa azul e borda verde fina em volta da placa.',
        tags: ['ue', 'faixa azul'],
        svgId: 'plate-eu',
      },
      poles: {
        title: 'Postes de madeira/concreto + Alpes verdes',
        summary: 'Muitas colinas e montanhas alpinas muito limpas e organizadas.',
        tags: ['alpes', 'madeira'],
        svgId: 'pole-wood',
      },
      googleCar: {
        title: 'Gen 3 / Gen 4',
        summary: 'Cobertura nítida em todo o país.',
        tags: ['gen 4'],
        svgId: 'car-gen4',
      },
    },
  },

  // ==================== DUELO 18: BÁLCÃS OCIDENTAIS & GRÉCIA (GR x AL x ME x MK) ====================
  {
    code: 'GR',
    isoNumeric: '300',
    name: 'Grécia',
    englishName: 'Greece',
    flag: '🇬🇷',
    continent: 'Europa',
    hemisphere: 'Norte',
    duelId: 'balcas-sul-grecia',
    script: 'Grego',
    roadLineType: 'borda-branca',
    drivingSide: 'Direita',
    domain: '.gr',
    phoneCode: '+30',
    languages: ['Grego'],
    currency: 'Euro (€)',
    speedUnit: 'km/h',
    streetWords: ['Οδός', 'Λεωφόρος', 'Πλατεία'],
    uniqueChars: ['Ω', 'Σ', 'Δ', 'Π', 'Λ', 'Θ'],
    goldenTip:
      'ALFABETO GREGO (Ω, Σ, Δ, Π, Λ — inconfundível!) + placas direcionais AZUIS bilíngues (Grego em amarelo/branco) + postes de madeira escuros + oliveiras e solo seco.',
    metaPoints: [
      {
        title: 'Alfabeto Grego resolve em meio segundo',
        detail:
          'Único país no GeoGuessr com alfabeto grego (Οδός, Αθήνα, Σ, Δ, Ω, Λ). Muitas placas rodoviárias são azuis com texto grego em amarelo e inglês em branco.',
        level: 'Básico',
      },
      {
        title: 'Toldos de varanda e caixas d’água nos terraços',
        detail:
          'Prédios urbanos brancos/bege com varandas cheias de toldos de lona e aquecedores solares/caixas d’água no teto.',
        level: 'Intermediário',
      },
    ],
    clues: {
      roadLines: {
        title: 'Brancas (ou centro amarelo em trechos)',
        summary: 'Bordas brancas; rodovias maiores bem sinalizadas, estradas rurais de montanha mais simples.',
        tags: ['borda branca', 'mediterrâneo'],
        svgId: 'road-fi',
      },
      bollards: {
        title: 'Postes simples / placas chevron pretas e amarelas',
        summary: 'Poucos bollards padronizados; curvas marcadas com chevrons amarelos/pretos.',
        tags: ['amarelo', 'simples'],
        svgId: 'bollard-za',
      },
      signs: {
        title: 'ALFABETO GREGO + placas azuis (texto amarelo + branco)',
        summary: 'Placas bilíngues grego/inglês com letras gregas em amarelo.',
        tags: ['grego', 'azul'],
        svgId: 'sign-gr',
      },
      plates: {
        title: 'Padrão UE branca (faixa azul "GR")',
        summary: 'Placa europeia branca com faixa azul à esquerda.',
        tags: ['ue', 'faixa azul'],
        svgId: 'plate-eu',
      },
      poles: {
        title: 'Postes de madeira escuros + oliveiras',
        summary: 'Postes de madeira marrom e paisagem mediterrânea seca com montanhas ao fundo.',
        tags: ['madeira', 'mediterrâneo'],
        svgId: 'pole-wood',
      },
      googleCar: {
        title: 'Gen 3 / Gen 4',
        summary: 'Cobertura extensa no continente e nas ilhas (Creta, Rodes, etc.).',
        tags: ['gen 4'],
        svgId: 'car-gen4',
      },
    },
  },
  {
    code: 'AL',
    isoNumeric: '008',
    name: 'Albânia',
    englishName: 'Albania',
    flag: '🇦🇱',
    continent: 'Europa',
    hemisphere: 'Norte',
    duelId: 'balcas-sul-grecia',
    script: 'Latino',
    roadLineType: 'borda-branca',
    drivingSide: 'Direita',
    domain: '.al',
    phoneCode: '+355',
    languages: ['Albanês'],
    currency: 'Lek (ALL)',
    speedUnit: 'km/h',
    streetWords: ['Rruga', 'Bulevardi', 'Sheshi'],
    uniqueChars: ['ë', 'ç'],
    goldenTip:
      'RIFT NO CÉU (rasgo no céu da câmera em Gen 3!) + idioma Albanês ("Rruga", muitas letras "ë", "ç", "xh") + placas de carro com DUPLA FAIXA AZUL (como Itália!) + muitos Mercedes antigos.',
    metaPoints: [
      {
        title: 'Rift no céu (rasgo azul/cinza no céu)',
        detail:
          'Boa parte da cobertura da Albânia (junto com Montenegro) tem uma falha de costura no céu (um pequeno rasgo/mancha) no Street View Gen 3!',
        level: 'Básico',
      },
      {
        title: 'Idioma Albanês: "Rruga" + letras ë, ç, xh, sh',
        detail:
          'O albanês não se parece com nenhum idioma eslavo nem latino vizinho — palavras como Rruga (rua), Shqipëria, Lavazh (lava-jato) entregam na hora.',
        level: 'Básico',
      },
      {
        title: 'Placas com dupla faixa azul + caixas d’água pretas no teto',
        detail:
          'Placas modernas têm faixa azul dos dois lados (parecidas com as italianas, mas mais largas); caixas d’água pretas nos telhados são super comuns.',
        level: 'Intermediário',
      },
    ],
    clues: {
      roadLines: {
        title: 'Brancas padrão europeu',
        summary: 'Linhas brancas nas bordas e centro branco.',
        tags: ['borda branca', 'bálcãs'],
        svgId: 'road-fi',
      },
      bollards: {
        title: 'Marcos simples / guard-rails',
        summary: 'Poucos bollards; estradas montanhosas com muretas simples.',
        tags: ['simples'],
        svgId: 'bollard-ru',
      },
      signs: {
        title: 'Albanês ("Rruga", "Lavazh", "ë") + aviso branco',
        summary: 'Palavras albanesas cheias de ë, ç, xh, q e placas azuis de cidade.',
        tags: ['rruga', 'ë', 'rift'],
        svgId: 'sign-cz',
      },
      plates: {
        title: 'DUPLA faixa azul (esquerda e direita, "AL")',
        summary: 'Muito semelhante à placa italiana moderna, mas no meio de texto albanês.',
        tags: ['dupla faixa azul', 'al'],
        svgId: 'plate-it',
      },
      poles: {
        title: 'Postes de concreto cilíndricos + montanhas áridas',
        summary: 'Muitas construções inacabadas de tijolo e caixas d’água pretas nos telhados.',
        tags: ['concreto', 'montanhas'],
        svgId: 'pole-wood',
      },
      googleCar: {
        title: 'Gen 3 com RIFT NO CÉU',
        summary: 'Olhando para o céu, frequentemente aparece o famoso rasgo de costura da câmera.',
        tags: ['rift no céu', 'gen 3'],
        svgId: 'car-gen3',
        imageUrl: '/images/cars/car-balkan-rift.jpg',
        imageCaption: 'Famosa falha de costura no céu (Sky Rift) compartilhada por Albânia e Montenegro em Gen 3.',
        imageCredit: 'Plonk It / Google Street View',
      },
    },
  },
  {
    code: 'ME',
    isoNumeric: '499',
    name: 'Montenegro',
    englishName: 'Montenegro',
    flag: '🇲🇪',
    continent: 'Europa',
    hemisphere: 'Norte',
    duelId: 'balcas-sul-grecia',
    script: 'Latino',
    roadLineType: 'borda-branca',
    drivingSide: 'Direita',
    domain: '.me',
    phoneCode: '+382',
    languages: ['Montenegrino (Sérvio/Croata)'],
    currency: 'Euro (€)',
    speedUnit: 'km/h',
    streetWords: ['Ulica', 'Bulevar', 'Put', 'Trg'],
    uniqueChars: ['č', 'ć', 'đ', 'š', 'ž'],
    goldenTip:
      'RIFT NO CÉU (como na Albânia!), mas com idioma ESLAVO ("Ulica", "Crna Gora" — SEM o "Rruga" albanês) + placa de carro branca com faixa azul estreita e brasão vermelho + montanhas calcárias dramáticas.',
    metaPoints: [
      {
        title: 'Rift no céu + idioma Eslavo = Montenegro',
        detail:
          'Albânia e Montenegro compartilham o rasgo no céu (Gen 3) e paisagem montanhosa balcânica — mas se o texto for eslavo (Ulica, Put, sobrenomes em -ić) em vez de albanês (Rruga), é Montenegro!',
        level: 'Básico',
      },
      {
        title: 'Montanhas calcárias escuras e fiordes do Adriático',
        detail:
          'Baía de Kotor e interior bem rochoso com estradas estreitas encravadas na montanha e muitos túneis curtos.',
        level: 'Intermediário',
      },
    ],
    clues: {
      roadLines: {
        title: 'Brancas padrão europeu',
        summary: 'Bordas brancas em estradas estreitas de montanha.',
        tags: ['borda branca', 'bálcãs'],
        svgId: 'road-fi',
      },
      bollards: {
        title: 'Brancos simples ou marcos de pedra',
        summary: 'Balizadores brancos retos com refletor pequeno ou muretas de pedra.',
        tags: ['branco', 'pedra'],
        svgId: 'bollard-ru',
      },
      signs: {
        title: 'Aviso branco + Eslavo latino ("Ulica / Put")',
        summary: 'Idioma eslavo em alfabeto latino (raramente cirílico) e placas amarelas de cidade.',
        tags: ['ulica', 'rift', 'eslavo'],
        svgId: 'sign-pl',
      },
      plates: {
        title: 'Branca c/ faixa azul estreita "MNE" (sem estrelas UE)',
        summary: 'Faixa azul estreita à esquerda com letras MNE e brasão circular vermelho no meio.',
        tags: ['faixa azul', 'mne'],
        svgId: 'plate-eu',
      },
      poles: {
        title: 'Postes de concreto/madeira + montanhas rochosas',
        summary: 'Vegetação mediterrânea misturada com penhascos calcários altos.',
        tags: ['montanhas', 'concreto'],
        svgId: 'pole-wood',
      },
      googleCar: {
        title: 'Gen 3 com RIFT NO CÉU',
        summary: 'Mesma falha de costura no céu presente na Albânia (sem o texto albanês).',
        tags: ['rift no céu', 'gen 3'],
        svgId: 'car-gen3',
        imageUrl: '/images/cars/car-balkan-rift.jpg',
        imageCaption: 'Rasgo característico no céu (Sky Rift) na cobertura Gen 3 de Montenegro e Albânia.',
        imageCredit: 'Plonk It / Google Street View',
      },
    },
  },
  {
    code: 'MK',
    isoNumeric: '807',
    name: 'Macedônia do Norte',
    englishName: 'North Macedonia',
    flag: '🇲🇰',
    continent: 'Europa',
    hemisphere: 'Norte',
    duelId: 'balcas-sul-grecia',
    script: 'Cirílico',
    roadLineType: 'borda-branca',
    drivingSide: 'Direita',
    domain: '.mk',
    phoneCode: '+389',
    languages: ['Macedônio', 'Albanês'],
    currency: 'Dinar Macedônio (MKD)',
    speedUnit: 'km/h',
    streetWords: ['Улица', 'Булевар', 'Пат'],
    uniqueChars: ['ѓ', 'ќ', 'ѕ', 'ј', 'љ', 'њ'],
    goldenTip:
      'CIRÍLICO com letras exclusivas "ѓ", "ќ", "ѕ" + placas de cidade/direção AMARELAS bilíngues (Cirílico + Latino) + SEM antena no Google Car + placa "NMK/MK" com selo vermelho.',
    metaPoints: [
      {
        title: 'Cirílico Macedônio (ѓ, ќ, ѕ) + placas amarelas',
        detail:
          'O macedônio usa cirílico parecido com o sérvio, mas tem as letras exclusivas ѓ, ќ e ѕ (que parece um "S"). Placas direcionais são frequentemente amarelas.',
        level: 'Básico',
      },
      {
        title: 'Google Car sem antena + placa com quadradinho vermelho',
        detail:
          'Diferente de Rússia/Ucrânia, não tem antena longa; as placas têm faixa azul estreita "NMK" ou "MK" à esquerda e um selo vermelho quadrado no meio.',
        level: 'Intermediário',
      },
    ],
    clues: {
      roadLines: {
        title: 'Brancas padrão europeu',
        summary: 'Bordas brancas e centro branco.',
        tags: ['borda branca', 'cirílico'],
        svgId: 'road-fi',
      },
      bollards: {
        title: 'Brancos simples ou pretos/brancos',
        summary: 'Balizadores brancos retos com refletor pequeno.',
        tags: ['branco'],
        svgId: 'bollard-ru',
      },
      signs: {
        title: 'Placas AMARELAS bilíngues (Cirílico ѓ/ќ + Latino)',
        summary: 'Nomes de cidades em fundo amarelo em cirílico e latino.',
        tags: ['cirílico', 'ѓ', 'placa amarela'],
        svgId: 'sign-pl',
      },
      plates: {
        title: 'Branca com faixa azul estreita "NMK/MK" + selo vermelho',
        summary: 'Sem estrelas da UE; pequeno quadrado vermelho logo após os dois primeiros caracteres.',
        tags: ['faixa azul', 'selo vermelho'],
        svgId: 'plate-eu',
      },
      poles: {
        title: 'Postes de concreto + vales secos e montanhas',
        summary: 'Terreno montanhoso e ensolarado nos Bálcãs centrais.',
        tags: ['concreto', 'montanhas'],
        svgId: 'pole-wood',
      },
      googleCar: {
        title: 'Gen 3 sem antena',
        summary: 'Cobertura em Gen 3 em Escópia e principais rodovias.',
        tags: ['sem antena', 'gen 3'],
        svgId: 'car-gen3',
      },
    },
  },
];
