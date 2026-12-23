import { CountryCode } from '../types/geo';

export type CharGroup =
  | 'Nórdicos & Bálticos'
  | 'Europa Central & DACH'
  | 'Europa Ocidental & LatAm'
  | 'Cirílico';

export interface DiagnosticChar {
  id: string;
  char: string;
  group: CharGroup;
  countries: CountryCode[];
  note: string;
}

export interface NonLatinScriptCard {
  id: string;
  name: string;
  countries: CountryCode[];
  duelId: string;
  sample: string;
  rule3s: string;
  clues: string[];
}

export const CHAR_GROUPS: CharGroup[] = [
  'Nórdicos & Bálticos',
  'Europa Central & DACH',
  'Europa Ocidental & LatAm',
  'Cirílico',
];

export const DIAGNOSTIC_CHARS: DiagnosticChar[] = [
  // Nórdicos & Bálticos
  {
    id: 'char-aa',
    char: 'å',
    group: 'Nórdicos & Bálticos',
    countries: ['SE', 'NO', 'DK'],
    note: 'Presente no sueco, norueguês e dinamarquês; NÃO existe no finlandês nem no estoniano.',
  },
  {
    id: 'char-ae-dots',
    char: 'ä',
    group: 'Nórdicos & Bálticos',
    countries: ['SE', 'FI', 'EE', 'DE', 'AT', 'CH', 'SK'],
    note: 'Comum em sueco, finlandês, estoniano e alemão (não existe no norueguês nem no dinamarquês).',
  },
  {
    id: 'char-oe-dots',
    char: 'ö',
    group: 'Nórdicos & Bálticos',
    countries: ['SE', 'FI', 'EE', 'IS', 'DE', 'AT', 'CH', 'HU'],
    note: 'Suécia, Finlândia, Estônia, Islândia, DACH e Hungria usam ö (Noruega e Dinamarca usam ø).',
  },
  {
    id: 'char-ae-lig',
    char: 'æ',
    group: 'Nórdicos & Bálticos',
    countries: ['NO', 'DK', 'IS'],
    note: 'Presente na Noruega, Dinamarca e Islândia (Suécia e Finlândia usam ä).',
  },
  {
    id: 'char-oslash',
    char: 'ø',
    group: 'Nórdicos & Bálticos',
    countries: ['NO', 'DK'],
    note: 'Exclusiva da Noruega e Dinamarca (Noruega tem montanhas e linha central amarela; Dinamarca é plana).',
  },
  {
    id: 'char-thorn-eth',
    char: 'þ / ð',
    group: 'Nórdicos & Bálticos',
    countries: ['IS'],
    note: 'Exclusivas da Islândia no GeoGuessr moderno!',
  },
  {
    id: 'char-macron',
    char: 'ā / ē / ī / ū',
    group: 'Nórdicos & Bálticos',
    countries: ['LV', 'LT'],
    note: 'ā, ē, ī são exclusivas da Letônia nos Bálticos (ū aparece em Letônia e Lituânia).',
  },
  {
    id: 'char-edot',
    char: 'ė',
    group: 'Nórdicos & Bálticos',
    countries: ['LT'],
    note: 'E com ponto acima é exclusivo da Lituânia na Europa.',
  },
  {
    id: 'char-otilde-ee',
    char: 'õ',
    group: 'Nórdicos & Bálticos',
    countries: ['EE', 'BR', 'PT'],
    note: 'Na Europa do Norte/Leste, "õ" crava a Estônia (também existe em Português).',
  },

  // Europa Central & DACH
  {
    id: 'char-eszett',
    char: 'ß',
    group: 'Europa Central & DACH',
    countries: ['DE', 'AT'],
    note: 'Exclusiva da Alemanha e Áustria (Suíça aboliu o ß e escreve "Strasse").',
  },
  {
    id: 'char-lstroke',
    char: 'ł',
    group: 'Europa Central & DACH',
    countries: ['PL'],
    note: 'Exclusiva do polonês neste grupo — tem som parecido com "w"/"u". Se aparecer, descarte CZ e SK.',
  },
  {
    id: 'char-zz',
    char: 'ż / ź',
    group: 'Europa Central & DACH',
    countries: ['PL'],
    note: 'Z com ponto acima (ż) ou acento agudo (ź) são exclusivos da Polônia (CZ/SK usam ž com caron).',
  },
  {
    id: 'char-ogonek',
    char: 'ą / ę',
    group: 'Europa Central & DACH',
    countries: ['PL', 'LT'],
    note: 'Vogais nasais com "rabinho" embaixo (ogonek) aparecem apenas em Polônia e Lituânia.',
  },
  {
    id: 'char-rcaron',
    char: 'ř',
    group: 'Europa Central & DACH',
    countries: ['CZ'],
    note: 'Letra EXCLUSIVA do tcheco no mundo inteiro! Crava República Tcheca na hora.',
  },
  {
    id: 'char-ecaron',
    char: 'ě',
    group: 'Europa Central & DACH',
    countries: ['CZ'],
    note: 'Exclusiva da República Tcheca no trio PL / CZ / SK.',
  },
  {
    id: 'char-uring',
    char: 'ů',
    group: 'Europa Central & DACH',
    countries: ['CZ'],
    note: 'U com bolinha em cima é exclusivo da República Tcheca no trio PL / CZ / SK.',
  },
  {
    id: 'char-lcaron',
    char: 'ľ / ĺ',
    group: 'Europa Central & DACH',
    countries: ['SK'],
    note: 'Exclusivas da Eslováquia no trio PL / CZ / SK (junto com a palavra "Ulica" terminando em A).',
  },
  {
    id: 'char-ocirc',
    char: 'ô',
    group: 'Europa Central & DACH',
    countries: ['SK', 'FR', 'PT'],
    note: 'No Leste Europeu, o "ô" crava Eslováquia (também aparece no francês e português).',
  },
  {
    id: 'char-double-acute',
    char: 'ő / ű',
    group: 'Europa Central & DACH',
    countries: ['HU'],
    note: 'Acentos duplos inclinados são EXCLUSIVOS do húngaro (Hungria)!',
  },
  {
    id: 'char-ro-chars',
    char: 'ă / ș / ț',
    group: 'Europa Central & DACH',
    countries: ['RO'],
    note: 'A com breve (ă) e S/T com vírgula abaixo (ș, ț) cravam a Romênia.',
  },
  {
    id: 'char-hr-chars',
    char: 'ć / đ',
    group: 'Europa Central & DACH',
    countries: ['HR', 'BA', 'ME', 'PL'],
    note: 'Em idioma eslavo dos Bálcãs, ć e đ aparecem em Croácia, Bósnia e Montenegro (Eslovênia não usa!).',
  },

  // Europa Ocidental & LatAm
  {
    id: 'char-ccedil',
    char: 'ç',
    group: 'Europa Ocidental & LatAm',
    countries: ['BR', 'PT', 'FR', 'AL', 'ES'],
    note: 'Comum em Português (BR/PT), Francês (FR), Albanês (AL) e Catalão (ES).',
  },
  {
    id: 'char-tilde',
    char: 'ã / õ',
    group: 'Europa Ocidental & LatAm',
    countries: ['BR', 'PT'],
    note: 'Exclusivos do Português entre os idiomas românicos (BR × PT).',
  },
  {
    id: 'char-ntilde',
    char: 'ñ',
    group: 'Europa Ocidental & LatAm',
    countries: ['ES', 'CO', 'MX', 'UY', 'AR', 'CL', 'PY', 'PE', 'EC', 'BO', 'GT', 'CR', 'PA', 'DO', 'PR'],
    note: 'Assinatura universal do Espanhol (Espanha, América Latina e Caribe hispânico).',
  },
  {
    id: 'char-al-edots',
    char: 'ë',
    group: 'Europa Ocidental & LatAm',
    countries: ['AL', 'NL', 'FR'],
    note: 'Extremamente frequente no albanês (em quase toda placa de cidade/rua) e aparece no holandês/francês.',
  },
  {
    id: 'char-tr-chars',
    char: 'ğ / ş / ı',
    group: 'Europa Ocidental & LatAm',
    countries: ['TR'],
    note: 'G com breve (ğ), S com cedilha (ş) e "ı" sem pingo cravam a Turquia imediatamente.',
  },
  {
    id: 'char-vn-chars',
    char: 'ệ / ồ / ữ',
    group: 'Europa Ocidental & LatAm',
    countries: ['VN'],
    note: 'Vogais latinas com DOIS acentos empilhados (e letra đ) são exclusivas do Vietnã.',
  },

  // Cirílico
  {
    id: 'char-yi',
    char: 'ї',
    group: 'Cirílico',
    countries: ['UA'],
    note: 'I com dois pontos é EXCLUSIVO do ucraniano — bandeira instantânea da Ucrânia no cirílico.',
  },
  {
    id: 'char-ye-ua',
    char: 'є',
    group: 'Cirílico',
    countries: ['UA'],
    note: 'E arredondado virado para a direita: exclusivo do ucraniano.',
  },
  {
    id: 'char-i-ua',
    char: 'і',
    group: 'Cirílico',
    countries: ['UA'],
    note: 'O "i" com um ponto aparece no cirílico ucraniano (russo e búlgaro usam и).',
  },
  {
    id: 'char-hard',
    char: 'ъ',
    group: 'Cirílico',
    countries: ['BG', 'RU'],
    note: 'Muito frequente no meio das palavras em búlgaro (ex.: България) e raro no russo.',
  },
  {
    id: 'char-dj',
    char: 'ђ / ћ',
    group: 'Cirílico',
    countries: ['RS', 'BA'],
    note: 'Exclusivas do cirílico sérvio (Sérvia e Republika Srpska na Bósnia)!',
  },
  {
    id: 'char-lj',
    char: 'љ / њ',
    group: 'Cirílico',
    countries: ['RS', 'MK'],
    note: 'Ligaduras usadas no sérvio e no macedônio (não existem no russo, ucraniano ou búlgaro).',
  },
  {
    id: 'char-mk-chars',
    char: 'ѓ / ќ / ѕ',
    group: 'Cirílico',
    countries: ['MK'],
    note: 'Exclusivas da Macedônia do Norte!',
  },
  {
    id: 'char-yery',
    char: 'ы / э',
    group: 'Cirílico',
    countries: ['RU', 'MN'],
    note: 'Presentes no russo e no mongol (não existem no ucraniano, sérvio, macedônio nem no búlgaro).',
  },
  {
    id: 'char-mn-chars',
    char: 'ө / ү',
    group: 'Cirílico',
    countries: ['MN', 'KZ', 'KG'],
    note: 'Aparecem no cirílico da Mongólia, Cazaquistão e Quirguistão (separe pelo carro/rack e placa!).',
  },
  {
    id: 'char-kz-chars',
    char: 'қ / ғ / ң / ә',
    group: 'Cirílico',
    countries: ['KZ'],
    note: 'Conjunto clássico do cirílico cazaque (junto com pickup branca Gen 4 na estepe).',
  },
];

