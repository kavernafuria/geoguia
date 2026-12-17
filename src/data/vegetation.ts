import { CountryCode } from '../types/geo';

export type VegetationGroupId = 'palmeiras' | 'coniferas' | 'arido' | 'campos';

export interface VegetationItem {
  id: string;
  group: VegetationGroupId;
  name: string;
  scientificOrType: string;
  svgId: string;
  imageUrl?: string;
  imageCaption?: string;
  imageCredit?: string;
  silhouetteCue: string;
  countries: CountryCode[];
  brazilRegions: string;
  lookalikeWarning: string;
}

export interface VegetationGroup {
  id: VegetationGroupId;
  label: string;
  title: string;
  description: string;
  tiebreakerTip: string;
}

export const VEGETATION_GROUPS: VegetationGroup[] = [
  {
    id: 'palmeiras',
    label: 'Palmeiras & Coqueiros',
    title: 'Palmeiras, Coqueiros e Leques',
    description:
      'Palmeiras aparecem em quase todo o mundo tropical e subtropical, mas o formato da folha e a grossura do tronco separam estados do Brasil, Caribe, Mediterrâneo e Sudeste Asiático.',
    tiebreakerTip:
      'Folhas em V espetadas para cima = Babaçu (MA/PI). Folhas em leque redondo = Carnaúba (CE/RN). Tronco grosso tipo abacaxi = Palmeira-das-Canárias (Mediterrâneo/Oriente Médio). Tronco fino curvo = Coqueiro tropical.',
  },
  {
    id: 'coniferas',
    label: 'Pinheiros & Bétulas',
    title: 'Pinheiros, Coníferas e Bétulas',
    description:
      'O formato da copa e a cor do tronco resolvem imediatamente se você está no Sul do Brasil, no Mediterrâneo, nos Nórdicos ou no Leste Europeu.',
    tiebreakerTip:
      'Candelabro com pontas totalmente retas = Araucária (PR/SC/RS ou sul do Chile/AR). Guarda-chuva redondo bem fechado = Pinheiro-manso (IT/ES/PT/GR). Agulha estreita em cone = Taiga (SE/FI/NO/CA/RU). Tronco branco = Bétula.',
  },
  {
    id: 'arido',
    label: 'Árido & Savana',
    title: 'Eucaliptos, Acácias, Baobás e Cactos',
    description:
      'Áreas secas enganam fácil entre Austrália, África do Sul, México, Nordeste brasileiro e ilhas secas do Caribe. Observe a copa e a casca.',
    tiebreakerTip:
      'Casca clara descascando em tiras = Eucalipto (AU/ZA/PT/BR). Copa totalmente reta e fina como mesa = Acácia (África). Tronco gordo de garrafa = Baobá (Senegal). Cacto alto em coluna = Caatinga, México, Peru ou Curaçao.',
  },
  {
    id: 'campos',
    label: 'Campos, Estepes & Ilhas',
    title: 'Campos Abertos, Tundra Insular e Cerrado',
    description:
      'Quando quase não há árvores altas, a cor do pasto, a rocha e a cor da terra decidem entre Pampa, Estepe asiática, Ilhas do Atlântico Norte e Centro-Oeste do Brasil.',
    tiebreakerTip:
      'Grama verde/amarelada ondulada sem árvores + poste simples = Pampa (RS/UY/AR). Terra cinza/bege árida com montanha pelada = Estepe (MN/KZ/KG). Musgo verde vivo em rocha escura = Islândia/Faroé. Árvore baixa torta + terra bem vermelha = Cerrado (BR).',
  },
];

