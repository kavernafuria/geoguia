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
