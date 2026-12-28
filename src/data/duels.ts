import { Duel } from '../types/geo';
import { EXTRA_DUELS } from './duelsExtra';
import { AFRICA_ASIA_DUELS } from './duelsAfricaAsia';
import { GLOBAL_REST_DUELS } from './duelsGlobalRest';
import { ISLANDS_DUELS } from './duelsIslands';

const BASE_DUELS: Duel[] = [
  {
    id: 'sul-mao-inglesa',
    title: 'África do Sul × Austrália × Nova Zelândia',
    subtitle: 'Hemisfério Sul • Mão Inglesa',
    badge: 'Clássico #1',
    countries: ['ZA', 'AU', 'NZ'],
    whyConfusing:
      'Todos dirigem na mão esquerda, ficam no Hemisfério Sul (sol ao norte), usam inglês nas placas e compartilham paisagens de campo e áreas secas muito parecidas.',
    quickRule:
      'Linha externa AMARELA → África do Sul. Linha branca + velocidade RETANGULAR ou GIVE WAY preto → Austrália. Linha branca + velocidade REDONDA + GIVE WAY vermelho ou bollard com faixa vermelha grossa → Nova Zelândia.',
    comparisonRows: [
      {
        label: 'Linha externa da estrada',
        category: 'roadLines',
        values: {
          ZA: { text: 'AMARELA contínua (quase sempre)', highlight: true, svgId: 'road-za' },
          AU: { text: 'Branca contínua', svgId: 'road-au' },
          NZ: { text: 'Branca contínua (centro pode ser amarelo)', svgId: 'road-nz' },
        },
      },
      {
        label: 'Placa "Dê a Preferência"',
        category: 'signs',
        values: {
          ZA: { text: 'Triângulo SEM texto', highlight: true, svgId: 'sign-za' },
          AU: { text: 'GIVE WAY em PRETO', highlight: true, svgId: 'sign-au' },
          NZ: { text: 'GIVE WAY em VERMELHO', highlight: true, svgId: 'sign-nz' },
        },
      },
      {
        label: 'Placa de Velocidade',
        category: 'signs',
        values: {
          ZA: { text: 'Redonda (borda vermelha)' },
          AU: { text: 'RETANGULAR branca c/ círculo vermelho', highlight: true },
          NZ: { text: 'Redonda (borda vermelha)' },
        },
      },
      {
        label: 'Bollards (Balizadores)',
        category: 'bollards',
        values: {
          ZA: { text: 'Pouco padronizados / faixas amarelas', svgId: 'bollard-za' },
          AU: {
            text: 'Branco fino + pequeno refletor vermelho/branco',
            highlight: true,
            svgId: 'bollard-au',
            imageUrl: '/images/bollards/bollard-au.jpg',
            imageCaption: 'Bollard achatado australiano com refletor vermelho na frente e prata no verso.',
          },
          NZ: {
            text: 'Branco + FAIXA VERMELHA LARGA em volta',
            highlight: true,
            svgId: 'bollard-nz',
            imageUrl: '/images/bollards/bollard-nz.jpg',
            imageCaption: 'Bollard neozelandês cilíndrico com faixa vermelha larga no topo.',
          },
        },
      },
      {
        label: 'Idioma e Placas de Rua',
        values: {
          ZA: { text: 'Africâner (Straat, Weg) • Rodovias N / R / M' },
          AU: { text: 'Inglês • Eucaliptos e postes Stobie (SA)' },
          NZ: { text: 'Nomes em Maori • Placas de rua verdes' },
        },
      },
    ],
    eliminatorClues: [
      {
        id: 'za-yellow-edge',
        label: 'Linha externa amarela contínua',
        category: 'roadLines',
        matches: ['ZA'],
        explanation: 'Entre esses três, só a África do Sul usa linha externa amarela como padrão.',
      },
      {
        id: 'aunz-white-edge',
        label: 'Linha externa branca',
        category: 'roadLines',
        matches: ['AU', 'NZ'],
        explanation: 'Elimina a África do Sul — sobra Austrália ou Nova Zelândia.',
      },
      {
        id: 'au-rect-speed',
        label: 'Placa de velocidade retangular branca',
        category: 'signs',
        matches: ['AU'],
        explanation: 'Apenas a Austrália usa a placa retangular branca envolvendo o círculo vermelho.',
      },
      {
        id: 'au-black-gw',
        label: 'GIVE WAY escrito em preto',
        category: 'signs',
        matches: ['AU'],
        explanation: 'Austrália usa letras pretas no GIVE WAY.',
      },
      {
        id: 'nz-red-gw',
        label: 'GIVE WAY escrito em vermelho',
        category: 'signs',
        matches: ['NZ'],
        explanation: 'Nova Zelândia usa letras vermelhas no GIVE WAY.',
      },
      {
        id: 'za-blank-gw',
        label: 'Triângulo de preferência sem texto',
        category: 'signs',
        matches: ['ZA'],
        explanation: 'Padrão SADC usado na África do Sul.',
      },
      {
        id: 'nz-thick-bollard',
        label: 'Bollard branco com faixa vermelha larga',
        category: 'bollards',
        matches: ['NZ'],
        explanation: 'A faixa vermelha grossa que envolve o poste é assinatura da Nova Zelândia.',
      },
      {
        id: 'au-thin-bollard',
        label: 'Bollard fino com refletor pequeno',
        category: 'bollards',
        matches: ['AU'],
        explanation: 'Bollards achatados com pequeno refletor retangular são da Austrália.',
      },
    ],
  },
  {
    id: 'america-latina',
    title: 'Brasil × Colômbia × México',
    subtitle: 'América Latina • Rodovias e Postes',
    badge: 'Clássico #2',
    countries: ['BR', 'CO', 'MX'],
    whyConfusing:
      'Clima tropical/subtropical parecido, mesmas linhas de estrada (centro amarelo + borda branca), placas de aviso em losango amarelo e arquitetura urbana semelhante.',
    quickRule:
      'Português ou COSTAS PRETAS nas placas → Brasil. Placa de carro AMARELA ou CRUZETA atrás da placa → Colômbia. Placa escrita "ALTO" ou poste OCTOGONAL → México.',
    comparisonRows: [
      {
        label: 'Placa de Parada',
        category: 'signs',
        values: {
          BR: { text: 'PARE (Português)', svgId: 'sign-br' },
          CO: { text: 'PARE (Espanhol)', svgId: 'sign-co' },
          MX: { text: 'ALTO (BR e CO usam PARE)', highlight: true, svgId: 'sign-mx' },
        },
      },
      {
        label: 'Placa Veicular',
        category: 'plates',
        values: {
          BR: { text: 'Mercosul (faixa azul no topo) ou cinza', svgId: 'plate-br' },
          CO: { text: 'AMARELA (quase todos os carros!)', highlight: true, svgId: 'plate-co' },
          MX: { text: 'Branca c/ faixa colorida por estado', svgId: 'plate-mx' },
        },
      },
      {
        label: 'Postes e Verso das Placas',
        category: 'poles',
        values: {
          BR: {
            text: 'Poste "escada" vazado + COSTAS PRETAS',
            highlight: true,
            svgId: 'pole-br',
            imageUrl: '/images/poles/pole-br-ladder.jpg',
            imageCaption: 'Poste brasileiro de concreto vazado ("escada").',
          },
          CO: {
            text: 'CRUZETA metálica atrás das placas',
            highlight: true,
            svgId: 'pole-co',
            imageUrl: '/images/poles/pole-co-cross.jpg',
            imageCaption: 'Cruzeta metálica ("Colombian Cross") atrás da placa na Colômbia.',
          },
          MX: {
            text: 'Poste de concreto OCTOGONAL',
            highlight: true,
            svgId: 'pole-mx',
            imageUrl: '/images/poles/pole-mx-octo.jpg',
            imageCaption: 'Poste octogonal (8 faces) típico do México.',
          },
        },
      },
      {
        label: 'Endereços e Idioma',
        values: {
          BR: { text: 'Português (ç, ã, õ) • Rua / Avenida' },
          CO: { text: 'Espanhol • Calle e Carrera (Cll / Cra)' },
          MX: { text: 'Espanhol • Calle / Carretera / Colonia' },
        },
      },
    ],
    eliminatorClues: [
      {
        id: 'br-black-back',
        label: 'Costas pretas atrás das placas de trânsito',
        category: 'poles',
        matches: ['BR'],
        explanation: 'O verso pintado de preto é marca registrada do Brasil na América Latina.',
      },
      {
        id: 'br-ladder-pole',
        label: 'Poste de concreto vazado ("escada")',
        category: 'poles',
        matches: ['BR'],
        explanation: 'Postes retangulares com furos em escada são típicos do Brasil.',
      },
      {
        id: 'co-yellow-plate',
        label: 'Carros particulares com placa amarela',
        category: 'plates',
        matches: ['CO'],
        explanation: 'A frota particular de placa amarela crava a Colômbia instantaneamente.',
      },
      {
        id: 'co-cross',
        label: 'Cruzeta metálica atrás da placa de trânsito',
        category: 'poles',
        matches: ['CO'],
        explanation: 'A "Colombian Cross" é um dos metas mais confiáveis do jogo.',
      },
      {
        id: 'mx-alto',
        label: 'Placa de parada escrita "ALTO"',
        category: 'signs',
        matches: ['MX'],
        explanation: 'Brasil e Colômbia usam PARE; México usa ALTO.',
      },
      {
        id: 'mx-octagonal',
        label: 'Postes de concreto octogonais (8 lados)',
        category: 'poles',
        matches: ['MX'],
        explanation: 'Postes octogonais são assinatura clássica do México.',
      },
      {
        id: 'es-lang',
        label: 'Textos em Espanhol',
        category: 'signs',
        matches: ['CO', 'MX'],
        explanation: 'Elimina o Brasil — sobra Colômbia ou México.',
      },
    ],
  },
  {
    id: 'america-norte',
    title: 'Estados Unidos × Canadá',
    subtitle: 'América do Norte • Estradas e Unidades',
    badge: 'Clássico #3',
    countries: ['US', 'CA'],
    whyConfusing:
      'Mesmo padrão de asfalto (centro amarelo + borda branca), mesmos carros, idioma inglês, arquitetura suburbana e postes de madeira praticamente idênticos.',
    quickRule:
      'Placa escrita "SPEED LIMIT" (mph) → EUA. Placa escrita "MAXIMUM" (km/h) ou francês ("ARRÊT") → Canadá.',
    comparisonRows: [
      {
        label: 'Placa de Velocidade',
        category: 'signs',
        values: {
          US: { text: '"SPEED LIMIT" (em mph: 25, 35, 55, 65)', highlight: true, svgId: 'sign-us' },
          CA: { text: '"MAXIMUM" (em km/h: 50, 80, 100)', highlight: true, svgId: 'sign-ca' },
        },
      },
      {
        label: 'Sistema de Medidas',
        values: {
          US: { text: 'Milhas (mi / mph) e pés (ft)', highlight: true },
          CA: { text: 'Quilômetros (km / km/h) e metros', highlight: true },
        },
      },
      {
        label: 'Idioma / Placa de Parada',
        values: {
          US: { text: 'Inglês • STOP' },
          CA: { text: 'Inglês e Francês • STOP ou ARRÊT (Quebec)', highlight: true },
        },
      },
      {
        label: 'Escudos de Rodovia',
        values: {
          US: { text: 'Interstate (azul/vermelho) e US Route' },
          CA: { text: 'Trans-Canada (folha de bordo verde) e escudos provinciais' },
        },
      },
    ],
    eliminatorClues: [
      {
        id: 'us-speed-limit',
        label: 'Placa escrita "SPEED LIMIT"',
        category: 'signs',
        matches: ['US'],
        explanation: 'Os EUA sempre escrevem SPEED LIMIT na placa de velocidade.',
      },
      {
        id: 'ca-maximum',
        label: 'Placa escrita "MAXIMUM"',
        category: 'signs',
        matches: ['CA'],
        explanation: 'O Canadá usa MAXIMUM (em km/h).',
      },
      {
        id: 'ca-french',
        label: 'Textos em Francês ou placa "ARRÊT"',
        category: 'signs',
        matches: ['CA'],
        explanation: 'Francês oficial indica Canadá (Quebec ou New Brunswick).',
      },
      {
        id: 'us-mph',
        label: 'Distâncias em milhas (mi / miles)',
        category: 'signs',
        matches: ['US'],
        explanation: 'Os EUA usam sistema imperial; Canadá usa sistema métrico.',
      },
    ],
  },
  {
    id: 'nordicos',
    title: 'Suécia × Noruega × Finlândia',
    subtitle: 'Países Nórdicos • Linhas e Alfabeto',
    badge: 'Clássico #4',
    countries: ['SE', 'NO', 'FI'],
    whyConfusing:
      'Florestas de pinheiros e bétulas muito parecidas, casas de madeira, placas europeias com faixa azul e clima frio semelhante.',
    quickRule:
      'Linha central AMARELA + aviso BRANCO → Noruega. Borda branca TRACEJADA CURTA + aviso AMARELO → Suécia. Borda branca CONTÍNUA + finlandês (-tie/-katu) + 5 listras no pedestre → Finlândia.',
    comparisonRows: [
      {
        label: 'Linhas da Estrada',
        category: 'roadLines',
        values: {
          SE: { text: 'Borda branca TRACEJADA CURTA', highlight: true, svgId: 'road-se' },
          NO: { text: 'Centro AMARELO + borda longa', highlight: true, svgId: 'road-no' },
          FI: { text: 'Borda branca CONTÍNUA + centro branco', highlight: true, svgId: 'road-fi' },
        },
      },
      {
        label: 'Fundo das Placas de Aviso',
        category: 'signs',
        values: {
          SE: { text: 'AMARELO (pedestre 4 listras)', svgId: 'sign-se' },
          NO: { text: 'BRANCO (único do trio!)', highlight: true, svgId: 'sign-no' },
          FI: { text: 'AMARELO (pedestre 5 listras)', svgId: 'sign-fi' },
        },
      },
      {
        label: 'Letras e Palavras de Rua',
        values: {
          SE: { text: 'å, ä, ö • Gata / Väg', highlight: true },
          NO: { text: 'å, æ, ø • Gate / Vei', highlight: true },
          FI: { text: 'ä, ö + letras duplas (aa, kk) • Tie / Katu', highlight: true },
        },
      },
      {
        label: 'Placas de Carro',
        category: 'plates',
        values: {
          SE: { text: 'Branca UE (faixa azul S)', svgId: 'plate-eu' },
          NO: { text: 'Branca (N) ou VERDE em vans', highlight: true, svgId: 'plate-no' },
          FI: { text: 'Branca UE (faixa azul FIN)', svgId: 'plate-eu' },
        },
      },
    ],
    eliminatorClues: [
      {
        id: 'se-short-dash',
        label: 'Linha externa branca tracejada curta',
        category: 'roadLines',
        matches: ['SE'],
        explanation: 'Os traços curtos na borda são a assinatura da Suécia.',
      },
      {
        id: 'no-yellow-center',
        label: 'Linha central amarela',
        category: 'roadLines',
        matches: ['NO'],
        explanation: 'Só a Noruega usa linha central amarela entre esses três.',
      },
      {
        id: 'fi-solid-white',
        label: 'Linha externa branca contínua (sem centro amarelo)',
        category: 'roadLines',
        matches: ['FI'],
        explanation: 'Padrão clássico das rodovias da Finlândia.',
      },
      {
        id: 'no-white-warn',
        label: 'Triângulo de aviso com fundo branco',
        category: 'signs',
        matches: ['NO'],
        explanation: 'Suécia e Finlândia usam fundo amarelo; Noruega usa branco.',
      },
      {
        id: 'sefi-yellow-warn',
        label: 'Triângulo de aviso com fundo amarelo',
        category: 'signs',
        matches: ['SE', 'FI'],
        explanation: 'Elimina a Noruega — sobra Suécia ou Finlândia.',
      },
      {
        id: 'no-green-plate',
        label: 'Van / carro comercial com placa verde',
        category: 'plates',
        matches: ['NO'],
        explanation: 'Placas verdes em veículos comerciais de 2 lugares são exclusivas da Noruega.',
      },
      {
        id: 'fi-5-stripes',
        label: 'Placa de pedestre com 5 listras ou palavras -tie / -katu',
        category: 'signs',
        matches: ['FI'],
        explanation: '5 listras na placa de pedestre e sufixos -tie/-katu cravam a Finlândia.',
      },
    ],
  },
  {
    id: 'leste-europeu',
    title: 'Polônia × Tchéquia × Eslováquia',
    subtitle: 'Europa Central • Bollards e Idiomas Eslavos',
    badge: 'Clássico #5',
    countries: ['PL', 'CZ', 'SK'],
    whyConfusing:
      'Países vizinhos da União Europeia, arquitetura centro-europeia e idiomas eslavos muito próximos, todos usando linhas de estrada brancas.',
    quickRule:
      'Bollard com FAIXA VERMELHA (sem preto) + aviso AMARELO + "ł" → Polônia. Bollard com topo preto e 2 refletores laranjas + aviso BRANCO → Tchéquia (ř, ě, ů, Kč, Ulice) ou Eslováquia (ľ, ô, €, Ulica).',
    comparisonRows: [
      {
        label: 'Bollards (Balizadores)',
        category: 'bollards',
        values: {
          PL: {
            text: 'Branco com FAIXA VERMELHA (sem preto)',
            highlight: true,
            svgId: 'bollard-pl',
            imageUrl: '/images/bollards/bollard-pl.jpg',
            imageCaption: 'Bollard polonês com faixa vermelha inclinada (sem preto).',
          },
          CZ: {
            text: 'Faixa preta + 2 REFLETORES LARANJAS',
            highlight: true,
            svgId: 'bollard-czsk',
            imageUrl: '/images/bollards/bollard-cz.jpg',
            imageCaption: 'Bollard tcheco/eslovaco com dois refletores laranjas empilhados.',
          },
          SK: {
            text: 'Faixa preta + 2 REFLETORES LARANJAS',
            highlight: true,
            svgId: 'bollard-czsk',
            imageUrl: '/images/bollards/bollard-cz.jpg',
            imageCaption: 'Bollard eslovaco/tcheco com dois refletores laranjas empilhados.',
          },
        },
      },
      {
        label: 'Fundo das Placas de Aviso',
        category: 'signs',
        values: {
          PL: { text: 'AMARELO (exclusivo do trio!)', highlight: true, svgId: 'sign-pl' },
          CZ: { text: 'BRANCO', svgId: 'sign-cz' },
          SK: { text: 'BRANCO', svgId: 'sign-sk' },
        },
      },
      {
        label: 'Letras Exclusivas e "Rua"',
        values: {
          PL: { text: 'ł, ż, ś, ą, ę • Ulica / ul.', highlight: true },
          CZ: { text: 'ř, ě, ů • Ulice (com E)', highlight: true },
          SK: { text: 'ľ, ô, ä • Ulica (com A)', highlight: true },
        },
      },
      {
        label: 'Moeda e Postes',
        values: {
          PL: { text: 'Złoty (zł) • Postes de concreto vazados', highlight: true },
          CZ: { text: 'Coroa Tcheca (Kč) • Placas de rua vermelhas' },
          SK: { text: 'Euro (€) • Placas de rua brancas c/ borda vermelha', highlight: true },
        },
      },
    ],
    eliminatorClues: [
      {
        id: 'pl-red-bollard',
        label: 'Bollard branco com faixa vermelha (sem preto)',
        category: 'bollards',
        matches: ['PL'],
        explanation: 'Assinatura visual da Polônia nesse trio.',
      },
      {
        id: 'czsk-orange-bollard',
        label: 'Bollard com topo preto e 2 refletores laranjas',
        category: 'bollards',
        matches: ['CZ', 'SK'],
        explanation: 'Elimina a Polônia — sobra Tchéquia ou Eslováquia.',
      },
      {
        id: 'pl-yellow-warn',
        label: 'Placas de aviso com fundo amarelo',
        category: 'signs',
        matches: ['PL'],
        explanation: 'Entre os três, apenas a Polônia usa triângulos de aviso amarelos.',
      },
      {
        id: 'cz-chars',
        label: 'Letras ř, ě, ů ou moeda Kč ou "Ulice"',
        category: 'signs',
        matches: ['CZ'],
        explanation: 'Marcadores exclusivos da República Tcheca.',
      },
      {
        id: 'sk-chars',
        label: 'Letras ľ, ô, ä ou moeda Euro (€)',
        category: 'signs',
        matches: ['SK'],
        explanation: 'Apenas a Eslováquia usa o Euro (€) entre os três países.',
      },
      {
        id: 'pl-holey',
        label: 'Postes de concreto vazados (com furos)',
        category: 'poles',
        matches: ['PL'],
        explanation: 'Os "holey poles" poloneses são extremamente comuns em todo o país.',
      },
    ],
  },
  {
    id: 'asia-oriental',
    title: 'Japão × Coreia do Sul × Taiwan',
    subtitle: 'Ásia Oriental • Alfabetos, Postes e Mão de Direção',
    badge: 'Clássico #6',
    countries: ['JP', 'KR', 'TW'],
    whyConfusing:
      'Cidades densas com muitos fios aéreos, caracteres asiáticos nas fachadas, montanhas verdes ao fundo e sinalização urbana vertical muito semelhante.',
    quickRule:
      'Mão ESQUERDA + Hiragana (の, あ) + lowcam → Japão. Círculos (ㅇ) no texto + mão direita → Coreia do Sul. Chinês puro + postes listrados DIAGONAIS até o chão → Taiwan.',
    comparisonRows: [
      {
        label: 'Mão de Direção',
        category: 'roadLines',
        values: {
          JP: { text: 'ESQUERDA (único do trio!)', highlight: true },
          KR: { text: 'Direita' },
          TW: { text: 'Direita' },
        },
      },
      {
        label: 'Escrita nas Placas',
        category: 'signs',
        values: {
          JP: { text: 'Hiragana/Katakana + Kanji (止まれ)', highlight: true, svgId: 'sign-jp' },
          KR: { text: 'Hangul (muitos círculos ㅇ)', highlight: true, svgId: 'sign-kr' },
          TW: { text: 'Chinês Tradicional puro (sem Kana)', highlight: true },
        },
      },
      {
        label: 'Postes de Energia',
        category: 'poles',
        values: {
          JP: {
            text: 'Placas verticais amarelas/pretas',
            svgId: 'pole-wood',
            imageUrl: '/images/poles/pole-jp-vertical.jpg',
            imageCaption: 'Placas refletivas verticais e pinos laterais nos postes do Japão.',
          },
          KR: {
            text: 'Faixas diagonais ACIMA da base',
            svgId: 'pole-wood',
            imageUrl: '/images/poles/pole-kr-diagonal.jpg',
            imageCaption: 'Faixa amarela/preta sul-coreana parando acima do chão.',
          },
          TW: {
            text: 'Faixas DIAGONAIS até o chão!',
            highlight: true,
            svgId: 'pole-tw',
            imageUrl: '/images/poles/pole-tw-stripes.jpg',
            imageCaption: 'Pintura diagonal amarela e preta descendo até encostar no chão em Taiwan.',
          },
        },
      },
      {
        label: 'Google Car e Placas',
        category: 'googleCar',
        values: {
          JP: {
            text: 'Lowcam (câmera baixa) + kei cars amarelas',
            svgId: 'car-jp-low',
            imageUrl: '/images/cars/car-jp-lowcam.jpg',
            imageCaption: 'Lowcam característica do Japão com faixa branca larga e detalhe da antena.',
          },
          KR: { text: 'Cobertura urbana Gen 3 + placas azuis de rua' },
          TW: { text: 'Gen 4 nítido + placas curtas brancas' },
        },
      },
    ],
    eliminatorClues: [
      {
        id: 'jp-left',
        label: 'Carros na mão esquerda',
        category: 'roadLines',
        matches: ['JP'],
        explanation: 'Entre esses três, apenas o Japão dirige na esquerda.',
      },
      {
        id: 'krtw-right',
        label: 'Carros na mão direita',
        category: 'roadLines',
        matches: ['KR', 'TW'],
        explanation: 'Elimina o Japão — sobra Coreia do Sul ou Taiwan.',
      },
      {
        id: 'jp-kana',
        label: 'Caracteres curvos simples (の, あ) ou placa 止まれ',
        category: 'signs',
        matches: ['JP'],
        explanation: 'Hiragana e a placa triangular 止まれ são exclusivos do Japão.',
      },
      {
        id: 'kr-hangul',
        label: 'Alfabeto com círculos (ㅇ) e blocos Hangul',
        category: 'signs',
        matches: ['KR'],
        explanation: 'Círculos simétricos cravam Coreia do Sul.',
      },
      {
        id: 'tw-stripes',
        label: 'Postes com faixas diagonais pretas/amarelas até o chão',
        category: 'poles',
        matches: ['TW'],
        explanation: 'Os famosos postes listrados até a base são assinatura de Taiwan.',
      },
      {
        id: 'jp-kei-yellow',
        label: 'Carros compactos com placa amarela brilhante',
        category: 'plates',
        matches: ['JP'],
        explanation: 'Kei cars de placa amarela são típicos do Japão.',
      },
    ],
  },
  {
    id: 'sudeste-asiatico',
    title: 'Tailândia × Indonésia × Malásia × Camboja',
    subtitle: 'Sudeste Asiático • Escritas, Placas Pretas e Postes',
    badge: 'Clássico #7',
    countries: ['TH', 'ID', 'MY', 'KH'],
    whyConfusing:
      'Vegetação tropical com palmeiras, muitas motocicletas, fiação elétrica densa e arquitetura comercial semelhante.',
    quickRule:
      'Mão DIREITA + Khmer → Camboja. Tailandês (bolinhas) + poste quadrado furado → Tailândia. Latino + placa preta 3 blocos → Indonésia. Latino + placa preta 2 blocos + etiqueta preta no poste → Malásia.',
    comparisonRows: [
      {
        label: 'Mão de Direção',
        category: 'roadLines',
        values: {
          TH: { text: 'Esquerda' },
          ID: { text: 'Esquerda' },
          MY: { text: 'Esquerda (centro branco duplo)', svgId: 'road-my' },
          KH: { text: 'DIREITA (único do quarteto!)', highlight: true },
        },
      },
      {
        label: 'Escrita nas Placas',
        values: {
          TH: { text: 'Tailandês (bolinhas nas pontas)', highlight: true },
          ID: { text: 'Latino ("Jalan / Toko / Warung")' },
          MY: { text: 'Latino ("Jalan") + Chinês/Inglês' },
          KH: { text: 'Khmer (coroas no topo)', highlight: true },
        },
      },
      {
        label: 'Placas de Carro',
        category: 'plates',
        values: {
          TH: { text: 'Brancas limpas' },
          ID: { text: 'PRETAS com 3 blocos brancos', highlight: true, svgId: 'plate-id' },
          MY: { text: 'PRETAS com 2 blocos brancos', highlight: true, svgId: 'plate-my' },
          KH: { text: 'Brancas com texto azul' },
        },
      },
      {
        label: 'Postes de Energia',
        category: 'poles',
        values: {
          TH: {
            text: 'QUADRADOS de concreto com furos',
            highlight: true,
            svgId: 'pole-th',
            imageUrl: '/images/poles/pole-th-square.jpg',
            imageCaption: 'Poste quadrado de concreto com fileira de furos na Tailândia.',
          },
          ID: { text: 'Metálicos finos sem etiqueta preta' },
          MY: {
            text: 'ETIQUETA PRETA c/ código branco',
            highlight: true,
            svgId: 'pole-my',
            imageUrl: '/images/poles/pole-my-sticker.jpg',
            imageCaption: 'Etiqueta preta com código branco nos postes da Malásia.',
          },
          KH: { text: 'Concreto simples fino' },
        },
      },
    ],
    eliminatorClues: [
      {
        id: 'kh-right',
        label: 'Carros na mão direita',
        category: 'roadLines',
        matches: ['KH'],
        explanation: 'Apenas o Camboja dirige na direita entre os quatro.',
      },
      {
        id: 'th-script',
        label: 'Escrita tailandesa (letras com bolinhas nas pontas)',
        category: 'signs',
        matches: ['TH'],
        explanation: 'Escrita tailandesa sem espaços crava a Tailândia.',
      },
      {
        id: 'th-square-pole',
        label: 'Postes quadrados de concreto com furos no meio',
        category: 'poles',
        matches: ['TH'],
        explanation: 'Assinatura elétrica clássica da Tailândia.',
      },
      {
        id: 'idmy-latin',
        label: 'Escrita latina com "Jalan"',
        category: 'signs',
        matches: ['ID', 'MY'],
        explanation: 'Elimina Tailândia e Camboja — sobra Indonésia ou Malásia.',
      },
      {
        id: 'id-3blocks',
        label: 'Placa preta com 3 blocos brancos / telhados de telha laranja',
        category: 'plates',
        matches: ['ID'],
        explanation: '3 blocos na placa preta e telhas cerâmicas entregam a Indonésia.',
      },
      {
        id: 'my-sticker',
        label: 'Etiqueta preta com código branco no poste + centro branco duplo',
        category: 'poles',
        matches: ['MY'],
        explanation: 'Etiquetas pretas nos postes e faixas duplas brancas no centro são da Malásia.',
      },
    ],
  },
  {
    id: 'europa-ocidental',
    title: 'Portugal × Espanha × França × Itália',
    subtitle: 'Europa Latina • Placas, Bollards e Pedestres',
    badge: 'Clássico #8',
    countries: ['PT', 'ES', 'FR', 'IT'],
    whyConfusing:
      'Clima mediterrâneo/atlântico parecido, línguas românicas próximas, arquitetura de pedra e telha cerâmica e placas europeias com faixa azul.',
    quickRule:
      'Faixa AMARELA direita na placa + Português → Portugal. Pedestre 8 listras + Espanhol → Espanha. Bollard cilíndrico c/ anel vermelho → França. Placa dianteira CURTA c/ dupla faixa azul + "Via" → Itália.',
    comparisonRows: [
      {
        label: 'Placas de Carro',
        category: 'plates',
        values: {
          PT: { text: 'Faixa azul à esq. + AMARELA à dir.', highlight: true, svgId: 'plate-pt' },
          ES: { text: 'Faixa azul UE só à esquerda (E)', svgId: 'plate-eu' },
          FR: { text: 'Dupla faixa azul (comprida na frente)', svgId: 'plate-it' },
          IT: { text: 'Dupla faixa azul + DIANTEIRA CURTA', highlight: true, svgId: 'plate-it' },
        },
      },
      {
        label: 'Bollards (Balizadores)',
        category: 'bollards',
        values: {
          PT: { text: 'Branco com topo preto inclinado' },
          ES: {
            text: 'Refletor amarelo (frente) + 2 bolinhas (verso)',
            svgId: 'bollard-es',
            imageUrl: '/images/bollards/bollard-es.jpg',
            imageCaption: 'Bollard espanhol com refletor amarelo na frente e 2 bolinhas brancas atrás.',
          },
          FR: {
            text: 'CILÍNDRICO branco com anel vermelho',
            highlight: true,
            svgId: 'bollard-fr',
            imageUrl: '/images/bollards/bollard-fr.jpg',
            imageCaption: 'Bollard cilíndrico francês com topo pontudo e anel vermelho.',
          },
          IT: {
            text: 'Branco com capuz preto no topo + refletor vertical',
            highlight: true,
            svgId: 'bollard-it',
            imageUrl: '/images/bollards/bollard-it.jpg',
            imageCaption: 'Bollard italiano com topo totalmente preto e refletor vermelho/branco.',
          },
        },
      },
      {
        label: 'Palavras de Rua e Idioma',
        values: {
          PT: { text: 'Rua / Estrada • ç, ã, õ', highlight: true },
          ES: { text: 'Calle / Carretera / Carrer • ñ (pedestre 8 listras)', highlight: true, svgId: 'sign-es' },
          FR: { text: 'Rue / Chemin / Avenue • D-roads' },
          IT: { text: 'Via / Piazza / Strada • Autostrada verde' },
        },
      },
    ],
    eliminatorClues: [
      {
        id: 'pt-yellow-plate',
        label: 'Placa de carro com faixa amarela no lado direito',
        category: 'plates',
        matches: ['PT'],
        explanation: 'A barra amarela à direita entrega Portugal na hora.',
      },
      {
        id: 'es-8stripes',
        label: 'Placa de pedestre com 8 listras ou texto em Espanhol/Catalão',
        category: 'signs',
        matches: ['ES'],
        explanation: '8 listras na placa azul de pedestre são padrão da Espanha.',
      },
      {
        id: 'fr-cyl-bollard',
        label: 'Bollard cilíndrico branco com anel vermelho',
        category: 'bollards',
        matches: ['FR'],
        explanation: 'O bollard cilíndrico com faixa vermelha é inconfundível da França.',
      },
      {
        id: 'it-short-front',
        label: 'Placa dianteira curta com dupla faixa azul + ruas "Via"',
        category: 'plates',
        matches: ['IT'],
        explanation: 'Placa frontal pequena com azul dos dois lados e "Via" cravam Itália.',
      },
    ],
  },
  {
    id: 'cirilico-leste',
    title: 'Rússia × Ucrânia × Bulgária × Sérvia',
    subtitle: 'Mundo Cirílico • Google Car, Letras e UE',
    badge: 'Clássico #9',
    countries: ['RU', 'UA', 'BG', 'RS'],
    whyConfusing:
      'Todos usam alfabeto cirílico nas placas, têm arquitetura pós-soviética/balcânica parecida e compartilham sinais de trânsito no estilo europeu.',
    quickRule:
      'CARRO VERMELHO ou ї/є/і → Ucrânia. Placa com faixa azul da UE (BG) + inverno seco → Bulgária. Mistura de Cirílico + Latino + sem antena → Sérvia. Placa branca sem azul + antena longa + ы/э → Rússia.',
    comparisonRows: [
      {
        label: 'Google Car',
        category: 'googleCar',
        values: {
          RU: { text: 'Antena longa preta (sem carro vermelho)', highlight: true, svgId: 'car-antenna' },
          UA: {
            text: 'CARRO VERMELHO + antena longa!',
            highlight: true,
            svgId: 'car-ua-red',
            imageUrl: '/images/cars/car-ua-red.jpg',
            imageCaption: 'Google Car vermelho clássico da cobertura Gen 3 na Ucrânia.',
          },
          BG: { text: 'Sem antena longa (cobertura de inverno)' },
          RS: { text: 'Sem antena visível em boa parte', highlight: true },
        },
      },
      {
        label: 'Placas de Carro',
        category: 'plates',
        values: {
          RU: { text: 'Branca SEM faixa azul', highlight: true, svgId: 'plate-ru' },
          UA: { text: 'Faixa azul/amarela à esquerda', highlight: true, svgId: 'plate-ua' },
          BG: { text: 'Faixa azul oficial da UE (BG)', highlight: true, svgId: 'plate-eu' },
          RS: { text: 'Faixa azul estreita SRB (sem estrelas UE)', svgId: 'plate-eu' },
        },
      },
      {
        label: 'Letras Diagnósticas',
        values: {
          RU: { text: 'ы, э, ё • Улица' },
          UA: { text: 'ї, є, і, ґ • Вулиця', highlight: true },
          BG: { text: 'ъ frequente • БЪЛГАРИЯ' },
          RS: { text: 'ђ, ћ, љ, њ, ј + mistura com Latino', highlight: true },
        },
      },
    ],
    eliminatorClues: [
      {
        id: 'ua-red-car',
        label: 'Google Car vermelho ao olhar para baixo',
        category: 'googleCar',
        matches: ['UA'],
        explanation: 'O carro vermelho com antena longa crava a Ucrânia imediatamente.',
      },
      {
        id: 'ua-letters',
        label: 'Letras ї, є ou і no texto cirílico',
        category: 'signs',
        matches: ['UA'],
        explanation: 'Essas letras não existem no russo, búlgaro ou sérvio.',
      },
      {
        id: 'bg-eu-plate',
        label: 'Placa de carro com faixa azul oficial da UE + árvores de inverno',
        category: 'plates',
        matches: ['BG'],
        explanation: 'Apenas a Bulgária faz parte da União Europeia nesse grupo.',
      },
      {
        id: 'rs-mix',
        label: 'Placas em Cirílico misturadas com Latino (ou letras ђ, ћ, љ, њ)',
        category: 'signs',
        matches: ['RS'],
        explanation: 'O uso oficial dos dois alfabetos aponta direto para a Sérvia.',
      },
      {
        id: 'ru-no-blue',
        label: 'Placa branca sem faixa azul + antena longa + ы / э',
        category: 'plates',
        matches: ['RU'],
        explanation: 'Ausência de faixa azul e letras ы/э entregam a Rússia.',
      },
    ],
  },
  {
    id: 'ilhas-britanicas',
    title: 'Reino Unido × Irlanda',
    subtitle: 'Ilhas Britânicas • Placas, Linhas e Velocidade',
    badge: 'Clássico #10',
    isIslandDuel: true,
    countries: ['GB', 'IE'],
    whyConfusing:
      'Mão esquerda, língua inglesa nas placas, campos verdes com muros de pedra e casas de tijolo ou estuque quase idênticas.',
    quickRule:
      'Placa TRASEIRA AMARELA + velocidade em MPH + borda branca → Reino Unido. Placas BRANCAS frente/trás + borda AMARELA TRACEJADA + km/h + Gaélico itálico → Irlanda.',
    comparisonRows: [
      {
        label: 'Placas Veiculares',
        category: 'plates',
        values: {
          GB: { text: 'Dianteira branca + TRASEIRA AMARELA', highlight: true, svgId: 'plate-gb' },
          IE: { text: 'BRANCAS frente e trás (UE IRL)', highlight: true, svgId: 'plate-eu' },
        },
      },
      {
        label: 'Linhas de Estrada',
        category: 'roadLines',
        values: {
          GB: { text: 'Bordas BRANCAS', svgId: 'road-au' },
          IE: { text: 'Bordas AMARELAS TRACEJADAS', highlight: true, svgId: 'road-ie' },
        },
      },
      {
        label: 'Velocidade e Sinalização',
        category: 'signs',
        values: {
          GB: { text: 'MPH (sem escrever km/h) • Só inglês', highlight: true, svgId: 'sign-gb' },
          IE: { text: 'KM/H + Gaélico em itálico + losango amarelo', highlight: true, svgId: 'sign-ie' },
        },
      },
    ],
    eliminatorClues: [
      {
        id: 'gb-yellow-rear',
        label: 'Carros com placa traseira amarela',
        category: 'plates',
        matches: ['GB'],
        explanation: 'Pista instantânea e 100% confiável para o Reino Unido.',
      },
      {
        id: 'ie-yellow-dash',
        label: 'Linha externa amarela tracejada na estrada',
        category: 'roadLines',
        matches: ['IE'],
        explanation: 'Apenas a Irlanda usa linhas externas amarelas tracejadas nas Ilhas Britânicas.',
      },
      {
        id: 'ie-bilingual',
        label: 'Placa bilíngue com texto em itálico no topo ou velocidade em km/h',
        category: 'signs',
        matches: ['IE'],
        explanation: 'Gaélico em itálico + sistema métrico (km/h) cravam a Irlanda.',
      },
      {
        id: 'gb-mph',
        label: 'Placas de velocidade em mph (30, 40, 60) sem texto km/h',
        category: 'signs',
        matches: ['GB'],
        explanation: 'O Reino Unido usa milhas por hora.',
      },
    ],
  },
];

export const DUELS: Duel[] = [
  ...BASE_DUELS,
  ...EXTRA_DUELS,
  ...AFRICA_ASIA_DUELS,
  ...GLOBAL_REST_DUELS,
  ...ISLANDS_DUELS,
];
