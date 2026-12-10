export type BrazilRegion = 'Norte' | 'Nordeste' | 'Centro-Oeste' | 'Sudeste' | 'Sul';

export type BrazilBiomeKey =
  | 'amazonia'
  | 'caatinga'
  | 'cerrado'
  | 'mata-atlantica'
  | 'pampa';

export interface BrazilStateInfo {
  id: string; // lowercase uf matching @svg-maps/brazil
  uf: string;
  name: string;
  region: BrazilRegion;
  ddds: string[];
  biome: string;
  biomeKey: BrazilBiomeKey;
  soilColor: string;
  tips: string[];
}

export const BRAZIL_STATES: BrazilStateInfo[] = [
  // NORTE
  {
    id: 'ac',
    uf: 'AC',
    name: 'Acre',
    region: 'Norte',
    ddds: ['68'],
    biome: 'Amazônia',
    biomeKey: 'amazonia',
    soilColor: 'Argila ocre / alaranjada úmida',
    tips: [
      'Cobertura concentrada na BR-364 e BR-317 (Rio Branco e Cruzeiro do Sul).',
      'Muitas palmeiras buriti/açaí, pastos abertos no leste e casas de madeira elevadas.',
    ],
  },
  {
    id: 'am',
    uf: 'AM',
    name: 'Amazonas',
    region: 'Norte',
    ddds: ['92', '97'],
    biome: 'Amazônia',
    biomeKey: 'amazonia',
    soilColor: 'Barro avermelhado / areia clara perto de rios',
    tips: [
      'Cobertura quase restrita a Manaus (92), Manacapuru, Itacoatiara e arredores da BR-319/AM-010.',
      'Floresta equatorial altíssima e úmida encostada na pista; muitas motos e táxis brancos em Manaus.',
    ],
  },
  {
    id: 'ap',
    uf: 'AP',
    name: 'Amapá',
    region: 'Norte',
    ddds: ['96'],
    biome: 'Amazônia / Cerrado Amazônico',
    biomeKey: 'amazonia',
    soilColor: 'Areia clara e laterita avermelhada',
    tips: [
      'Macapá e Santana concentram a maior parte da cobertura; BR-156 corta o estado de norte a sul.',
      'Trechos de savana amazônica aberta (campos de cerrado) misturados com floresta densa.',
    ],
  },
  {
    id: 'pa',
    uf: 'PA',
    name: 'Pará',
    region: 'Norte',
    ddds: ['91', '93', '94'],
    biome: 'Amazônia',
    biomeKey: 'amazonia',
    soilColor: 'Terra vermelha intensa (especialmente no sul/sudeste)',
    tips: [
      'DDD 91 (Belém/nordeste), 93 (Santarém/oeste) e 94 (Marabá/Carajás/sul).',
      'Sudeste do Pará (BR-155 / PA-150) tem muitos pastos abertos com castanheiras mortas isoladas e terra bem vermelha.',
    ],
  },
  {
    id: 'ro',
    uf: 'RO',
    name: 'Rondônia',
    region: 'Norte',
    ddds: ['69'],
    biome: 'Amazônia',
    biomeKey: 'amazonia',
    soilColor: 'Terra vermelha / alaranjada',
    tips: [
      'Cobertura longa seguindo o eixo da BR-364 (Porto Velho → Ariquemes → Ji-Paraná → Vilhena).',
      'Paisagem de "espinha de peixe": pastos planos com árvores isoladas e cercas de madeira ao lado da rodovia.',
    ],
  },
  {
    id: 'rr',
    uf: 'RR',
    name: 'Roraima',
    region: 'Norte',
    ddds: ['95'],
    biome: 'Amazônia / Lavrado',
    biomeKey: 'amazonia',
    soilColor: 'Areia clara / solo bege arenoso no lavrado',
    tips: [
      'Ao norte de Boa Vista, a paisagem vira "Lavrado": savana aberta bem plana com cupinzeiros e solo claro.',
      'Eixo principal na BR-174 (direção Venezuela ao norte ou Manaus ao sul).',
    ],
  },
  {
    id: 'to',
    uf: 'TO',
    name: 'Tocantins',
    region: 'Norte',
    ddds: ['63'],
    biome: 'Cerrado',
    biomeKey: 'cerrado',
    soilColor: 'Areia alaranjada e terra vermelha',
    tips: [
      'Eixo da BR-153 (Belém-Brasília) com cerrado retorcido, palmeiras babaçu/buriti e calor seco.',
      'Palmas (planejada) tem avenidas muito largas e rotatórias grandes.',
    ],
  },

  // NORDESTE
  {
    id: 'al',
    uf: 'AL',
    name: 'Alagoas',
    region: 'Nordeste',
    ddds: ['82'],
    biome: 'Mata Atlântica / Caatinga',
    biomeKey: 'mata-atlantica',
    soilColor: 'Areia clara no litoral / barro marrom no agreste',
    tips: [
      'Litoral com coqueiros e extensos canaviais em morros suaves ("mares de cana").',
      'Interior (Sertão alagoano) fica bem seco com cactos mandacaru e pedra clara.',
    ],
  },
  {
    id: 'ba',
    uf: 'BA',
    name: 'Bahia',
    region: 'Nordeste',
    ddds: ['71', '73', '74', '75', '77'],
    biome: 'Caatinga / Cerrado / Mata Atlântica',
    biomeKey: 'caatinga',
    soilColor: 'Branco/cinza pedregoso na caatinga; vermelho no oeste',
    tips: [
      'DDDs separam bem: 71 (Salvador), 73 (Sul/Ilhéus), 74 (Norte/Juazeiro), 75 (Feira/Recôncavo), 77 (Oeste/Vitória da Conquista).',
      'Oeste baiano (Luís Eduardo Magalhães/Barreiras) parece Centro-Oeste (soja plana); centro é caatinga seca com arbustos cinzentos.',
    ],
  },
  {
    id: 'ce',
    uf: 'CE',
    name: 'Ceará',
    region: 'Nordeste',
    ddds: ['85', '88'],
    biome: 'Caatinga',
    biomeKey: 'caatinga',
    soilColor: 'Areia clara / bege pedregoso',
    tips: [
      'DDD 85 (Fortaleza e Região Metropolitana) e 88 (Interior: Sobral, Juazeiro do Norte).',
      'Palmeira carnaúba (leque alto em áreas planas) + muitas motos e casas de alvenaria coloridas na beira da estrada.',
    ],
  },
  {
    id: 'ma',
    uf: 'MA',
    name: 'Maranhão',
    region: 'Nordeste',
    ddds: ['98', '99'],
    biome: 'Mata dos Cocais / Cerrado',
    biomeKey: 'cerrado',
    soilColor: 'Areia amarelada / bege claro',
    tips: [
      'DDD 98 (São Luís / norte) e 99 (Imperatriz / sul).',
      'Muitas palmeiras de BABAÇU (folhas longas em penacho) dominando pastos planos — assinatura clássica do Maranhão/Piauí.',
    ],
  },
  {
    id: 'pb',
    uf: 'PB',
    name: 'Paraíba',
    region: 'Nordeste',
    ddds: ['83'],
    biome: 'Caatinga / Mata Atlântica',
    biomeKey: 'caatinga',
    soilColor: 'Cinza pedregoso no sertão; claro no litoral',
    tips: [
      'Sertão paraibano (BR-230) tem vegetação rala com afloramentos rochosos claros e cactos.',
      'Litoral (João Pessoa) é bem verde e plano com coqueiros.',
    ],
  },
  {
    id: 'pe',
    uf: 'PE',
    name: 'Pernambuco',
    region: 'Nordeste',
    ddds: ['81', '87'],
    biome: 'Caatinga / Mata Atlântica',
    biomeKey: 'caatinga',
    soilColor: 'Marrom avermelhado na zona da mata; bege seco no sertão',
    tips: [
      'DDD 81 (Recife/Agreste leste) e 87 (Sertão: Petrolina, Garanhuns, Serra Talhada).',
      'Zona da Mata com muitos morros de cana-de-açúcar; Sertão bem árido e plano rumo ao São Francisco.',
    ],
  },
  {
    id: 'pi',
    uf: 'PI',
    name: 'Piauí',
    region: 'Nordeste',
    ddds: ['86', '89'],
    biome: 'Caatinga / Cerrado / Cocais',
    biomeKey: 'caatinga',
    soilColor: 'Areia clara e barro alaranjado seco',
    tips: [
      'DDD 86 (Teresina e norte) e 89 (Picos/Floriano/sul).',
      'Transição entre carnaúbas/babaçus no norte e caatinga bem seca com chapadas baixas no centro-sul.',
    ],
  },
  {
    id: 'rn',
    uf: 'RN',
    name: 'Rio Grande do Norte',
    region: 'Nordeste',
    ddds: ['84'],
    biome: 'Caatinga / Litoral',
    biomeKey: 'caatinga',
    soilColor: 'Areia bem clara / branca e dunas no litoral',
    tips: [
      'Parques eólicos gigantes (aerogeradores brancos) no litoral e interior são fortíssimos no RN e CE.',
      'Vegetação baixa acinzentada e carnaúbas perto de Mossoró/Assu.',
    ],
  },
  {
    id: 'se',
    uf: 'SE',
    name: 'Sergipe',
    region: 'Nordeste',
    ddds: ['79'],
    biome: 'Mata Atlântica / Caatinga',
    biomeKey: 'mata-atlantica',
    soilColor: 'Barro marrom/amarelado e areia costeira',
    tips: [
      'Menor estado do país; cobertura densa entre Aracaju, Itabaiana e BR-101.',
      'Relevo de colinas suaves com pastos verdes no leste e caatinga no sertão do São Francisco (oeste).',
    ],
  },

  // CENTRO-OESTE
  {
    id: 'df',
    uf: 'DF',
    name: 'Distrito Federal',
    region: 'Centro-Oeste',
    ddds: ['61'],
    biome: 'Cerrado',
    biomeKey: 'cerrado',
    soilColor: 'Terra vermelha bem viva (latossolo)',
    tips: [
      'Placas azuis/verdes de eixos rodoviários (Eixão, L2, W3, EPIG, Taguatinga) e quadras (SQS/SQN).',
      'Terreno alto e plano com vegetação de cerrado típica e terra muito vermelha.',
    ],
  },
  {
    id: 'go',
    uf: 'GO',
    name: 'Goiás',
    region: 'Centro-Oeste',
    ddds: ['62', '64'],
    biome: 'Cerrado',
    biomeKey: 'cerrado',
    soilColor: 'Terra vermelha intensa',
    tips: [
      'DDD 62 (Goiânia, Anápolis, norte) e 64 (Rio Verde, Catalão, sul/sudoeste).',
      'Cerrado retorcido, pastos vastos, plantações de milho/soja no sudoeste e rodovias com placas "GO-xxx".',
    ],
  },
  {
    id: 'ms',
    uf: 'MS',
    name: 'Mato Grosso do Sul',
    region: 'Centro-Oeste',
    ddds: ['67'],
    biome: 'Cerrado / Pantanal',
    biomeKey: 'cerrado',
    soilColor: 'Terra roxa/vermelha escura no sul; areia clara no Pantanal',
    tips: [
      'Estradas muito retas e planas (BR-163, BR-262, BR-267) com eucaliptais enormes no leste (Três Lagoas).',
      'Peculiaridade urbana: Campo Grande tem muitas avenidas arborizadas e terra vermelha; Pantanal tem água e ipês.',
    ],
  },
  {
    id: 'mt',
    uf: 'MT',
    name: 'Mato Grosso',
    region: 'Centro-Oeste',
    ddds: ['65', '66'],
    biome: 'Cerrado / Amazônia / Pantanal',
    biomeKey: 'cerrado',
    soilColor: 'Terra vermelha e barro alaranjado',
    tips: [
      'DDD 65 (Cuiabá e oeste) e 66 (Rondonópolis, Sinop, Sorriso, leste/norte).',
      'Eixo da BR-163 (Sorriso/Lucas do Rio Verde) tem fazendas gigantescas de soja totalmente planas até o horizonte.',
    ],
  },

  // SUDESTE
  {
    id: 'es',
    uf: 'ES',
    name: 'Espírito Santo',
    region: 'Sudeste',
    ddds: ['27', '28'],
    biome: 'Mata Atlântica',
    biomeKey: 'mata-atlantica',
    soilColor: 'Barro alaranjado / marrom',
    tips: [
      'DDD 27 (Vitória / centro-norte) e 28 (Cachoeiro / sul).',
      'Muitos morros arredondados ("pães de açúcar" de granito), plantações de café conilon e eucalipto.',
    ],
  },
  {
    id: 'mg',
    uf: 'MG',
    name: 'Minas Gerais',
    region: 'Sudeste',
    ddds: ['31', '32', '33', '34', '35', '37', '38'],
    biome: 'Cerrado / Mata Atlântica',
    biomeKey: 'cerrado',
    soilColor: 'Terra vermelha / alaranjada nos barrancos',
    tips: [
      '7 DDDs: 31 (BH), 32 (Juiz de Fora), 33 (Gov. Valadares), 34 (Triângulo), 35 (Sul de Minas), 37 (Divinópolis), 38 (Norte/Montes Claros).',
      'Relevo montanhoso ("mar de morros") no centro-sul com cafezais; norte de Minas (38) já fica seco com cara de sertão.',
    ],
  },
  {
    id: 'rj',
    uf: 'RJ',
    name: 'Rio de Janeiro',
    region: 'Sudeste',
    ddds: ['21', '22', '24'],
    biome: 'Mata Atlântica',
    biomeKey: 'mata-atlantica',
    soilColor: 'Barro marrom/amarelado',
    tips: [
      'DDD 21 (Capital/Metro), 22 (Região dos Lagos/Norte Fluminense), 24 (Serra/Sul Fluminense).',
      'Morros de granito íngremes cobertos por mata densa + táxis amarelos com faixa azul na capital.',
    ],
  },
  {
    id: 'sp',
    uf: 'SP',
    name: 'São Paulo',
    region: 'Sudeste',
    ddds: ['11', '12', '13', '14', '15', '16', '17', '18', '19'],
    biome: 'Mata Atlântica / Cerrado',
    biomeKey: 'mata-atlantica',
    soilColor: 'Terra roxa/vermelha no interior',
    tips: [
      'Rodovias com asfalto excelente, faixa dupla e placas azuis/verdes SP-xxx bem padronizadas.',
      'Interior (14, 16, 17, 19) dominado por cana-de-açúcar e laranja; 12 é Vale do Paraíba/Serra; 13 é Baixada Santista.',
    ],
  },

  // SUL
  {
    id: 'pr',
    uf: 'PR',
    name: 'Paraná',
    region: 'Sul',
    ddds: ['41', '42', '43', '44', '45', '46'],
    biome: 'Mata Atlântica (Araucárias)',
    biomeKey: 'mata-atlantica',
    soilColor: 'Terra roxa bem escura/avermelhada (norte/oeste)',
    tips: [
      'Pinheiros ARAUCÁRIA (copa em guarda-chuva plano!) são o marcador visual nº 1 do Paraná e norte de SC.',
      'Norte/Oeste (43, 44, 45) tem terra roxa escura e lavouras contínuas de soja/milho.',
    ],
  },
  {
    id: 'rs',
    uf: 'RS',
    name: 'Rio Grande do Sul',
    region: 'Sul',
    ddds: ['51', '53', '54', '55'],
    biome: 'Pampa / Mata Atlântica',
    biomeKey: 'pampa',
    soilColor: 'Solo marrom/acinzentado no pampa; escuro na serra',
    tips: [
      'Metade sul/oeste (53, 55) é PAMPA: campos ondulados verdes/amarelados quase sem árvores, muito parecido com o Uruguai!',
      'Serra Gaúcha (54) tem araucárias, vinhedos e casas de influência alemã/italiana; muitas placas "RS-xxx" ou "ERS-xxx".',
    ],
  },
  {
    id: 'sc',
    uf: 'SC',
    name: 'Santa Catarina',
    region: 'Sul',
    ddds: ['47', '48', '49'],
    biome: 'Mata Atlântica',
    biomeKey: 'mata-atlantica',
    soilColor: 'Barro marrom / avermelhado',
    tips: [
      'DDD 47 (Joinville/Blumenau/Vale), 48 (Florianópolis/Sul), 49 (Oeste/Serra).',
      'Planalto serrano com araucárias e campos frios; litoral/Vale do Itajaí com morros verdes e casas em estilo enxaimel.',
    ],
  },
];

export const BRAZIL_STATES_BY_ID = Object.fromEntries(
  BRAZIL_STATES.map((s) => [s.id, s])
) as Record<string, BrazilStateInfo>;