export const NON_LATIN_SCRIPTS: NonLatinScriptCard[] = [
  {
    id: 'japanese',
    name: 'Japonês (Kana + Kanji)',
    countries: ['JP'],
    duelId: 'asia-oriental',
    sample: '止まれ • 東京都 • の・あ・い',
    rule3s: 'Mistura ideogramas densos (Kanji) com traços simples e curvos (の, あ, い, と).',
    clues: [
      'A letra "の" (no) aparece em quase toda placa de loja ou endereço.',
      'Placa de parada triangular vermelha invertida escrita 止まれ.',
      'Carros sempre na mão esquerda.',
    ],
  },
  {
    id: 'korean',
    name: 'Coreano (Hangul)',
    countries: ['KR'],
    duelId: 'asia-oriental',
    sample: '서울특별시 • 정지 • 안녕',
    rule3s: 'Cheio de CÍRCULOS (ㅇ) e ovais dentro de blocos geométricos quadrados.',
    clues: [
      'Nenhuma outra escrita asiática repete tantos círculos simétricos.',
      'Placas de rua retangulares azuis com nome coreano + romanizado.',
      'Carros na mão direita.',
    ],
  },
  {
    id: 'chinese-tw',
    name: 'Chinês Tradicional (Taiwan)',
    countries: ['TW'],
    duelId: 'asia-oriental',
    sample: '台北市 • 慢 • 中山路',
    rule3s: 'Apenas ideogramas quadrados e densos — SEM círculos (KR) e SEM Kana simples (JP).',
    clues: [
      'Sem traços curvos simples como の ou あ.',
      'Combine com postes listrados diagonais preto/amarelo até o chão.',
      'Carros na mão direita.',
    ],
  },
  {
    id: 'thai',
    name: 'Tailandês',
    countries: ['TH'],
    duelId: 'sudeste-asiatico',
    sample: 'กรุงเทพมหานคร • หยุด',
    rule3s: 'Letras finas e verticais com pequenas BOLINHAS nas pontas, escritas sem espaços.',
    clues: [
      'Praticamente todo caractere tem um pequeno laço/bolinha redonda.',
      'Não há espaços separando palavras nas frases.',
      'Carros na mão esquerda + postes quadrados com furos.',
    ],
  },
  {
    id: 'khmer',
    name: 'Khmer (Camboja)',
    countries: ['KH'],
    duelId: 'sudeste-asiatico',
    sample: 'ភ្នំពេញ • ឈប់',
    rule3s: 'Caracteres mais largos com "coroas" onduladas no topo, sem as bolinhas do tailandês.',
    clues: [
      'Topo das letras lembra pequenos zigue-zagues ou coroas.',
      'Muito frequente em placas azuis de partidos ou outdoors de cerveja.',
      'Carros na MÃO DIREITA (separa de Tailândia, Indonésia e Malásia).',
    ],
  },
  {
    id: 'cyrillic',
    name: 'Cirílico (RU × UA × BG × RS × MK)',
    countries: ['RU', 'UA', 'BG', 'RS', 'MK'],
    duelId: 'cirilico-leste',
    sample: 'УЛИЦА • ВУЛИЦЯ • СРБИЈА',
    rule3s: 'ї/є/і → Ucrânia | ђ/ћ → Sérvia | ѓ/ќ/ѕ → Macedônia | ъ + placa UE → Bulgária | ы/э → Rússia.',
    clues: [
      'Compare "Rua": Улица (RU/BG/MK) vs Вулиця (UA) vs Улица/Ulica (RS).',
      'Bulgária é a única do grupo com faixa azul oficial da UE na placa de carro.',
      'Ucrânia tem o Google Car vermelho em boa parte da cobertura.',
    ],
  },
  {
    id: 'greek',
    name: 'Alfabeto Grego (Grécia)',
    countries: ['GR'],
    duelId: 'balcas-sul-grecia',
    sample: 'ΟΔΟΣ • ΑΘΗΝΑ • Ω Σ Δ Π Λ',
    rule3s: 'Letras gregas clássicas (Ω, Σ, Δ, Λ, Θ) misturadas com inglês nas placas azuis.',
    clues: [
      'Único país no GeoGuessr que usa o alfabeto grego.',
      'Placas direcionais azuis com texto grego em amarelo e inglês em branco.',
      'Carros usam placa da União Europeia (GR).',
    ],
  },
  {
    id: 'arabic',
    name: 'Árabe (TN × JO × AE × OM × QA × IL)',
    countries: ['TN', 'JO', 'AE', 'OM', 'QA', 'IL'],
    duelId: 'oriente-medio-eurasia',
    sample: 'تونس • عمّان • دبي • مسقط • قطر',
    rule3s: 'Francês + placa preta → TN | Hebraico → IL | Placa amarela + montanhas → OM | Faixa bordô → QA | Carro preto → JO | Dubai → AE.',
    clues: [
      'Escrita cursiva contínua da direita para a esquerda.',
      'Combine o segundo idioma (Francês/Inglês/Hebraico) com a cor da placa do carro (preta TN, amarela IL/OM, bordô QA, branca JO/AE).',
    ],
  },
  {
    id: 'hebrew',
    name: 'Hebraico (Israel)',
    countries: ['IL'],
    duelId: 'oriente-medio-eurasia',
    sample: 'ירושלים • תל אביב • רחוב',
    rule3s: 'Letras quadradas e separadas (sem ligação cursiva) sempre acompanhadas de placas de carro AMARELAS.',
    clues: [
      'Único país do mundo com hebraico oficial.',
      'Placas rodoviárias trilíngues: Hebraico + Árabe + Inglês.',
    ],
  },
  {
    id: 'indic',
    name: 'Devanagari & Bengali (IN × BD)',
    countries: ['IN', 'BD'],
    duelId: 'asia-meridional',
    sample: 'भारत • ঢাকা • সড়ক',
    rule3s: 'Barra horizontal ligando o topo das letras: com SHITCAM → Índia; imagem nítida + placas de carro em Bengali → Bangladesh.',
    clues: [
      'Devanagari (Hindi) tem traços mais retos; Bengali tem mais formas triangulares.',
      'No sul da Índia aparecem escritas sem barra no topo (Tâmil, Telugu, Kannada, Malayalam).',
    ],
  },
  {
    id: 'sinhala',
    name: 'Cingalês / Sinhala (Sri Lanka)',
    countries: ['LK'],
    duelId: 'asia-meridional',
    sample: 'ශ්‍රී ලංකාව • කොළඹ',
    rule3s: 'Letras extremamente REDONDAS parecendo caracóis/amendoins + carro listrado azul-branco-vermelho.',
    clues: [
      'Praticamente sem linhas retas — só curvas redondas.',
      'Quase sempre aparece junto com Tâmil e Inglês ("Mawatha").',
    ],
  },
  {
    id: 'georgian',
    name: 'Georgiano / Mkhedruli (Geórgia)',
    countries: ['GE'],
    duelId: 'oriente-medio-eurasia',
    sample: 'საქართველო • თბილისი • ა ბ გ ქ ღ',
    rule3s: 'Letras redondas com ganchos e voltas que lembram pequenos corações/macarrãozinho — exclusivo da Geórgia!',
    clues: [
      'Não tem letras maiúsculas nem barra horizontal ligando o topo (separa de escritas indianas).',
      'Aparece junto com inglês nas placas azuis/verdes e canos de gás amarelos nas ruas.',
      'Placas de carro brancas com faixa azul "GE" à esquerda.',
    ],
  },
];
