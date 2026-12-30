import { Duel } from '../types/geo';

export const EXTRA_DUELS: Duel[] = [
  {
    id: 'cone-sul',
    title: 'Uruguai × Argentina × Chile × Paraguai',
    subtitle: 'Cone Sul & Mercosul • Carro, Caminhonete, Linhas e Placas',
    badge: 'Clássico #11',
    countries: ['UY', 'AR', 'CL', 'PY'],
    whyConfusing:
      'Vizinhos sul-americanos de língua espanhola, placas Mercosul em parte da frota e paisagens que se misturam entre pampa, campos agrícolas e interior.',
    quickRule:
      'CAMINHONETE (pickup Gen 4) + terra vermelha + poste escada em espanhol → Paraguai. CARRO BRANCO + linhas 100% brancas + Andes a leste → Chile. CARRO PRETO + ponto no meio da placa → Argentina. CARRO PRETO + linha central TRIPLA + poste tridente → Uruguai.',
    comparisonRows: [
      {
        label: 'Linhas de Estrada',
        category: 'roadLines',
        values: {
          UY: { text: 'Linha central TRIPLA (amarelo/branco)', highlight: true, svgId: 'road-latam' },
          AR: { text: 'Centro AMARELO + bordas brancas', svgId: 'road-latam' },
          CL: { text: 'TUDO BRANCO (ou tudo amarelo, nunca misto!)', highlight: true, svgId: 'road-au' },
          PY: { text: 'Centro AMARELO + terra vermelha nas margens', svgId: 'road-latam' },
        },
      },
      {
        label: 'Placas de Carro',
        category: 'plates',
        values: {
          UY: { text: 'Brancas limpas ou Mercosul (sem ponto)', svgId: 'plate-br' },
          AR: { text: 'PRETA com ponto claro no centro (ou Mercosul)', highlight: true, svgId: 'plate-ar' },
          CL: { text: 'Brancas limpas (4 letras + 2 números)', svgId: 'plate-nz' },
          PY: { text: 'Mercosul ou branca c/ detalhe vermelho • Gs.', svgId: 'plate-br' },
        },
      },
      {
        label: 'Google Car & Postes',
        category: 'googleCar',
        values: {
          UY: {
            text: 'Carro PRETO (Gen 3) • Poste tridente',
            svgId: 'car-gen3',
            imageUrl: '/images/cars/car-ar-black.jpg',
            imageCaption: 'Borda do Google Car preto Gen 3 usado no Uruguai e na Argentina.',
          },
          AR: {
            text: 'Carro PRETO (Gen 3) • Pampa/Patagônia',
            svgId: 'car-gen3',
            imageUrl: '/images/cars/car-ar-black.jpg',
            imageCaption: 'Traseira do Google Car preto Gen 3 na Argentina.',
          },
          CL: { text: 'Carro BRANCO • Andes sempre a leste', highlight: true, svgId: 'car-gen4' },
          PY: {
            text: 'CAMINHONETE c/ stubby (Gen 4) + poste escada!',
            highlight: true,
            svgId: 'car-pickup',
          },
        },
      },
    ],
    eliminatorClues: [
      {
        id: 'py-pickup-redsoil',
        label: 'Caminhonete (pickup) em Gen 4 + terra vermelha / poste escada + Espanhol ("Gs.")',
        category: 'googleCar',
        matches: ['PY'],
        explanation: 'Pickup Gen 4 com antena curta em paisagem de terra vermelha falando espanhol crava o Paraguai.',
      },
      {
        id: 'cl-white-center',
        label: 'Linha central branca + Google Car branco',
        category: 'roadLines',
        matches: ['CL'],
        explanation: 'No grupo, o Chile usa linha central branca e carro branco.',
      },
      {
        id: 'aruy-black-car',
        label: 'Google Car preto ao olhar para baixo (Gen 3)',
        category: 'googleCar',
        matches: ['AR', 'UY'],
        explanation: 'Elimina Chile e Paraguai — sobra Argentina ou Uruguai.',
      },
      {
        id: 'ar-dot-plate',
        label: 'Placa de carro escura com ponto claro no meio',
        category: 'plates',
        matches: ['AR'],
        explanation: 'Assinatura clássica da placa argentina antiga.',
      },
      {
        id: 'uy-clean-plate',
        label: 'Placa branca limpa ou Mercosul sem ponto central + poste tridente',
        category: 'plates',
        matches: ['UY'],
        explanation: 'Sem o ponto central argentino e com postes em tridente aponta para o Uruguai.',
      },
    ],
  },
  {
    id: 'andinos',
    title: 'Peru × Equador × Bolívia',
    subtitle: 'Países Andinos • Mastros, Antena e Moeda',
    badge: 'Clássico #12',
    countries: ['PE', 'EC', 'BO'],
    whyConfusing:
      'Cordilheira dos Andes, língua espanhola, casas de tijolo aparente, táxis coloridos e vegetação andina muito próxima.',
    quickRule:
      'Mastro e guard-rail LISTRADOS preto/branco + "Jr." → Peru. CAMINHONETE (Gen 4) / carro branco c/ stubby + guard-rail duplo + Dólar ($) → Equador. Gen 3 carro branco + postes tortos + tijolo vermelho → Bolívia.',
    comparisonRows: [
      {
        label: 'Mastros & Placas de Trânsito',
        category: 'signs',
        values: {
          PE: {
            text: 'Mastro LISTRADO preto e branco + "Jr."',
            highlight: true,
            svgId: 'sign-pe',
            imageUrl: '/images/poles/pole-pe-striped.jpg',
            imageCaption: 'Mastro de placa pintado em listras pretas e brancas no Peru.',
          },
          EC: {
            text: 'Poste cilíndrico / escada + escudos "E-xx"',
            svgId: 'sign-co',
            imageUrl: '/images/poles/pole-ec-concrete.jpg',
            imageCaption: 'Postes equatorianos de concreto sem as listras do Peru.',
          },
          BO: { text: 'Mastro comum + muros políticos pintados', svgId: 'sign-co' },
        },
      },
      {
        label: 'Placas de Carro & Moeda',
        category: 'plates',
        values: {
          PE: { text: 'Brancas (táxis amarelas) • Sol (S/)', svgId: 'plate-mx' },
          EC: { text: 'Brancas (táxis/ônibus LARANJAS) • Dólar ($)', highlight: true, svgId: 'plate-ec' },
          BO: { text: 'Brancas c/ texto AZUL • Boliviano (Bs)', highlight: true, svgId: 'plate-us' },
        },
      },
      {
        label: 'Google Car',
        category: 'googleCar',
        values: {
          PE: { text: 'Gen 3 (preto ou branco) / Gen 4', svgId: 'car-gen3' },
          EC: {
            text: 'CAMINHONETE (Gen 4) ou carro branco c/ stubby',
            highlight: true,
            svgId: 'car-pickup',
            imageUrl: '/images/cars/car-ec-pickup.jpg',
            imageCaption: 'Caminhonete branca com trilhos pretos na caçamba na cobertura Gen 4 do Equador.',
          },
          BO: { text: 'Só Gen 3 (carro branco) + postes tortos', svgId: 'car-gen3' },
        },
      },
    ],
    eliminatorClues: [
      {
        id: 'pe-striped-pole',
        label: 'Poste da placa ou guard-rail listrado preto e branco',
        category: 'signs',
        matches: ['PE'],
        explanation: 'Pista quase infalível do Peru nos Andes.',
      },
      {
        id: 'pe-jiron',
        label: 'Endereços escritos "Jirón" ou "Jr."',
        category: 'signs',
        matches: ['PE'],
        explanation: 'Apenas o Peru usa Jirón para nome de ruas.',
      },
      {
        id: 'ec-stubby-dollar',
        label: 'Caminhonete (Gen 4), guard-rail duplo, Dólar ($) ou placa laranja',
        category: 'googleCar',
        matches: ['EC'],
        explanation: 'A caminhonete em Gen 4, guard-rails duplos, Dólar e placas comerciais laranjas entregam o Equador.',
      },
      {
        id: 'bo-altiplano',
        label: 'Postes tortos/curvados + tijolo vermelho sem reboco (sem mastro listrado)',
        category: 'plates',
        matches: ['BO'],
        explanation: 'Combinação clássica da Bolívia.',
      },
    ],
  },
  {
    id: 'balticos',
    title: 'Estônia × Letônia × Lituânia',
    subtitle: 'Países Bálticos • Acentos, Ruas e Bollards',
    badge: 'Clássico #13',
    countries: ['EE', 'LV', 'LT'],
    whyConfusing:
      'Florestas planas de bétula e pinheiro, estradas de cascalho, placas da União Europeia e arquitetura soviética/báltica muito parecida.',
    quickRule:
      'Parecido com finlandês (õ, ä, ö, ü + -tee / Tänav) → Estônia. Traço reto em cima da vogal (ā, ē, ī, ū) + "Iela" → Letônia. E com ponto (ė) + ogonek (ą, ę, į, ų) + "Gatvė (g.)" → Lituânia.',
    comparisonRows: [
      {
        label: 'Letras Exclusivas',
        values: {
          EE: { text: 'õ, ä, ö, ü (semelhante ao finlandês)', highlight: true },
          LV: { text: 'ā, ē, ī, ū (traço reto acima) + ķ, ļ, ņ', highlight: true },
          LT: { text: 'ė (E com ponto!), ą, ę, į, ų, ū', highlight: true },
        },
      },
      {
        label: 'Palavra para "Rua"',
        values: {
          EE: { text: 'Tänav / Tee / Maantee', highlight: true },
          LV: { text: 'Iela / Ceļš', highlight: true },
          LT: { text: 'Gatvė (g.) / Kelias', highlight: true },
        },
      },
      {
        label: 'Bollards (Balizadores)',
        category: 'bollards',
        values: {
          EE: {
            text: 'CILÍNDRICO (retângulo frente + 2 bolinhas atrás)',
            highlight: true,
            svgId: 'bollard-no',
            imageUrl: '/images/bollards/bollard-ee.jpg',
            imageCaption: 'Bollard tubular cilíndrico da Estônia.',
          },
          LV: {
            text: 'PLANO/ACHATADO (retângulo frente + 2 bolinhas atrás)',
            highlight: true,
            svgId: 'bollard-ru',
            imageUrl: '/images/bollards/bollard-lv.jpg',
            imageCaption: 'Bollard plano/achatado da Letônia.',
          },
          LT: {
            text: 'Em CUNHA (retângulo frente E atrás)',
            highlight: true,
            svgId: 'bollard-se',
            imageUrl: '/images/bollards/bollard-lt.jpg',
            imageCaption: 'Bollard em cunha da Lituânia com retângulo dos dois lados.',
          },
        },
      },
    ],
    eliminatorClues: [
      {
        id: 'ee-chars',
        label: 'Letras õ, ä, ö, ü ou palavras "Tänav / Tee"',
        category: 'signs',
        matches: ['EE'],
        explanation: 'O estoniano tem grafia fino-úgrica bem diferente do letão e lituano.',
      },
      {
        id: 'lv-macron',
        label: 'Vogais com traço reto em cima (ā, ē, ī, ū) ou palavra "Iela"',
        category: 'signs',
        matches: ['LV'],
        explanation: 'Mácons em ā/ē/ī e "Iela" cravam a Letônia.',
      },
      {
        id: 'lt-edot',
        label: 'Letra "ė" (E com ponto acima), ogonek (ą, ę, į) ou "Gatvė (g.)"',
        category: 'signs',
        matches: ['LT'],
        explanation: 'A letra ė e "g." nas placas entregam a Lituânia.',
      },
    ],
  },
  {
    id: 'dach',
    title: 'Alemanha × Áustria × Suíça',
    subtitle: 'Região DACH • Alemão, Placas e Lowcam',
    badge: 'Clássico #14',
    countries: ['DE', 'AT', 'CH'],
    whyConfusing:
      'Todos falam alemão, têm infraestrutura impecável, chalés/arquitetura centro-europeia e bollards muito parecidos.',
    quickRule:
      'LOWCAM + placa SEM faixa azul UE + "Strasse" (sem ß) + pedestre amarelo → Suíça. Cidade em placa AMARELA + "ß" → Alemanha. Cidade BRANCA c/ borda azul + refletor vermelho no bollard + "ß" → Áustria.',
    comparisonRows: [
      {
        label: 'Google Car & Câmera',
        category: 'googleCar',
        values: {
          DE: { text: 'Gen 4 normal (muito nítido)', svgId: 'car-gen4' },
          AT: { text: 'Gen 4 normal', svgId: 'car-gen4' },
          CH: {
            text: 'LOWCAM (câmera baixa!)',
            highlight: true,
            svgId: 'car-jp-low',
            imageUrl: '/images/cars/car-ch-lowcam.jpg',
            imageCaption: 'Lowcam suíça com borrão rebaixado ocupando quase toda a largura da pista.',
          },
        },
      },
      {
        label: 'Placas de Cidade & "ß"',
        category: 'signs',
        values: {
          DE: { text: 'Cidade AMARELA + usa "Straße (ß)"', highlight: true, svgId: 'sign-de' },
          AT: { text: 'Cidade BRANCA borda azul + usa "ß"', highlight: true, svgId: 'sign-at' },
          CH: { text: 'NUNCA usa ß ("Strasse") + Autoestrada verde', highlight: true },
        },
      },
      {
        label: 'Placas de Carro',
        category: 'plates',
        values: {
          DE: { text: 'Faixa azul UE ("D")', svgId: 'plate-eu' },
          AT: { text: 'Faixa azul UE ("A")', svgId: 'plate-eu' },
          CH: { text: 'SEM faixa azul UE (dianteira curta)', highlight: true, svgId: 'plate-ru' },
        },
      },
    ],
    eliminatorClues: [
      {
        id: 'ch-lowcam-noeu',
        label: 'Câmera baixa (lowcam) ou placas sem faixa azul UE',
        category: 'googleCar',
        matches: ['CH'],
        explanation: 'Na Europa Central, lowcam + placa sem barra azul cravam a Suíça.',
      },
      {
        id: 'ch-yellow-ped',
        label: 'Faixa de pedestre pintada de amarelo ou escrito "Strasse" (sem ß)',
        category: 'roadLines',
        matches: ['CH'],
        explanation: 'Suíça usa faixas de pedestre amarelas e aboliu o ß.',
      },
      {
        id: 'de-yellow-city',
        label: 'Placa retangular amarela de entrada de cidade',
        category: 'signs',
        matches: ['DE'],
        explanation: 'Assinatura visual das cidades na Alemanha.',
      },
      {
        id: 'at-blueborder',
        label: 'Placa de cidade branca com borda azul + refletor vermelho no bollard',
        category: 'signs',
        matches: ['AT'],
        explanation: 'Padrão da Áustria.',
      },
    ],
  },
  {
    id: 'benelux',
    title: 'Países Baixos × Bélgica × Luxemburgo',
    subtitle: 'Benelux • Cores das Placas e Idiomas',
    badge: 'Clássico #15',
    countries: ['NL', 'BE', 'LU'],
    whyConfusing:
      'Arquitetura de tijolos escuros muito semelhante, clima nublado, idioma holandês/francês compartilhado e proximidade geográfica.',
    quickRule:
      'Placa BRANCA c/ texto VERMELHO → Bélgica. Placa AMARELA + tudo plano + ciclovia vermelha + holandês → Países Baixos. Placa AMARELA + colinas/florestas + francês ("Rue") → Luxemburgo.',
    comparisonRows: [
      {
        label: 'Placas de Carro',
        category: 'plates',
        values: {
          NL: { text: 'AMARELAS frente e trás (UE NL)', highlight: true, svgId: 'plate-nl' },
          BE: { text: 'BRANCA com TEXTO VERMELHO (UE B)', highlight: true, svgId: 'plate-be' },
          LU: { text: 'AMARELAS (UE L)', highlight: true, svgId: 'plate-nl' },
        },
      },
      {
        label: 'Idioma & Relevo',
        values: {
          NL: { text: 'Holandês (ij, Straat) • 100% plano + ciclovias vermelhas', highlight: true },
          BE: { text: 'Holandês (norte) + Francês (sul) • Iluminação em rodovias' },
          LU: { text: 'Francês (Rue) + Luxemburguês (Strooss) • Colinas', highlight: true },
        },
      },
    ],
    eliminatorClues: [
      {
        id: 'be-red-plate',
        label: 'Placa branca com letras vermelhas/rosadas',
        category: 'plates',
        matches: ['BE'],
        explanation: 'Exclusiva da Bélgica no Benelux.',
      },
      {
        id: 'nl-bike-flat',
        label: 'Placas amarelas + ciclovias de asfalto vermelho + terreno plano',
        category: 'roadLines',
        matches: ['NL'],
        explanation: 'Combinação clássica dos Países Baixos.',
      },
      {
        id: 'lu-yellow-french',
        label: 'Placas amarelas + textos em francês ("Rue") e colinas verdes',
        category: 'plates',
        matches: ['LU'],
        explanation: 'Placa amarela em ambiente francófono e ondulado crava Luxemburgo.',
      },
    ],
  },
  {
    id: 'nordicos-atlanticos',
    title: 'Dinamarca × Islândia',
    subtitle: 'Nórdicos Atlânticos • Terreno, Bollards e Alfabeto',
    badge: 'Clássico #16',
    isIslandDuel: true,
    countries: ['DK', 'IS'],
    whyConfusing:
      'Idiomas escandinavos com letras semelhantes (æ, ö/ø), casas nórdicas coloridas e ausência de grandes florestas densas em várias áreas.',
    quickRule:
      'Plano agrícola + casas de tijolo + "ø" e "Vej/Gade" + placa UE → Dinamarca. Vulcânico sem árvores + BOLLARDS AMARELOS + "þ" e "ð" + placa sem faixa UE → Islândia.',
    comparisonRows: [
      {
        label: 'Bollards',
        category: 'bollards',
        values: {
          DK: {
            text: 'Faixa LARANJA no topo + refletor AMARELO',
            svgId: 'bollard-se',
            imageUrl: '/images/bollards/bollard-dk.jpg',
            imageCaption: 'Bollard dinamarquês com listra laranja no topo e grande refletor amarelo.',
          },
          IS: { text: 'TOTALMENTE AMARELO c/ faixa preta', highlight: true, svgId: 'bollard-is' },
        },
      },
      {
        label: 'Letras & Placas',
        values: {
          DK: { text: 'æ, ø, å • Vej / Gade • Placa UE (ou comercial amarela)' },
          IS: { text: 'þ, ð, æ, ö • Vegur • Placa branca texto azul (sem UE)', highlight: true },
        },
      },
    ],
    eliminatorClues: [
      {
        id: 'is-yellow-bollard',
        label: 'Bollards totalmente amarelos ou paisagem vulcânica sem árvores',
        category: 'bollards',
        matches: ['IS'],
        explanation: 'Assinatura instantânea da Islândia.',
      },
      {
        id: 'is-thor-eth',
        label: 'Letras þ ou ð no texto',
        category: 'signs',
        matches: ['IS'],
        explanation: 'Exclusivas do islandês.',
      },
      {
        id: 'dk-flat-vej',
        label: 'Campos planos de tijolo + "ø" / "Vej" + placa UE',
        category: 'signs',
        matches: ['DK'],
        explanation: 'Crava a Dinamarca.',
      },
    ],
  },
  {
    id: 'balcas-ue',
    title: 'Hungria × Romênia × Croácia × Eslovênia × Bósnia',
    subtitle: 'Centro-Sul & Bálcãs • Acentos, Postes, Cirílico e Relevo',
    badge: 'Clássico #17',
    countries: ['HU', 'RO', 'HR', 'SI', 'BA'],
    whyConfusing:
      'Vizinhos centro-europeus e balcânicos com telhados cerâmicos laranjas, placas com faixa azul à esquerda e idiomas próximos.',
    quickRule:
      'Letras "ő / ű" + "Utca" → Hungria. Postes vazados c/ BASE BRANCA + "ă, ș, ț" → Romênia. Gen 4 em vales verdes + Cirílico/Latino + moeda "KM" (faixa BIH sem estrelas UE) → Bósnia. Letras "ć / đ" só em Latino + Costa Dálmata (UE) → Croácia. Alpes verdes + č, š, ž (SEM ć/đ) → Eslovênia.',
    comparisonRows: [
      {
        label: 'Idioma & Letras-Chave',
        values: {
          HU: { text: 'ő, ű (acento duplo!) • Utca / Út', highlight: true },
          RO: { text: 'ă, â, î, ș, ț • Strada (latim!)', highlight: true },
          HR: { text: 'č, ć, đ, š, ž (só Latino) • Ulica', highlight: true },
          SI: { text: 'č, š, ž (SEM ć/đ!) • Cesta / Ulica', highlight: true },
          BA: { text: 'Latino + CIRÍLICO (norte/leste) • Moeda KM', highlight: true },
        },
      },
      {
        label: 'Postes & Infraestrutura',
        category: 'poles',
        values: {
          HU: {
            text: 'Postes de concreto vazados largos',
            svgId: 'pole-pl',
            imageUrl: '/images/poles/pole-hu-holey.jpg',
            imageCaption: 'Poste de concreto vazado largo na Hungria.',
          },
          RO: {
            text: 'Postes vazados c/ BASE PINTADA DE BRANCO',
            highlight: true,
            svgId: 'pole-pl',
            imageUrl: '/images/poles/pole-ro-whitebase.jpg',
            imageCaption: 'Postes vazados romenos com a base caiada de branco.',
          },
          HR: { text: 'Postes simples + placa UE ("HR") + litoral rochoso' },
          SI: { text: 'Alpes verdes + placas de cidade AMARELAS + UE ("SLO")' },
          BA: { text: 'Vales de rios verdes + placa "BIH" (sem estrelas UE)', highlight: true },
        },
      },
    ],
    eliminatorClues: [
      {
        id: 'ba-bih-cyrillic',
        label: 'Gen 4 nítida em vales montanhosos + Cirílico/Latino ou preços em "KM" (sem estrelas UE)',
        category: 'signs',
        matches: ['BA'],
        explanation: 'Mistura de Latino e Cirílico em Gen 4 nítida com faixa azul BIH entrega a Bósnia e Herzegovina.',
      },
      {
        id: 'hu-double-acute',
        label: 'Letras ő ou ű (dois tracinhos agudos) ou palavra "Utca"',
        category: 'signs',
        matches: ['HU'],
        explanation: 'Exclusivas da Hungria.',
      },
      {
        id: 'ro-latin-whitebase',
        label: 'Letras ă, ș, ț / "Strada" ou postes vazados com base branca',
        category: 'poles',
        matches: ['RO'],
        explanation: 'Romeno + postes caiados na base entregam a Romênia.',
      },
      {
        id: 'hr-cdj',
        label: 'Letras ć ou đ apenas em alfabeto latino + placa com estrelas da UE',
        category: 'signs',
        matches: ['HR'],
        explanation: 'Separa a Croácia da Eslovênia (sem ć/đ) e da Bósnia (fora da UE).',
      },
      {
        id: 'si-cesta-alps',
        label: 'Palavra "Cesta" + placas de cidade amarelas + Alpes verdes (sem ć/đ)',
        category: 'signs',
        matches: ['SI'],
        explanation: 'Aponta para a Eslovênia.',
      },
    ],
  },
  {
    id: 'balcas-sul-grecia',
    title: 'Grécia × Albânia × Montenegro × Macedônia do Norte',
    subtitle: 'Bálcãs Ocidentais & Grécia • Alfabetos e Rift no Céu',
    badge: 'Clássico #18',
    countries: ['GR', 'AL', 'ME', 'MK'],
    whyConfusing:
      'Montanhas secas mediterrâneas/balcânicas muito semelhantes, oliveiras, construções de pedra/tijolo e estradas estreitas.',
    quickRule:
      'Alfabeto GREGO → Grécia. RIFT NO CÉU + "Rruga" / "ë" → Albânia. RIFT NO CÉU + eslavo ("Ulica") → Montenegro. CIRÍLICO (ѓ, ќ, ѕ) + placas amarelas → Macedônia do Norte.',
    comparisonRows: [
      {
        label: 'Alfabeto & Idioma',
        category: 'signs',
        values: {
          GR: { text: 'GREGO (Ω, Σ, Δ, Οδός)', highlight: true, svgId: 'sign-gr' },
          AL: { text: 'Albanês (Rruga, Lavazh, ë, ç)', highlight: true },
          ME: { text: 'Eslavo latino (Ulica, Put, -ić)', highlight: true },
          MK: { text: 'CIRÍLICO (ѓ, ќ, ѕ, Улица)', highlight: true },
        },
      },
      {
        label: 'Google Car & Placas',
        category: 'googleCar',
        values: {
          GR: { text: 'Gen 4 normal • Placa UE ("GR")', svgId: 'car-gen4' },
          AL: {
            text: 'RIFT NO CÉU (Gen 3) • Dupla faixa azul',
            highlight: true,
            svgId: 'plate-it',
            imageUrl: '/images/cars/car-balkan-rift.jpg',
            imageCaption: 'Sky Rift (rasgo de costura no céu) na cobertura Gen 3 da Albânia.',
          },
          ME: {
            text: 'RIFT NO CÉU (Gen 3) • Faixa azul "MNE"',
            highlight: true,
            svgId: 'car-gen3',
            imageUrl: '/images/cars/car-balkan-rift.jpg',
            imageCaption: 'Sky Rift (rasgo de costura no céu) na cobertura Gen 3 de Montenegro.',
          },
          MK: { text: 'Gen 3 sem antena • Placa "NMK" c/ selo vermelho', svgId: 'car-gen3' },
        },
      },
    ],
    eliminatorClues: [
      {
        id: 'gr-alphabet',
        label: 'Alfabeto Grego (Ω, Σ, Δ, Π, Λ)',
        category: 'signs',
        matches: ['GR'],
        explanation: 'Único país com escrita grega.',
      },
      {
        id: 'al-rruga',
        label: 'Texto em Albanês ("Rruga", "Lavazh", muitas letras "ë")',
        category: 'signs',
        matches: ['AL'],
        explanation: 'Idioma albanês separa na hora de Montenegro e Macedônia.',
      },
      {
        id: 'alme-rift',
        label: 'Rasgo/mancha de costura no céu (sky rift)',
        category: 'googleCar',
        matches: ['AL', 'ME'],
        explanation: 'Rift no céu aparece em Albânia e Montenegro (use o idioma para desempatar!).',
      },
      {
        id: 'mk-cyrillic',
        label: 'Escrita Cirílica + placas amarelas bilíngues',
        category: 'signs',
        matches: ['MK'],
        explanation: 'Entre esses quatro, apenas a Macedônia do Norte usa cirílico como padrão principal.',
      },
    ],
  },
  {
    id: 'placas-pedestre-europa',
    title: 'Placas de Pedestre da Europa (ES × CH × FI × SE × PL)',
    subtitle: 'Europa • Meta das Listras na Faixa de Pedestre',
    badge: 'Especial • Placas',
    countries: ['ES', 'CH', 'FI', 'SE', 'PL'],
    whyConfusing:
      'Quase toda a Europa usa a mesma placa quadrada azul com triângulo branco para faixa de pedestres — mas contar as listras pretas na base mata o país em 2 segundos.',
    quickRule:
      '8 listras = ESPANHA (única!). 7 listras = SUÍÇA (única!). 5 listras = FINLÂNDIA (também DE/NO/NL). 4 listras = SUÉCIA (também NO). 3 listras largas = POLÔNIA (também CZ/SK/RO).',
    comparisonRows: [
      {
        label: 'Número de Listras (Contagem)',
        category: 'signs',
        values: {
          ES: { text: '8 LISTRAS (recorde exclusivo!)', highlight: true, svgId: 'ped-es' },
          CH: { text: '7 LISTRAS (exclusivo da Suíça!)', highlight: true, svgId: 'ped-ch' },
          FI: { text: '5 LISTRAS (cabeça solta)', highlight: true, svgId: 'ped-fi' },
          SE: { text: '4 LISTRAS (anda p/ esquerda)', highlight: true, svgId: 'ped-se' },
          PL: { text: '3 LISTRAS LARGAS (anda p/ direita)', highlight: true, svgId: 'ped-pl' },
        },
      },
      {
        label: 'Detalhe do Boneco & Aviso',
        category: 'signs',
        values: {
          ES: { text: 'Boneco c/ detalhe de cinto na cintura; aviso triangular branco' },
          CH: { text: 'Boneco esguio sem cinto; placas azuis e brancas; sem UE na placa' },
          FI: { text: 'Boneco fino com cabeça separada; triângulo de aviso AMARELO' },
          SE: { text: 'Boneco clássico (versão "Herr/Fru Gårman"); aviso AMARELO' },
          PL: { text: 'Boneco robusto andando para a DIREITA; aviso AMARELO' },
        },
      },
      {
        label: 'Como Desempatar de Outros Países',
        category: 'roadLines',
        values: {
          ES: { text: '8 listras não existe em nenhum outro país europeu', highlight: true },
          CH: { text: '7 listras + placa do carro minúscula na frente + câmera baixa', highlight: true },
          FI: { text: '5 listras também em DE/NO/NL — FI tem aviso amarelo + idioma finlandês (ä, ö, kk)' },
          SE: { text: '4 listras também em NO — SE tem borda tracejada curta e aviso amarelo' },
          PL: { text: '3 listras também em CZ/SK/RO — PL tem aviso amarelo + letras Ł/ł, ś, ć, ż' },
        },
      },
    ],
    eliminatorClues: [
      {
        id: 'ped-8',
        label: '8 listras pretas bem fininhas na faixa',
        category: 'signs',
        matches: ['ES'],
        explanation: '8 listras é assinatura exclusiva da Espanha na Europa.',
      },
      {
        id: 'ped-7',
        label: '7 listras pretas finas na faixa',
        category: 'signs',
        matches: ['CH'],
        explanation: '7 listras aponta direto para a Suíça.',
      },
      {
        id: 'ped-5',
        label: '5 listras + placa de aviso amarela + palavras com kk/tt/ä/ö',
        category: 'signs',
        matches: ['FI'],
        explanation: '5 listras + aviso amarelo confirma a Finlândia.',
      },
      {
        id: 'ped-4',
        label: '4 listras + placa de aviso amarela + traço curto na borda',
        category: 'signs',
        matches: ['SE'],
        explanation: '4 listras + aviso amarelo entrega a Suécia.',
      },
      {
        id: 'ped-3',
        label: 'Apenas 3 listras bem largas + boneco andando para a direita',
        category: 'signs',
        matches: ['PL'],
        explanation: '3 listras largas com aviso amarelo entrega a Polônia.',
      },
    ],
  },
];