export const VEGETATION_ITEMS: VegetationItem[] = [
  // ==================== GRUPO 1: PALMEIRAS ====================
  {
    id: 'babacu',
    group: 'palmeiras',
    name: 'Babaçu (Penacho em "V")',
    scientificOrType: 'Palmeira de folhas longas erguidas para o alto',
    svgId: 'veg-babacu',
    imageUrl: '/images/vegetation/veg-babacu.jpg',
    imageCaption: 'Observe o penacho de folhas compridas apontando para cima no meio do pasto.',
    imageCredit: 'Marcelo Cavallari / Wikimedia Commons (CC BY-SA 4.0)',
    silhouetteCue:
      'Folhas gigantes que sobem quase na vertical formando um leque/peteca aberta no topo do tronco reto. Domina pastos inteiros em grupos grandes.',
    countries: ['BR'],
    brazilRegions: 'Maranhão (98/99), Piauí (86/89), norte do Tocantins (63) e sul do Pará (94).',
    lookalikeWarning:
      'Diferente do Coqueiro comum (folhas caídas em arco), o Babaçu aponta os ramos para cima e costuma aparecer no meio de pastagens abertas e quentes.',
  },
  {
    id: 'carnauba',
    group: 'palmeiras',
    name: 'Carnaúba (Esfera em Leque)',
    scientificOrType: 'Palmeira fina com folhas em formato de leque/estrela',
    svgId: 'veg-carnauba',
    imageUrl: '/images/vegetation/veg-carnauba.jpg',
    imageCaption: 'Folhas rígidas em formato de leque formando uma copa arredondada.',
    imageCredit: 'Tacarijus / Wikimedia Commons (CC BY 2.5)',
    silhouetteCue:
      'Tronco fino e limpo no topo, coroado por folhas rígidas em leque formando uma bola pontuda, frequentemente em terrenos alagadiços ou várzeas secas.',
    countries: ['BR'],
    brazilRegions: 'Ceará (85/88), Rio Grande do Norte (84) e norte do Piauí (86).',
    lookalikeWarning:
      'Se o solo for claro/pedregoso com vento forte e carnaúbas em leque (sem folhas de pena como coqueiro), foque direto no Ceará ou Rio Grande do Norte.',
  },
  {
    id: 'palmeira-canaria',
    group: 'palmeiras',
    name: 'Palmeira-das-Canárias / Tamareira',
    scientificOrType: 'Tronco grosso escamado + coroa cheia e densa',
    svgId: 'veg-palmeira-canaria',
    imageUrl: '/images/vegetation/veg-palmeira-canaria.jpg',
    imageCaption: 'Tronco bem grosso e dezenas de folhas arqueadas saindo em toda a volta.',
    imageCredit: 'Frank Vincentz / Wikimedia Commons (CC BY-SA 3.0)',
    silhouetteCue:
      'Tronco muito espesso em formato de abacaxi com dezenas de folhas arqueadas saindo em todas as direções. Muito usada em avenidas e cidades secas.',
    countries: ['ES', 'PT', 'IT', 'GR', 'MT', 'CY', 'TN', 'IL', 'US'],
    brazilRegions: 'Pouco comum em áreas rurais; aparece apenas como ornamental urbana.',
    lookalikeWarning:
      'Clássica de calçadões e rodovias do Mediterrâneo (Espanha, Itália, Malta, Chipre), Tunísia, Israel e Califórnia (EUA) — não indica trópico úmido.',
  },
  {
    id: 'coqueiro-tropical',
    group: 'palmeiras',
    name: 'Coqueiro / Dendezeiro Tropical',
    scientificOrType: 'Tronco fino curvado ou palmeira baixa de cacho denso',
    svgId: 'veg-coqueiro',
    imageUrl: '/images/vegetation/veg-coqueiro.jpg',
    imageCaption: 'Folhas pendentes longas e cachos de coco junto ao tronco fino.',
    imageCredit: 'Thamizhpparithi Maari / Wikimedia Commons (CC BY-SA 3.0)',
    silhouetteCue:
      'Coqueiro alto com tronco levemente inclinado e folhas pendentes (litoral), ou dendezeiros em fileiras rígidas de plantação industrial.',
    countries: ['BR', 'CO', 'ID', 'MY', 'TH', 'PH', 'LK', 'DO', 'PR', 'GU', 'RE'],
    brazilRegions: 'Todo o litoral do Nordeste (AL, PE, BA, SE, PB, RN) e Pará (dendezeiros no 91).',
    lookalikeWarning:
      'Plantação alinhada até o horizonte com sol alto + mão esquerda quase sempre entrega Malásia ou Indonésia (óleo de palma); no litoral brasileiro aparece junto de solo arenoso.',
  },

  // ==================== GRUPO 2: CONÍFERAS & BÉTULAS ====================
  {
    id: 'araucaria',
    group: 'coniferas',
    name: 'Araucária (Pinheiro-do-Paraná)',
    scientificOrType: 'Tronco reto liso + galhos em taça plana no topo',
    svgId: 'veg-araucaria',
    imageUrl: '/images/vegetation/veg-araucaria.jpg',
    imageCaption: 'Tronco reto limpo na parte de baixo e galhos subindo como candelabro no topo.',
    imageCredit: 'Dziczka / Wikimedia Commons (CC BY-SA 3.0)',
    silhouetteCue:
      'Árvore alta com tronco totalmente pelado na base e galhos horizontais que sobem nas pontas como um candelabro ou guarda-chuva invertido plano.',
    countries: ['BR', 'AR', 'CL'],
    brazilRegions: 'Paraná (41–46), Serra/Planalto de Santa Catarina (47/49), Serra Gaúcha (54) e Serra da Mantiqueira (MG/SP).',
    lookalikeWarning:
      'É o marcador nº 1 de Sul do Brasil! Só aparece fora daqui na região dos Lagos/Andes do Chile e Argentina (Araucária-chilena é ainda mais fechada) ou plantada raramente como ornamental.',
  },
  {
    id: 'pinheiro-manso',
    group: 'coniferas',
    name: 'Pinheiro-Manso Mediterrâneo',
    scientificOrType: 'Tronco longo avermelhado + copa densa em guarda-chuva',
    svgId: 'veg-pinheiro-manso',
    imageUrl: '/images/vegetation/veg-pinheiro-manso.jpg',
    imageCaption: 'Copa única fechada e arredondada em guarda-chuva, assinatura da Itália e Ibéria.',
    imageCredit: 'Karora / Wikimedia Commons (Domínio Público)',
    silhouetteCue:
      'Copa verde escura larga, espessa e arredondada em formato de cogumelo/guarda-chuva fechado bem acima do tronco bifurcado.',
    countries: ['IT', 'ES', 'PT', 'GR', 'FR', 'HR', 'TR', 'MT'],
    brazilRegions: 'Não nativo no Brasil.',
    lookalikeWarning:
      'Não confunda com a Araucária: a Araucária tem galhos espaçados horizontais em camadas; o Pinheiro-manso forma uma massa única arredondada no topo, típica da Itália e Península Ibérica.',
  },
  {
    id: 'taiga-espruce',
    group: 'coniferas',
    name: 'Taiga / Espruce Boreal',
    scientificOrType: 'Coníferas altas, finas e pontudas em cone',
    svgId: 'veg-taiga',
    imageUrl: '/images/vegetation/veg-taiga.jpg',
    imageCaption: 'Pinheiros estreitos e pontudos típicos das altas latitudes boreais.',
    imageCredit: 'Bartosh Dmytro / Wikimedia Commons (CC BY 3.0)',
    silhouetteCue:
      'Árvores muito estreitas em formato de agulha/triângulo afiado com galhos curtos descendo até perto do chão, formando paredes verdes escuras.',
    countries: ['SE', 'FI', 'NO', 'CA', 'RU', 'EE', 'LV', 'US'],
    brazilRegions: 'Não nativo (no Sul há plantações comerciais de Pinus, que são mais largos e claros).',
    lookalikeWarning:
      'Quanto mais fina e pontuda a silhueta do pinheiro, mais ao norte você está (Escandinávia, Canadá e norte da Rússia).',
  },
  {
    id: 'betula',
    group: 'coniferas',
    name: 'Bétula (Tronco Branco)',
    scientificOrType: 'Árvore fina com casca branca e manchas pretas',
    svgId: 'veg-betula',
    imageUrl: '/images/vegetation/veg-betula.jpg',
    imageCaption: 'Troncos finos brancos com marcas escuras, onipresentes nos Bálticos, Rússia e Finlândia.',
    imageCredit: 'Percita / Wikimedia Commons (CC BY-SA 2.0)',
    silhouetteCue:
      'Troncos finos branco-prateados que se destacam na beira da estrada mesmo à distância, frequentemente em grupos misturados com pinheiros.',
    countries: ['RU', 'EE', 'LV', 'LT', 'FI', 'SE', 'PL', 'UA', 'CA'],
    brazilRegions: 'Não nativa no Brasil.',
    lookalikeWarning:
      'Se a estrada tem bétulas brancas sem parar + grama alta + postes simples, pense em Países Bálticos, Rússia, Finlândia ou Polônia/Ucrânia.',
  },

  // ==================== GRUPO 3: ÁRIDO & SAVANA ====================
  {
    id: 'eucalipto',
    group: 'arido',
    name: 'Eucalipto (Casca Clara / Solta)',
    scientificOrType: 'Tronco esbranquiçado/acinzentado liso com copa rala',
    svgId: 'veg-eucalipto',
    imageUrl: '/images/vegetation/veg-eucalipto.jpg',
    imageCaption: 'Tronco claro descascando e folhagem rala que deixa o sol passar.',
    imageCredit: 'gabecollett / Wikimedia Commons (CC BY-SA 4.0)',
    silhouetteCue:
      'Tronco claro que solta tiras de casca, folhas finas verde-acinzentadas que deixam passar bastante luz do sol. Pode ser nativo irregular ou plantado em linha reta.',
    countries: ['AU', 'ZA', 'PT', 'ES', 'BR', 'UY', 'CL', 'KE'],
    brazilRegions: 'Muito forte em florestas plantadas no MS (67 leste), Sul da Bahia (73), MG, ES e interior de SP.',
    lookalikeWarning:
      'Na Austrália domina toda paisagem natural de forma irregular; em Portugal, Brasil (Três Lagoas/Sul da BA) e Uruguai aparece em talhões geométricos alinhados para celulose.',
  },
  {
    id: 'acacia',
    group: 'arido',
    name: 'Acácia de Savana (Copa Plana)',
    scientificOrType: 'Árvore espinhosa com copa em mesa horizontal',
    svgId: 'veg-acacia',
    imageUrl: '/images/vegetation/veg-acacia.jpg',
    imageCaption: 'Copa achatada em formato de mesa sobre capim seco de savana.',
    imageCredit: 'Robur.q / Wikimedia Commons (CC BY-SA 3.0)',
    silhouetteCue:
      'Galhos abertos em "V" sustentando uma copa muito fina, achatada e larga por cima, quase transparente contra o céu da savana.',
    countries: ['KE', 'BW', 'ZA', 'UG', 'NA', 'SN'],
    brazilRegions: 'Formato parecido aparece pontualmente em algumas leguminosas do Sertão nordestino, mas em menor porte.',
    lookalikeWarning:
      'Silhueta clássica da África Oriental e Austral (Quênia, Botsuana, norte da África do Sul, Namíbia). Se tiver snorkel no carro, é Quênia.',
  },
  {
    id: 'baoba',
    group: 'arido',
    name: 'Baobá (Tronco em Garrafa)',
    scientificOrType: 'Árvore monumental com tronco cinza gigantesco',
    svgId: 'veg-baoba',
    imageUrl: '/images/vegetation/veg-baoba.jpg',
    imageCaption: 'Tronco cinzento extremamente grosso no Senegal.',
    imageCredit: 'Delphine Bruyere / Wikimedia Commons (CC BY-SA 3.0)',
    silhouetteCue:
      'Tronco extremamente largo, liso e cilíndrico com galhos curtos no topo que parecem raízes apontando para o céu.',
    countries: ['SN', 'GH', 'KE'],
    brazilRegions: 'Raríssimo (alguns exemplares históricos isolados em Recife/PE e Olinda).',
    lookalikeWarning:
      'Baobás enormes espalhados por campo seco com texto em Francês e solo arenoso cravam o Senegal instantaneamente.',
  },
  {
    id: 'cacto-colunar',
    group: 'arido',
    name: 'Cactos Colunares / Mandacaru',
    scientificOrType: 'Cactos altos em formato de candelabro ou coluna',
    svgId: 'veg-cacto',
    imageUrl: '/images/vegetation/veg-cacto.jpg',
    imageCaption: 'Mandacaru nativo na Caatinga brasileira sob céu claro e vegetação seca.',
    imageCredit: 'VanderGomes / Wikimedia Commons (CC BY-SA 4.0)',
    silhouetteCue:
      'Hastes verdes verticais espinhosas crescendo entre arbustos secos cinzentos e rocha exposta.',
    countries: ['BR', 'MX', 'PE', 'BO', 'AR', 'CW', 'CO'],
    brazilRegions: 'Caatinga inteira: BA (74/75/77), PE (87), PB (83), RN (84), CE (88), AL (82), SE (79), PI (89) e norte de MG (38).',
    lookalikeWarning:
      'Cacto grande com placas em espanhol e "ALTO" = México. Com roof rack preto e holandês/papiamento = Curaçao. Com costas pretas nas placas e poste escada = Sertão do Brasil.',
  },

  // ==================== GRUPO 4: CAMPOS, ESTEPES & ILHAS ====================
  {
    id: 'pampa',
    group: 'campos',
    name: 'Pampa (Campanha Aberta)',
    scientificOrType: 'Colinas suaves de gramíneas sem árvores nativas',
    svgId: 'veg-pampa',
    imageUrl: '/images/vegetation/veg-pampa.jpg',
    imageCaption: 'Campos abertos planos/ondulados sem árvores nativas no sul do Rio Grande do Sul.',
    imageCredit: 'FeBozza / Wikimedia Commons (CC BY-SA 3.0)',
    silhouetteCue:
      'Horizonte vasto e suavemente ondulado coberto de capim verde/amarelado, cercas baixas de arame e pequenos capões de eucalipto plantado.',
    countries: ['BR', 'UY', 'AR'],
    brazilRegions: 'Metade sul e oeste do Rio Grande do Sul (DDDs 53 e 55).',
    lookalikeWarning:
      'RS (53/55) e Uruguai são quase gêmeos em paisagem! Desempate pelas costas pretas das placas/poste escada (Brasil) vs faixa central branca e placas simples (Uruguai).',
  },
  {
    id: 'estepe',
    group: 'campos',
    name: 'Estepe Árida (Ásia Central)',
    scientificOrType: 'Planície seca ou vale montanhoso sem árvores',
    svgId: 'veg-estepe',
    imageUrl: '/images/vegetation/veg-estepe.jpg',
    imageCaption: 'Estrada de terra na estepe aberta da Mongólia com montanhas peladas ao fundo.',
    imageCredit: 'CeeGee / Wikimedia Commons (CC BY-SA 4.0)',
    silhouetteCue:
      'Capim curto amarronzado, solo seco pedregoso/cinzento e montanhas nevadas ou peladas ao fundo sem cercas urbanas densas.',
    countries: ['MN', 'KZ', 'KG', 'RU', 'TR'],
    brazilRegions: 'Sem equivalente no Brasil.',
    lookalikeWarning:
      'Caminhonete branca Gen 4 + plano infinito = Cazaquistão. Roof rack prata + montanhas enormes = Quirguistão. Rack de expedição laranja/marrom + yurts = Mongólia.',
  },
  {
    id: 'tundra-ilha',
    group: 'campos',
    name: 'Musgo Vulcânico & Penhasco Verde',
    scientificOrType: 'Ilhas frias sem árvores sobre lava ou basalto',
    svgId: 'veg-tundra-ilha',
    imageUrl: '/images/vegetation/veg-tundra-ilha.jpg',
    imageCaption: 'Encostas verdes sem nenhuma árvore sobre rocha basáltica nas Ilhas Faroé.',
    imageCredit: 'Thomas Heins / Wikimedia Commons (CC BY 4.0)',
    silhouetteCue:
      'Zero árvores altas. Grama verde-esmeralda sobre penhascos escuros (Faroé) ou tapete fofo de musgo verde-amarelado cobrindo lava preta (Islândia).',
    countries: ['IS', 'FO', 'GL', 'GB'],
    brazilRegions: 'Sem equivalente no Brasil (altitude fria e oceano subártico).',
    lookalikeWarning:
      'Se não houver árvore alguma e o solo for musgo sobre pedra preta + bollard amarelo = Islândia. Penhascos verticais verdes sobre o mar + roof rack = Ilhas Faroé.',
  },
  {
    id: 'cerrado',
    group: 'campos',
    name: 'Cerrado Retorcido + Terra Vermelha',
    scientificOrType: 'Árvores baixas tortuosas com casca grossa e latossolo',
    svgId: 'veg-cerrado',
    imageUrl: '/images/vegetation/veg-cerrado.jpg',
    imageCaption: 'Campo limpo/cerrado com palmeiras buriti e gramíneas amareladas no Brasil Central.',
    imageCredit: 'Teoneto / Wikimedia Commons (CC BY-SA 3.0)',
    silhouetteCue:
      'Árvores esparsas com troncos retorcidos e folhas duras sobre capim amarelado alto, quase sempre acompanhado por barrancos de terra muito vermelha.',
    countries: ['BR'],
    brazilRegions: 'GO (62/64), DF (61), TO (63), MT (65/66), MS (67), MG (31/34/37/38), Oeste da BA (77) e Sul do MA/PI.',
    lookalikeWarning:
      'O Cerrado brasileiro é o pacote clássico de "solo vermelho vivo + árvore baixa torta + cupinzeiro". Quando vira plantação plana infinita de soja, foque no MT (BR-163), GO ou Oeste da BA.',
  },
];

export interface BrazilWorldVegetationMirror {
  id: string;
  brazilBioma: string;
  brazilStates: string;
  worldMatch: string;
  worldCodes: CountryCode[];
  howToSeparate: string;
}

export const BRAZIL_WORLD_MIRRORS: BrazilWorldVegetationMirror[] = [
  {
    id: 'mirror-pampa',
    brazilBioma: 'Pampa Gaúcho',
    brazilStates: 'RS (DDDs 53, 55)',
    worldMatch: 'Uruguai e Pampa Argentino',
    worldCodes: ['BR', 'UY', 'AR'],
    howToSeparate:
      'Mesmo campo ondulado sem árvores. Brasil tem costas pretas nas placas, poste de concreto em escada e faixa central amarela contínua; Uruguai tem faixa central branca ou mista e placas sem barra azul antiga; Argentina usa carro preto no Sul.',
  },
  {
    id: 'mirror-araucaria',
    brazilBioma: 'Mata de Araucárias',
    brazilStates: 'PR, SC (Serra) e RS (54)',
    worldMatch: 'Sul do Chile & Patagônia Norte',
    worldCodes: ['BR', 'CL', 'AR'],
    howToSeparate:
      'Araucária em taça plana com terra roxa ou asfalto de rodovia BR/PR/RS entrega o Sul do Brasil. No Chile, a faixa central é BRANCA e os Andes nevados costumam aparecer ao leste.',
  },
  {
    id: 'mirror-caatinga',
    brazilBioma: 'Caatinga & Sertão',
    brazilStates: 'BA, PE, PB, RN, CE, PI, AL, SE',
    worldMatch: 'México árido, Curaçao e África Austral',
    worldCodes: ['BR', 'MX', 'CW', 'ZA'],
    howToSeparate:
      'México usa placa "ALTO", postes octogonais e tem Sol ao Sul. África do Sul dirige na mão esquerda e tem borda amarela. Curaçao tem roof rack preto e holandês. Caatinga brasileira tem PARE, costas pretas e cercas de madeira rústicas.',
  },
  {
    id: 'mirror-mata-amazonia',
    brazilBioma: 'Mata Atlântica & Amazônia',
    brazilStates: 'Litoral Sudeste/NE + Região Norte',
    worldMatch: 'Colômbia, Costa Rica e Indonésia',
    worldCodes: ['BR', 'CO', 'CR', 'ID'],
    howToSeparate:
      'Indonésia dirige na mão esquerda e tem placas de carro pretas (3 blocos). Colômbia tem carros de placa amarela e cruzeta atrás da placa. Costa Rica escreve "ALTO". No Brasil, procure terra vermelha, poste escada e português.',
  },
];

// ==================== DUELOS DE VEGETAÇÃO & PAISAGEM ====================
export interface VegetationDuelColumn {
  id: string;
  regionTitle: string;
  subtitle: string;
  countries: CountryCode[];
  svgId: string;
  imageUrl: string;
  imageCaption: string;
  imageCredit: string;
  canopyAndTrunks: string;
  groundAndRoadside: string;
  roadTiebreaker: string;
  relatedDuelId?: string;
  relatedDuelLabel?: string;
}

export interface VegetationDuel {
  id: string;
  badge: string;
  title: string;
  shortTitle: string;
  whyConfusing: string;
  quickRule: string;
  columns: VegetationDuelColumn[];
}

export const VEGETATION_DUELS: VegetationDuel[] = [
  {
    id: 'vduel-boreal-alpino',
    badge: 'Duelo Florestal #01',
    title: 'Canadá & Norte dos EUA × Finlândia & Suécia × Áustria & Alpes',
    shortTitle: 'Boreal & Alpino (CA/US × FI/SE × AT/CH/DE)',
    whyConfusing:
      'Em estradas rurais cercadas por pinheiros altos e céu claro ou nublado, América do Norte, Escandinávia e Europa Central Alpina enganam até jogadores experientes no No-Move.',
    quickRule:
      'Chão limpo de musgo/mirtilo + pinheiro de tronco alaranjado no topo + bétulas brancas → Finlândia/Suécia. Mata densa e "bagunçada" misturando folha larga + vala larga com mato alto → Canadá/EUA. Floresta uniforme plantada em encosta + grama verde-limão aparada rente ao asfalto → Áustria/Alpes.',
    columns: [
      {
        id: 'col-ca-us',
        regionTitle: 'Canadá & Norte dos EUA',
        subtitle: 'Floresta Boreal / Mista Norte-Americana',
        countries: ['CA', 'US'],
        svgId: 'veg-taiga',
        imageUrl: '/images/vegetation/vduel-canada.jpg',
        imageCaption: 'Coníferas muito pontudas (Black Spruce) misturadas com mata densa e lagos no Escudo Canadense.',
        imageCredit: 'peupleloup / Wikimedia Commons (CC BY-SA 2.0)',
        canopyAndTrunks:
          'Mistura intensa e irregular de espruces muito pontudos com árvores de folha larga (bordos, choupos e carvalhos), muitas vezes com galhos secos aparentes.',
        groundAndRoadside:
          'Acostamento largo de cascalho seguido por uma vala larga cheia de capim alto, arbustos densos e mata fechada difícil de enxergar por dentro.',
        roadTiebreaker:
          'Linha central AMARELA (dupla ou tracejada) + postes de madeira rústicos com transformador cilíndrico.',
        relatedDuelId: 'america-norte',
        relatedDuelLabel: 'Duelo EUA × Canadá',
      },
      {
        id: 'col-fi-se',
        regionTitle: 'Finlândia & Suécia (Nórdicos)',
        subtitle: 'Taiga Escandinava de Pinheiro & Bétula',
        countries: ['FI', 'SE', 'NO'],
        svgId: 'veg-betula',
        imageUrl: '/images/vegetation/vduel-nordic.jpg',
        imageCaption: 'Pinheiros-escoceses retos com sub-bosque baixo e limpo de musgo e mirtilo na Finlândia.',
        imageCredit: 'PtG / Wikimedia Commons (CC BY-SA 3.0)',
        canopyAndTrunks:
          'Domínio de Pinheiro-escocês (tronco reto que fica alaranjado/salmão na metade superior!) misturado com muitas Bétulas de tronco branco.',
        groundAndRoadside:
          'Você consegue enxergar fundo dentro da floresta: chão limpo coberto por tapete baixo de musgo, líquen branco, mirtilo e rochas de granito cinza.',
        roadTiebreaker:
          'Linhas 100% BRANCAS na Finlândia e Suécia (tracejada curta nas bordas na Suécia; centro amarelo só na Noruega).',
        relatedDuelId: 'nordicos',
        relatedDuelLabel: 'Duelo Nórdicos',
      },
      {
        id: 'col-alps',
        regionTitle: 'Áustria, Suíça & Sul da Alemanha',
        subtitle: 'Floresta Temperada / Alpina Manejada',
        countries: ['AT', 'CH', 'DE', 'SI'],
        svgId: 'veg-taiga',
        imageUrl: '/images/vegetation/vduel-alps.jpg',
        imageCaption: 'Bosque alpino austríaco com troncos uniformes, espaçados e chão verde vivo.',
        imageCredit: 'Maria Schnitzmeier / Wikimedia Commons (CC BY-SA 3.0)',
        canopyAndTrunks:
          'Pinheiros/espruces muito altos, grossos e todos da mesma idade/altura (floresta manejada), alternando com faias de folha verde-clara.',
        groundAndRoadside:
          'Pastos alpinos verde-limão impecavelmente aparados chegando direto até a borda do asfalto, sem mato seco nem vala de cascalho larga.',
        roadTiebreaker:
          'Bollards europeus a cada 50 metros (preto/vermelho na Áustria, branco fino na Suíça) e ausência de linha central amarela.',
        relatedDuelId: 'dach',
        relatedDuelLabel: 'Duelo Alemanha × Áustria × Suíça',
      },
    ],
  },
  {
    id: 'vduel-tropical-umido',
    badge: 'Duelo Florestal #02',
    title: 'Brasil (Mata Atlântica) × Andes Tropicais (CO/CR) × Sudeste Asiático (ID/MY)',
    shortTitle: 'Tropical Úmido (BR × CO/CR × ID/MY)',
    whyConfusing:
      'Estradas sinuosas cercadas por paredões verdes densos, neblina, bananeiras e palmeiras parecem iguais à primeira vista em qualquer trópico úmido.',
    quickRule:
      'Embaúbas prateadas + barranco de barro vermelho/alaranjado → Brasil. Fileiras infinitas de dendezeiro (óleo de palma) + bambuzais na pista → Indonésia/Malásia. Encostas andinas altíssimas com pasto + palmeiras finas gigantes → Colômbia/Costa Rica.',
    columns: [
      {
        id: 'col-br-atlantica',
        regionTitle: 'Brasil (Serra do Mar & Mata Atlântica)',
        subtitle: 'Sudeste, Sul e Litoral Leste',
        countries: ['BR'],
        svgId: 'veg-coqueiro',
        imageUrl: '/images/vegetation/vduel-mata-atlantica.jpg',
        imageCaption: 'Encostas densas e arredondadas da Serra da Graciosa (PR), clássicas da Mata Atlântica.',
        imageCredit: 'Victor Oliveira Sartório / Wikimedia Commons (CC BY-SA 4.0)',
        canopyAndTrunks:
          'Mata muito variada com destaque para Embaúbas (folhas grandes em estrela com brilho prateado/branco), quaresmeiras roxas e samambaiaçus.',
        groundAndRoadside:
          'Cortes de estrada exibindo barrancos de barro vermelho ou alaranjado vivo, capim-colonião alto e cercas de mourão de madeira/concreto.',
        roadTiebreaker:
          'Costas pretas nas placas de trânsito + poste de concreto vazado ("escada") + mão direita.',
        relatedDuelId: 'america-latina',
        relatedDuelLabel: 'Duelo Brasil × Colômbia × México',
      },
      {
        id: 'col-co-cr',
        regionTitle: 'Colômbia, Equador & Costa Rica',
        subtitle: 'Floresta Nublada Andina & América Central',
        countries: ['CO', 'EC', 'CR', 'PA'],
        svgId: 'veg-coqueiro',
        imageUrl: '/images/vegetation/vduel-andes.jpg',
        imageCaption: 'Vales andinos profundos na Colômbia alternando mata fechada, pasto verde em encosta e palmeiras-de-cera.',
        imageCredit: 'Angela Calle & Daniel Di Palma / Wikimedia Commons (CC BY-SA 4.0)',
        canopyAndTrunks:
          'Palmeiras-de-cera altíssimas e finas saindo acima das árvores (Colômbia), cafezais em encosta íngreme e folhas gigantes ("sombrilla de pobre" na Costa Rica).',
        groundAndRoadside:
          'Desníveis gigantescos (abismos verdes de cordilheira jovem), pasto verde-esmeralda até o topo dos morros e solo vulcânico mais escuro.',
        roadTiebreaker:
          'Placas amarelas nos carros + cruzeta atrás da placa (Colômbia), caminhonete Gen 4 (Equador/Panamá) ou placa ALTO (Costa Rica).',
        relatedDuelId: 'andinos',
        relatedDuelLabel: 'Duelo Peru × Equador × Bolívia',
      },
      {
        id: 'col-id-my',
        regionTitle: 'Indonésia & Malásia',
        subtitle: 'Trópico Equatorial & Óleo de Palma',
        countries: ['ID', 'MY', 'TH', 'PH'],
        svgId: 'veg-coqueiro',
        imageUrl: '/images/vegetation/vduel-indonesia.jpg',
        imageCaption: 'Estrada rural margeada por plantação densa de dendezeiros (óleo de palma) na Malásia.',
        imageCredit: 'Ardeka Balian / Wikimedia Commons (CC BY-SA 3.0)',
        canopyAndTrunks:
          'Onipresença de Dendezeiros (palmeiras baixas e grossas de folhas escuras plantadas em grade), seringueiras finas alinhadas, bananeiras e touceiras enormes de bambu.',
        groundAndRoadside:
          'Vegetação encostada quase dentro do asfalto estreito, valetas de drenagem de concreto nas vilas e solo marrom-escuro muito úmido.',
        roadTiebreaker:
          'MÃO ESQUERDA (ID/MY/TH) + placas veiculares PRETAS (3 blocos brancos na Indonésia, 2 blocos na Malásia).',
        relatedDuelId: 'sudeste-asiatico',
        relatedDuelLabel: 'Duelo Sudeste Asiático',
      },
    ],
  },
  {
    id: 'vduel-savanas-campos-secos',
    badge: 'Duelo de Campos Secos #03',
    title: 'Austrália (Bush) × África do Sul (Veld) × Península Ibérica (Montado) × Pampa',
    shortTitle: 'Campos Secos (AU × ZA × PT/ES × UY/AR)',
    whyConfusing:
      'Pastos amarelados de clima semiárido/subtropical com árvores esparsas e céu azul limpo causam muita confusão entre Hemisfério Sul e sul da Europa.',
    quickRule:
      'Eucaliptos de casca branca/solta dominando tudo → Austrália. Capim dourado + platôs de arenito/acácias + borda amarela → África do Sul. Árvores baixas redondas escuras espaçadas (sobreiros/oliveiras) → Portugal/Espanha. Campo liso sem árvores nativas → Pampa (RS/UY/AR).',
    columns: [
      {
        id: 'col-au-bush',
        regionTitle: 'Austrália (Bush & Outback)',
        subtitle: 'Domínio Nativo do Eucalipto',
        countries: ['AU'],
        svgId: 'veg-eucalipto',
        imageUrl: '/images/vegetation/veg-eucalipto.jpg',
        imageCaption: 'Bosque natural irregular de eucaliptos australianos com troncos claros descascando.',
        imageCredit: 'gabecollett / Wikimedia Commons (CC BY-SA 4.0)',
        canopyAndTrunks:
          'Quase 100% das árvores nativas são Eucaliptos crescendo de forma torta/natural (não em fileiras plantadas), com troncos brancos/cinzas e folhas pendentes ralas.',
        groundAndRoadside:
          'Terra avermelhada ou arenosa, capim seco ralo e acostamento largo de terra batida sem muros.',
        roadTiebreaker:
          'Mão esquerda + linhas brancas + bollards brancos finos com refletor vermelho à esquerda.',
        relatedDuelId: 'sul-mao-inglesa',
        relatedDuelLabel: 'Duelo ZA × AU × NZ',
      },
      {
        id: 'col-za-veld',
        regionTitle: 'África do Sul & Vizinhos (Veld)',
        subtitle: 'Highveld & Savana Austral',
        countries: ['ZA', 'BW', 'SZ', 'LS'],
        svgId: 'veg-acacia',
        imageUrl: '/images/vegetation/vduel-veld.jpg',
        imageCaption: 'Campos dourados do Highveld sul-africano com morros de arenito em mesa e linhas externas amarelas.',
        imageCredit: 'Pavel Špindler / Wikimedia Commons (CC BY 3.0)',
        canopyAndTrunks:
          'No interior alto (Highveld) quase não há árvores; nas áreas baixas dominam Acácias espinhosas de copa achatada e arbustos baixos.',
        groundAndRoadside:
          'Capim alto dourado/alaranjado no inverno seco, cercas contínuas de fazenda e morros de topo reto ("koppies").',
        roadTiebreaker:
          'Mão esquerda + LINHA EXTERNA AMARELA contínua + Sol ao Norte.',
        relatedDuelId: 'africa-austral',
        relatedDuelLabel: 'Duelo África Austral',
      },
      {
        id: 'col-pt-es-montado',
        regionTitle: 'Portugal & Espanha (Montado / Dehesa)',
        subtitle: 'Alentejo, Ribatejo & Extremadura',
        countries: ['PT', 'ES'],
        svgId: 'veg-pinheiro-manso',
        imageUrl: '/images/vegetation/vduel-montado.jpg',
        imageCaption: 'Dehesa/Montado ibérico: azinheiras e sobreiros redondos espalhados regularmente pelo campo.',
        imageCredit: 'Xemenendura / Wikimedia Commons (CC BY 4.0)',
        canopyAndTrunks:
          'Sobreiros (tronco alaranjado quando tiram a cortiça) e azinheiras baixas de copa redonda verde-escura espalhadas como um pomar aberto, além de olivais.',
        groundAndRoadside:
          'Trigo/pasto baixo dourado no verão (verde na primavera), muros brancos caiados ou cercas baixas de pedra.',
        roadTiebreaker:
          'Mão DIREITA + Sol ao SUL + placas da UE (faixa amarela à direita nas placas antigas de Portugal).',
        relatedDuelId: 'europa-ocidental',
        relatedDuelLabel: 'Duelo PT × ES × FR × IT',
      },
      {
        id: 'col-pampa-uy-ar',
        regionTitle: 'Pampa (RS, Uruguai & Argentina)',
        subtitle: 'Pradaria Subtropical Limpa',
        countries: ['BR', 'UY', 'AR'],
        svgId: 'veg-pampa',
        imageUrl: '/images/vegetation/veg-pampa.jpg',
        imageCaption: 'Horizonte totalmente plano/ondulado de gramíneas sem árvores nativas no Pampa.',
        imageCredit: 'FeBozza / Wikimedia Commons (CC BY-SA 3.0)',
        canopyAndTrunks:
          'Zero árvores nativas no campo aberto — quando você vê árvores, são fileiras/blocos plantados de Eucalipto ou Pinheiro servindo de quebra-vento para o gado.',
        groundAndRoadside:
          'Grama baixa verde ou amarelada até o horizonte, gado bovino, açudes e cercas de 5 fios de arame.',
        roadTiebreaker:
          'Mão direita + Sol ao Norte (costas pretas = Brasil; carro preto + linha tracejada branca/amarela = AR/UY).',
        relatedDuelId: 'cone-sul',
        relatedDuelLabel: 'Duelo Uruguai × Argentina × Chile',
      },
    ],
  },
  {
    id: 'vduel-mediterraneo',
    badge: 'Duelo Mediterrâneo #04',
    title: 'Itália & Ibéria × Grécia, Chipre & Turquia × Chile Central & Califórnia',
    shortTitle: 'Mediterrâneo (IT × GR/TR × CL/US)',
    whyConfusing:
      'Os cinco lugares do mundo com clima mediterrâneo têm verões secos, vinhedos, encostas amareladas e arbustos duros muito parecidos.',
    quickRule:
      'Fileiras de ciprestes finos + pinheiro-manso em guarda-chuva → Itália. Morros brancos de calcário com arbustos baixos redondos (phrygana) + oliveiras → Grécia/Turquia/Chipre. Cordilheira seca gigante ao fundo + matorral/cactos → Chile Central (linhas brancas) ou Califórnia (centro amarelo).',
    columns: [
      {
        id: 'col-it-toscana',
        regionTitle: 'Itália (e Costa Ibérica/Francesa)',
        subtitle: 'Ciprestes, Pinheiro-Manso & Vinhedos',
        countries: ['IT', 'ES', 'FR'],
        svgId: 'veg-pinheiro-manso',
        imageUrl: '/images/vegetation/vduel-toscana.jpg',
        imageCaption: 'Colinas cultivadas na Toscana (Itália) marcadas por fileiras de ciprestes verticais finos.',
        imageCredit: 'kuhnmi / Wikimedia Commons (CC BY 2.0)',
        canopyAndTrunks:
          'Combinação clássica de Ciprestes verticais finos como lápis apontando para o céu + Pinheiros-mansos em guarda-chuva redondo + olivais.',
        groundAndRoadside:
          'Colinas argilosas aradas, vinhedos muito organizados e casas rurais de pedra/telha terracota no topo dos morros.',
        roadTiebreaker:
          'Placas de carro com DUPLA FAIXA AZUL (dianteira curta na Itália) e guard-rails europeus.',
        relatedDuelId: 'europa-ocidental',
        relatedDuelLabel: 'Duelo Europa Ocidental',
      },
      {
        id: 'col-gr-tr',
        regionTitle: 'Grécia, Chipre, Malta & Turquia',
        subtitle: 'Maquis / Phrygana & Rocha Calcária',
        countries: ['GR', 'TR', 'CY', 'MT'],
        svgId: 'veg-palmeira-canaria',
        imageUrl: '/images/vegetation/vduel-grecia.jpg',
        imageCaption: 'Encosta costeira grega coberta por pequenos arbustos arredondados secos (phrygana) sobre pedra clara.',
        imageCredit: 'Aguara / Wikimedia Commons (CC BY-SA 4.0)',
        canopyAndTrunks:
          'Poucas árvores altas fora dos olivais baixos e retorcidos; quando há coníferas, são pinheiros-de-alepo mais tortos e claros.',
        groundAndRoadside:
          'Morros muito pedregosos brancos/acinzentados salpicados por moitas baixas redondas (maquis/phrygana) que parecem almofadas secas.',
        roadTiebreaker:
          'Alfabeto Grego (mão direita = Grécia; mão esquerda = Chipre), pedra amarela + mão esquerda = Malta, letras ş/ğ/ı = Turquia.',
        relatedDuelId: 'ilhas-mediterraneo',
        relatedDuelLabel: 'Duelo Ilhas do Mediterrâneo',
      },
      {
        id: 'col-cl-ca',
        regionTitle: 'Chile Central & Califórnia (EUA)',
        subtitle: 'Matorral Chileno & Chaparral Californiano',
        countries: ['CL', 'US'],
        svgId: 'veg-cacto',
        imageUrl: '/images/vegetation/vduel-chile.jpg',
        imageCaption: 'Matorral chileno nas encostas secas ao pé dos Andes na Região Metropolitana de Santiago.',
        imageCredit: 'Nelson Pérez / Wikimedia Commons (CC BY-SA 3.0)',
        canopyAndTrunks:
          'Arbustos verde-escuros resistentes à seca espalhados em encostas secas, misturados com eucaliptos, abacateiros/vinhedos nos vales e cactos quisco (no Chile).',
        groundAndRoadside:
          'Montanhas muito mais altas e íngremes que no Mediterrâneo europeu (Cordilheira dos Andes ou Sierra/Coast Ranges) com capim amarelo seco.',
        roadTiebreaker:
          'Sol ao NORTE + linhas 100% BRANCAS no asfalto = Chile. Sol ao SUL + linha central AMARELA + placas SPEED LIMIT = Califórnia.',
        relatedDuelId: 'cone-sul',
        relatedDuelLabel: 'Duelo Cone Sul',
      },
    ],
  },
  {
    id: 'vduel-frio-sem-arvores',
    badge: 'Duelo Subártico & Ventoso #05',
    title: 'Islândia × Ilhas Faroé × Escócia / Norte do Reino Unido × Patagônia (AR/CL)',
    shortTitle: 'Sem Árvores (IS × FO × GB × Patagônia)',
    whyConfusing:
      'Quatro regiões frias e ventosas onde simplesmente não existem florestas naturais ao redor da estrada — apenas musgo, grama baixa, turfa ou arbustos rasteiros.',
    quickRule:
      'Lava preta + musgo fofo + bollard amarelo → Islândia. Penhascos verdes verticais no mar + roof rack → Faroé. Morros marrons/roxos de urze (heather) + muros de pedra + mão esquerda → Escócia/GB. Tufos redondos de capim amarelo seco em cascalho plano → Patagônia.',
    columns: [
      {
        id: 'col-is-moss',
        regionTitle: 'Islândia',
        subtitle: 'Campos de Lava, Musgo & Lupinos',
        countries: ['IS'],
        svgId: 'veg-tundra-ilha',
        imageUrl: '/images/vegetation/vduel-iceland.jpg',
        imageCaption: 'Campo de lava preta coberto por musgo espesso acinzentado e bollards amarelos na Islândia.',
        imageCredit: 'Hansueli Krapf / Wikimedia Commons (CC BY-SA 3.0)',
        canopyAndTrunks:
          'Praticamente zero árvores; no verão aparecem grandes tapetes de flores roxas/azuis (lupinos-do-alasca) nas margens.',
        groundAndRoadside:
          'Rocha vulcânica/areia preta basáltica coberta por almofadas grossas de musgo verde-acinzentado.',
        roadTiebreaker:
          'Bollards AMARELOS com refletor branco na beira da pista + mão direita.',
        relatedDuelId: 'ilhas-atlantico-norte',
        relatedDuelLabel: 'Duelo Atlântico Norte',
      },
      {
        id: 'col-fo-grass',
        regionTitle: 'Ilhas Faroé',
        subtitle: 'Grama Subártica em Penhascos Basálticos',
        countries: ['FO'],
        svgId: 'veg-tundra-ilha',
        imageUrl: '/images/vegetation/veg-tundra-ilha.jpg',
        imageCaption: 'Paredões em degraus de basalto cobertos por grama curta contínua sem nenhuma árvore nas Faroé.',
        imageCredit: 'Thomas Heins / Wikimedia Commons (CC BY 4.0)',
        canopyAndTrunks:
          'Totalmente sem árvores fora dos pequenos jardins urbanos.',
        groundAndRoadside:
          'Grama curta verde/amarelada cobrindo montanhas em camadas ("degraus" de basalto) que caem direto no oceano/fiordes, com muitas ovelhas soltas.',
        roadTiebreaker:
          'ROOF RACK prata visível no Google Car + casas com telhado de grama + mão direita.',
        relatedDuelId: 'ilhas-atlantico-norte',
        relatedDuelLabel: 'Duelo Atlântico Norte',
      },
      {
        id: 'col-gb-moor',
        regionTitle: 'Escócia & Terras Altas do Reino Unido',
        subtitle: 'Moorland (Turfeiras & Urze)',
        countries: ['GB', 'IE'],
        svgId: 'veg-tundra-ilha',
        imageUrl: '/images/vegetation/vduel-uk-moor.jpg',
        imageCaption: 'Colinas arredondadas de charneca (moorland) em tons marrom-dourados e urze escura no Reino Unido.',
        imageCredit: 'Velela / Wikimedia Commons (CC BY-SA 3.0)',
        canopyAndTrunks:
          'Sem árvores nos topos; nos vales baixos às vezes surgem blocos retangulares escuros de pinheiros plantados comercialmente.',
        groundAndRoadside:
          'Colinas suaves em tons de marrom, ferrugem e roxo-escuro (urze/heather e samambaia seca), cortadas por muros antigos de pedra seca.',
        roadTiebreaker:
          'MÃO ESQUERDA + estradas estreitas ("single track" com Passing Places) + placas traseiras amarelas (GB).',
        relatedDuelId: 'ilhas-britanicas',
        relatedDuelLabel: 'Duelo Reino Unido × Irlanda',
      },
      {
        id: 'col-patagonia',
        regionTitle: 'Patagônia (Argentina & Sul do Chile)',
        subtitle: 'Estepe Patagônica Ventosa',
        countries: ['AR', 'CL'],
        svgId: 'veg-estepe',
        imageUrl: '/images/vegetation/vduel-patagonia.jpg',
        imageCaption: 'Estepe árida patagônica em Santa Cruz (Argentina) com tufos baixos resistentes ao vento.',
        imageCredit: 'Mariano / Wikimedia Commons (CC BY-SA 3.0)',
        canopyAndTrunks:
          'Zero árvores na estepe oriental (só aparecem bosques de Nothofagus encostados nos Andes a oeste).',
        groundAndRoadside:
          'Solo claro de cascalho seco ("rípio") salpicado por tufos redondos e duros de capim amarelo (coirón) e arbustos espinhosos baixos.',
        roadTiebreaker:
          'Sol ao NORTE + retas infinitas na Ruta 3 / Ruta 40 + carro preto (AR) ou linhas brancas (CL).',
        relatedDuelId: 'cone-sul',
        relatedDuelLabel: 'Duelo Cone Sul',
      },
    ],
  },
];
