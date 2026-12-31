import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  ArrowUpRight,
  Award,
  BookOpen,
  Calendar,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  Flame,
  Keyboard,
  Map as MapIcon,
  Medal,
  RotateCcw,
  Sparkles,
  Target,
  Trash2,
  Trophy,
  XCircle,
} from 'lucide-react';
import { COUNTRIES, COUNTRIES_BY_CODE } from '../data/countries';
import { BRAZIL_DDDS } from '../data/brazilDdds';
import { DIAGNOSTIC_CHARS } from '../data/scripts';
import { VEGETATION_DUELS, VEGETATION_ITEMS } from '../data/vegetation';
import { ClueCategory, CountryCode } from '../types/geo';
import { CountryFlag } from './CountryFlag';
import { QuizAnswerMap, QuizMapTarget } from './QuizAnswerMap';
import { VisualClueSvg } from './VisualClueSvg';

export type QuizCategoryId =
  | 'daily'
  | 'mixed'
  | 'googleCar'
  | 'vegetation'
  | 'clues'
  | 'scripts'
  | 'ddds';
type CoreTopicId = Exclude<QuizCategoryId, 'mixed' | 'daily'>;

interface DailyRecord {
  score: number;
  correctCount: number;
  totalQuestions: number;
  durationSec: number;
  grid: string;
  tierDivision: string;
  tierTitle: string;
}

interface DailyStorageState {
  lastDate: string | null;
  streak: number;
  completedByDate: Record<string, DailyRecord>;
}

const DAILY_STORAGE_KEY = 'geoguia_daily_challenge_v1';

function getTodayDateKey(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function getYesterdayDateKey(): string {
  const now = new Date();
  now.setDate(now.getDate() - 1);
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function getTodayBrLabel(): string {
  const now = new Date();
  return `${String(now.getDate()).padStart(2, '0')}/${String(now.getMonth() + 1).padStart(2, '0')}/${now.getFullYear()}`;
}

function createSeededRng(seedStr: string): () => number {
  let h = 2166136261 >>> 0;
  for (let i = 0; i < seedStr.length; i++) {
    h ^= seedStr.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  let a = h >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function readDailyState(): DailyStorageState {
  try {
    const raw = window.localStorage.getItem(DAILY_STORAGE_KEY);
    if (!raw) return { lastDate: null, streak: 0, completedByDate: {} };
    const parsed = JSON.parse(raw) as DailyStorageState;
    return {
      lastDate: parsed.lastDate ?? null,
      streak: typeof parsed.streak === 'number' ? parsed.streak : 0,
      completedByDate: parsed.completedByDate ?? {},
    };
  } catch {
    return { lastDate: null, streak: 0, completedByDate: {} };
  }
}

interface QuizOption {
  id: string;
  label: string;
  sublabel?: string;
  countryCode?: CountryCode;
}

interface QuizQuestion {
  id: string;
  category: CoreTopicId;
  subTopic: string;
  categoryLabel: string;
  prompt: string;
  bigBadge?: string;
  svgId?: string;
  imageUrl?: string;
  imageCaption?: string;
  imageCredit?: string;
  options: QuizOption[];
  correctId: string;
  explanation: string;
  openCountryCode?: CountryCode;
  mapTarget: QuizMapTarget;
}

interface AnswerRecord {
  question: QuizQuestion;
  pickedId: string;
  pickedLabel: string;
  correctLabel: string;
  isCorrect: boolean;
}

interface RankingEntry {
  id: string;
  playerName: string;
  category: QuizCategoryId;
  categoryLabel: string;
  totalQuestions: number;
  correctCount: number;
  score: number; // 0 to 5000
  durationSec: number;
  tierTitle: string;
  tierBadgeBg: string;
  createdAt: string;
}

interface PlayerTier {
  id: string;
  division: string;
  title: string;
  congrats: string;
  summary: string;
  badgeBg: string;
  minPct: number;
}

const PLAYER_TIERS: PlayerTier[] = [
  {
    id: 'champion',
    division: 'DIVISÃO CHAMPION',
    title: 'Grão-Mestre do Atlas',
    congrats: 'Parabéns! Desempenho absurdo — leitura de nível competitivo!',
    summary:
      'Você bateu o olho nos detalhes mais difíceis de carro, vegetação, placas e DDDs quase sem errar.',
    badgeBg: 'bg-[#F4C430] text-[#171513]',
    minPct: 92,
  },
  {
    id: 'master',
    division: 'DIVISÃO MASTER',
    title: 'Jogador Pro de Campo',
    congrats: 'Parabéns! Excelente partida — você já joga em alto nível!',
    summary:
      'Sua base de metas está muito afiada. Lapidando apenas os detalhes abaixo você chega em Champion.',
    badgeBg: 'bg-[#0B5D3B] text-white',
    minPct: 80,
  },
  {
    id: 'gold',
    division: 'DIVISÃO OURO',
    title: 'Explorador Avançado',
    congrats: 'Muito bom! Você já domina boa parte das pistas principais!',
    summary:
      'Você acerta com segurança os clássicos, mas ainda perde pontos importantes em algumas categorias.',
    badgeBg: 'bg-[#1D4ED8] text-white',
    minPct: 64,
  },
  {
    id: 'silver',
    division: 'DIVISÃO PRATA',
    title: 'Viajante de Campo',
    congrats: 'Boa partida! Sua leitura geográfica já saiu do zero!',
    summary:
      'Você já reconhece vários padrões, mas vale revisar os módulos recomendados abaixo para ganhar consistência.',
    badgeBg: 'bg-[#5D574C] text-white',
    minPct: 44,
  },
  {
    id: 'bronze',
    division: 'DIVISÃO BRONZE',
    title: 'Recruta do Atlas',
    congrats: 'Treino concluído! Todo jogador Pro começou exatamente daqui.',
    summary:
      'Use o resumo personalizado abaixo para estudar primeiro os temas em que mais escorregou e tente bater seu recorde!',
    badgeBg: 'bg-[#9A3412] text-white',
    minPct: 0,
  },
];

function getTierByAccuracy(pct: number): PlayerTier {
  return PLAYER_TIERS.find((t) => pct >= t.minPct) || PLAYER_TIERS[PLAYER_TIERS.length - 1];
}

function formatDuration(sec: number): string {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return m > 0 ? `${m}m${String(s).padStart(2, '0')}s` : `${s}s`;
}

const QUIZ_CATEGORIES: { id: QuizCategoryId; label: string; shortLabel: string }[] = [
  { id: 'daily', label: 'Desafio Diário (10Q)', shortLabel: 'Diário' },
  { id: 'mixed', label: 'Desafio Oficial (Misto)', shortLabel: 'Misto' },
  { id: 'googleCar', label: 'Google Car & Câmeras', shortLabel: 'Carros' },
  { id: 'vegetation', label: 'Vegetação & Paisagens', shortLabel: 'Vegetação' },
  { id: 'clues', label: 'Bollards, Postes & Placas', shortLabel: 'Pistas' },
  { id: 'scripts', label: 'Idiomas & Domínios', shortLabel: 'Idiomas' },
  { id: 'ddds', label: '67 DDDs do Brasil', shortLabel: 'DDDs BR' },
];

const TOPIC_META: Record<
  CoreTopicId,
  { label: string; tip: string; studyActionLabel: string }
> = {
  googleCar: {
    label: 'Google Car & Câmeras',
    tip: 'Foque em diferenciar fitas pretas (Gana × Reunião), racks (Guatemala × Rep. Dominicana × Curaçao × Mongólia), snorkel (Quênia) e caminhonetes Gen 4.',
    studyActionLabel: 'Revisar Pranchas de Google Car',
  },
  vegetation: {
    label: 'Vegetação & Paisagens',
    tip: 'Compare o formato da copa e o chão da estrada: Boreal nórdica × canadense × alpina, Babaçu × Carnaúba e Araucária × Pinheiro-manso.',
    studyActionLabel: 'Abrir Duelos de Vegetação',
  },
  clues: {
    label: 'Bollards, Linhas & Placas',
    tip: 'Olhe sempre primeiro para a cor da linha externa/central e o formato dos bollards e placas de velocidade/parada.',
    studyActionLabel: 'Abrir Catálogo de Pistas',
  },
  scripts: {
    label: 'Idiomas, Letras & Domínios',
    tip: 'Memorize as letras que matam o país em 1 segundo (ø, ř, ł, ї, ħ, þ) e os domínios finais (.za, .hr, .si, .ee, .cz).',
    studyActionLabel: 'Abrir Guia de Idiomas',
  },
  ddds: {
    label: '67 DDDs do Brasil',
    tip: 'Use a espiral geográfica do primeiro dígito: 1x SP → 2x RJ/ES → 3x MG → 4x PR/SC → 5x RS → 6x Centro-Oeste/TO/RO/AC → 7x BA/SE → 8x NE → 9x Norte/MA.',
    studyActionLabel: 'Abrir Mapa de DDDs',
  },
};

const CAR_META_CODES: CountryCode[] = [
  'GH',
  'RE',
  'KE',
  'NG',
  'GT',
  'DO',
  'CW',
  'MN',
  'EC',
  'KZ',
  'KG',
  'FO',
  'GL',
  'UA',
  'LK',
  'IN',
  'CH',
  'JP',
  'PA',
  'AR',
  'CO',
  'NA',
  'SN',
  'UG',
  'RW',
  'TN',
  'JO',
];

const QUESTION_COUNTS = [10, 25, 50] as const;
const RANKING_STORAGE_KEY = 'geoguia_quiz_ranking_v1';
const LAST_NICK_KEY = 'geoguia_quiz_nick_v1';

function shuffle<T>(arr: T[], rng: () => number = Math.random): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function buildGoogleCarQuestion(usedIds: Set<string>, rng: () => number = Math.random): QuizQuestion {
  const pool = CAR_META_CODES.map((c) => COUNTRIES_BY_CODE[c]).filter(Boolean);
  const unused = pool.filter((c) => !usedIds.has(`car-${c.code}`));
  const activePool = unused.length > 0 ? unused : pool;

  const withPhoto = activePool.filter((c) => Boolean(c.clues.googleCar.imageUrl));
  const sourcePool = withPhoto.length > 0 ? withPhoto : activePool;
  const target = sourcePool[Math.floor(rng() * sourcePool.length)] || pool[0];

  const distractors = shuffle(
    pool.filter((c) => c.code !== target.code),
    rng
  ).slice(0, 3);
  const options: QuizOption[] = shuffle([target, ...distractors], rng).map((c) => ({
    id: c.code,
    label: c.name,
    sublabel: `${c.continent} • Mão ${c.drivingSide}`,
    countryCode: c.code,
  }));

  return {
    id: `car-${target.code}`,
    category: 'googleCar',
    subTopic: `Google Car (${target.continent})`,
    categoryLabel: 'GOOGLE CAR & CÂMERA',
    prompt: 'Qual país ou território tem esta assinatura de Google Car / câmera?',
    svgId: target.clues.googleCar.svgId,
    imageUrl: target.clues.googleCar.imageUrl,
    imageCaption: target.clues.googleCar.imageCaption,
    imageCredit: target.clues.googleCar.imageCredit,
    options,
    correctId: target.code,
    explanation: `${target.name}: ${target.clues.googleCar.title} — ${target.clues.googleCar.summary}`,
    openCountryCode: target.code,
    mapTarget: { mode: 'world', acceptedCodes: [target.code], primaryLabel: target.name },
  };
}

function buildVegetationQuestion(usedIds: Set<string>, rng: () => number = Math.random): QuizQuestion {
  const allCols = VEGETATION_DUELS.flatMap((d) => d.columns.map((col) => ({ duel: d, col })));
  const unusedCols = allCols.filter((x) => !usedIds.has(`vcol-${x.col.id}`));
  const unusedSpecies = VEGETATION_ITEMS.filter((v) => !usedIds.has(`veg-${v.id}`));

  const useLandscapeDuel =
    unusedCols.length > 0 && (unusedSpecies.length === 0 || rng() < 0.5);

  if (useLandscapeDuel) {
    const picked = unusedCols[Math.floor(rng() * unusedCols.length)] || allCols[0];
    const sameDuelOthers = picked.duel.columns.filter((c) => c.id !== picked.col.id);
    const otherCols = shuffle(
      allCols.filter((x) => x.duel.id !== picked.duel.id).map((x) => x.col),
      rng
    );
    const distractors = [...shuffle(sameDuelOthers, rng), ...otherCols].slice(0, 3);

    const options: QuizOption[] = shuffle([picked.col, ...distractors], rng).map((col) => ({
      id: col.id,
      label: col.regionTitle,
      sublabel: col.subtitle,
      countryCode: col.countries[0],
    }));

    return {
      id: `vcol-${picked.col.id}`,
      category: 'vegetation',
      subTopic: picked.duel.shortTitle,
      categoryLabel: 'DUELO DE VEGETAÇÃO',
      prompt: 'A qual região/paisagem pertence esta vegetação?',
      svgId: picked.col.svgId,
      imageUrl: picked.col.imageUrl,
      imageCaption: picked.col.imageCaption,
      imageCredit: picked.col.imageCredit,
      options,
      correctId: picked.col.id,
      explanation: `${picked.col.regionTitle}: ${picked.col.canopyAndTrunks} ${picked.col.groundAndRoadside}`,
      openCountryCode: picked.col.countries[0],
      mapTarget: {
        mode: 'world',
        acceptedCodes: picked.col.countries,
        primaryLabel: picked.col.regionTitle,
      },
    };
  }

  const pool = unusedSpecies.length > 0 ? unusedSpecies : VEGETATION_ITEMS;
  const target = pool[Math.floor(rng() * pool.length)] || VEGETATION_ITEMS[0];
  const distractors = shuffle(
    VEGETATION_ITEMS.filter((v) => v.id !== target.id),
    rng
  ).slice(0, 3);

  const options: QuizOption[] = shuffle([target, ...distractors], rng).map((v) => ({
    id: v.id,
    label: v.name,
    sublabel: v.brazilRegions.length < 55 ? v.brazilRegions : v.scientificOrType,
    countryCode: v.countries[0],
  }));

  return {
    id: `veg-${target.id}`,
    category: 'vegetation',
    subTopic: 'Espécies & Biomas',
    categoryLabel: 'ESPÉCIE & BIOMA',
    prompt: 'Qual árvore ou formação vegetal aparece nesta imagem?',
    svgId: target.svgId,
    imageUrl: target.imageUrl,
    imageCaption: target.imageCaption,
    imageCredit: target.imageCredit,
    options,
    correctId: target.id,
    explanation: `${target.name}: ${target.silhouetteCue}`,
    openCountryCode: target.countries[0],
    mapTarget: {
      mode: 'world',
      acceptedCodes: target.countries,
      primaryLabel: target.countries.map((c) => COUNTRIES_BY_CODE[c]?.name || c).slice(0, 3).join(', '),
    },
  };
}

function buildVisualClueQuestion(
  usedIds: Set<string>,
  rng: () => number = Math.random,
  forcedCat?: ClueCategory
): QuizQuestion {
  const cats: { id: ClueCategory; label: string; subLabel: string }[] = [
    { id: 'bollards', label: 'BOLLARD (BALIZADOR)', subLabel: 'Bollards' },
    { id: 'poles', label: 'POSTE / INFRAESTRUTURA', subLabel: 'Postes & Infraestrutura' },
    { id: 'roadLines', label: 'LINHAS DE ESTRADA', subLabel: 'Linhas de Estrada' },
    { id: 'signs', label: 'PLACA DE TRÂNSITO', subLabel: 'Placas de Trânsito' },
    { id: 'plates', label: 'PLACA VEICULAR', subLabel: 'Placas Veiculares' },
  ];
  const chosenCat =
    (forcedCat && cats.find((c) => c.id === forcedCat)) ||
    cats[Math.floor(rng() * cats.length)];

  // Se houver 6+ países com foto real exclusiva nessa categoria (Bollards e Postes!), prioriza fotos reais!
  const byPhoto = new Map<string, typeof COUNTRIES>();
  COUNTRIES.forEach((c) => {
    const img = c.clues[chosenCat.id].imageUrl;
    if (img) {
      if (!byPhoto.has(img)) byPhoto.set(img, []);
      byPhoto.get(img)!.push(c);
    }
  });
  const uniquePhotoCountries = Array.from(byPhoto.entries())
    .filter(([, list]) => list.length === 1)
    .map(([, list]) => list[0]);

  const bySvg = new Map<string, typeof COUNTRIES>();
  COUNTRIES.forEach((c) => {
    const svg = c.clues[chosenCat.id].svgId;
    if (!bySvg.has(svg)) bySvg.set(svg, []);
    bySvg.get(svg)!.push(c);
  });

  const uniqueSvgCountries = Array.from(bySvg.entries())
    .filter(([, list]) => list.length <= 2)
    .map(([, list]) => list[0]);

  const basePool =
    uniquePhotoCountries.length >= 6
      ? uniquePhotoCountries
      : uniqueSvgCountries.length >= 6
        ? uniqueSvgCountries
        : COUNTRIES;
  const unused = basePool.filter((c) => !usedIds.has(`clue-${chosenCat.id}-${c.code}`));
  const pool = unused.length > 0 ? unused : basePool;
  const target = pool[Math.floor(rng() * pool.length)] || basePool[0];
  const targetSvg = target.clues[chosenCat.id].svgId;
  const targetImg = target.clues[chosenCat.id].imageUrl;

  const distractors = shuffle(
    basePool.filter(
      (c) =>
        c.code !== target.code &&
        (targetImg
          ? c.clues[chosenCat.id].imageUrl !== targetImg
          : c.clues[chosenCat.id].svgId !== targetSvg)
    ),
    rng
  ).slice(0, 3);

  const options: QuizOption[] = shuffle([target, ...distractors], rng).map((c) => ({
    id: c.code,
    label: c.name,
    sublabel: `${c.domain} • Mão ${c.drivingSide}`,
    countryCode: c.code,
  }));

  const clue = target.clues[chosenCat.id];
  return {
    id: `clue-${chosenCat.id}-${target.code}`,
    category: 'clues',
    subTopic: chosenCat.subLabel,
    categoryLabel: chosenCat.label,
    prompt: `Qual país tem esta característica de ${chosenCat.label.toLowerCase()}?`,
    svgId: clue.svgId,
    imageUrl: clue.imageUrl,
    imageCaption: clue.imageCaption,
    imageCredit: clue.imageCredit,
    options,
    correctId: target.code,
    explanation: `${target.name}: ${clue.title} — ${clue.summary}`,
    openCountryCode: target.code,
    mapTarget: { mode: 'world', acceptedCodes: [target.code], primaryLabel: target.name },
  };
}

function buildScriptsDomainQuestion(usedIds: Set<string>, rng: () => number = Math.random): QuizQuestion {
  const singleCountryChars = DIAGNOSTIC_CHARS.filter((ch) => ch.countries.length === 1);
  const charPoolBase = singleCountryChars.length >= 6 ? singleCountryChars : DIAGNOSTIC_CHARS;
  const unusedChars = charPoolBase.filter((ch) => !usedIds.has(`char-${ch.id}`));

  const askChar = unusedChars.length > 0 && rng() < 0.5;
  if (askChar) {
    const target = unusedChars[Math.floor(rng() * unusedChars.length)] || charPoolBase[0];
    const targetCode = target.countries[0];
    const targetCountry = COUNTRIES_BY_CODE[targetCode];

    const distractors = shuffle(
      COUNTRIES.filter((c) => !target.countries.includes(c.code)),
      rng
    ).slice(0, 3);

    const options: QuizOption[] = shuffle([targetCountry, ...distractors], rng).map((c) => ({
      id: c.code,
      label: c.name,
      sublabel: `${c.languages[0]} • ${c.domain}`,
      countryCode: c.code,
    }));

    return {
      id: `char-${target.id}`,
      category: 'scripts',
      subTopic: 'Letras & Acentos Exclusivos',
      categoryLabel: 'LETRA DIAGNÓSTICA',
      prompt: 'Qual país usa esta letra ou acento característico nas placas?',
      bigBadge: target.char,
      options,
      correctId: targetCountry.code,
      explanation: `A letra "${target.char}" (${target.group}): ${target.note}`,
      openCountryCode: targetCountry.code,
      mapTarget: {
        mode: 'world',
        acceptedCodes: target.countries,
        primaryLabel: targetCountry.name,
      },
    };
  }

  const domBase = COUNTRIES.filter((c) => c.domain.startsWith('.'));
  const unusedDom = domBase.filter((c) => !usedIds.has(`dom-${c.code}`));
  const pool = unusedDom.length > 0 ? unusedDom : domBase;
  const target = pool[Math.floor(rng() * pool.length)] || COUNTRIES[0];
  const distractors = shuffle(
    COUNTRIES.filter((c) => c.code !== target.code),
    rng
  ).slice(0, 3);

  const options: QuizOption[] = shuffle([target, ...distractors], rng).map((c) => ({
    id: c.code,
    label: c.name,
    sublabel: `${c.continent} • ${c.phoneCode}`,
    countryCode: c.code,
  }));

  return {
    id: `dom-${target.code}`,
    category: 'scripts',
    subTopic: 'Domínios de Internet',
    categoryLabel: 'DOMÍNIO DE INTERNET',
    prompt: 'Você viu um site em um caminhão terminando com este domínio. Qual é o país?',
    bigBadge: target.domain,
    options,
    correctId: target.code,
    explanation: `O domínio ${target.domain} pertence a ${target.name} (${target.phoneCode}). ${target.goldenTip}`,
    openCountryCode: target.code,
    mapTarget: { mode: 'world', acceptedCodes: [target.code], primaryLabel: target.name },
  };
}

function buildDddQuestion(usedIds: Set<string>, rng: () => number = Math.random): QuizQuestion {
  const unused = BRAZIL_DDDS.filter((d) => !usedIds.has(`ddd-${d.code}`));
  const pool = unused.length > 0 ? unused : BRAZIL_DDDS;
  const target = pool[Math.floor(rng() * pool.length)] || BRAZIL_DDDS[0];

  const sameFamily = shuffle(
    BRAZIL_DDDS.filter((d) => d.code !== target.code && d.family === target.family),
    rng
  ).slice(0, 1);
  const otherUfs = shuffle(
    BRAZIL_DDDS.filter(
      (d) =>
        d.code !== target.code &&
        d.uf !== target.uf &&
        !sameFamily.some((s) => s.code === d.code)
    ),
    rng
  ).slice(0, 3 - sameFamily.length);

  const options: QuizOption[] = shuffle([target, ...sameFamily, ...otherUfs], rng).map((d) => ({
    id: d.code,
    label: `${d.stateName} (${d.uf}) — ${d.area}`,
    sublabel: d.cities,
    countryCode: 'BR',
  }));

  return {
    id: `ddd-${target.code}`,
    category: 'ddds',
    subTopic: `DDDs Família ${target.family}`,
    categoryLabel: 'DDD DO BRASIL',
    prompt: 'Em qual Estado e sub-região do Brasil aparece este código DDD?',
    bigBadge: `(${target.code})`,
    options,
    correctId: target.code,
    explanation: `DDD (${target.code}) — ${target.stateName} (${target.uf}): ${target.area}. Polos: ${target.cities}.`,
    openCountryCode: 'BR',
    mapTarget: {
      mode: 'brazil',
      acceptedCodes: [target.uf.toLowerCase()],
      primaryLabel: `${target.stateName} (${target.uf})`,
    },
  };
}

function buildSessionDeck(category: QuizCategoryId, total: number): QuizQuestion[] {
  const usedIds = new Set<string>();
  const deck: QuizQuestion[] = [];

  if (category === 'daily') {
    const rng = createSeededRng(`geoguia-br-daily-${getTodayDateKey()}`);
    // 10 perguntas fixas do dia (mesmas para todos os jogadores!):
    // 2 Carros, 1 Bollard real, 1 Poste real, 2 Vegetações, 2 Idiomas/Domínios, 2 DDDs BR
    const dailyPlan: { topic: CoreTopicId; forcedClue?: ClueCategory }[] = [
      { topic: 'googleCar' },
      { topic: 'clues', forcedClue: 'bollards' },
      { topic: 'vegetation' },
      { topic: 'scripts' },
      { topic: 'ddds' },
      { topic: 'googleCar' },
      { topic: 'clues', forcedClue: 'poles' },
      { topic: 'vegetation' },
      { topic: 'scripts' },
      { topic: 'ddds' },
    ];
    for (const step of dailyPlan) {
      let q: QuizQuestion;
      switch (step.topic) {
        case 'googleCar':
          q = buildGoogleCarQuestion(usedIds, rng);
          break;
        case 'vegetation':
          q = buildVegetationQuestion(usedIds, rng);
          break;
        case 'clues':
          q = buildVisualClueQuestion(usedIds, rng, step.forcedClue);
          break;
        case 'scripts':
          q = buildScriptsDomainQuestion(usedIds, rng);
          break;
        case 'ddds':
          q = buildDddQuestion(usedIds, rng);
          break;
      }
      usedIds.add(q.id);
      deck.push(q);
    }
    return shuffle(deck, rng);
  }

  const coreTopics: CoreTopicId[] = ['googleCar', 'vegetation', 'clues', 'scripts', 'ddds'];

  for (let i = 0; i < total; i++) {
    const topic: CoreTopicId =
      category === 'mixed' ? coreTopics[i % coreTopics.length] : category;

    let q: QuizQuestion;
    switch (topic) {
      case 'googleCar':
        q = buildGoogleCarQuestion(usedIds);
        break;
      case 'vegetation':
        q = buildVegetationQuestion(usedIds);
        break;
      case 'clues':
        q = buildVisualClueQuestion(usedIds);
        break;
      case 'scripts':
        q = buildScriptsDomainQuestion(usedIds);
        break;
      case 'ddds':
        q = buildDddQuestion(usedIds);
        break;
    }
    usedIds.add(q.id);
    deck.push(q);
  }

  return category === 'mixed' ? shuffle(deck) : deck;
}

function readStoredRanking(): RankingEntry[] {
  try {
    const raw = window.localStorage.getItem(RANKING_STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

interface TrainingQuizArenaProps {
  onOpenCountry: (code: CountryCode) => void;
  onOpenStudyTopic?: (topic: CoreTopicId) => void;
}

export const TrainingQuizArena: React.FC<TrainingQuizArenaProps> = ({
  onOpenCountry,
  onOpenStudyTopic,
}) => {
  const [category, setCategory] = useState<QuizCategoryId>('mixed');
  const [answerMode, setAnswerMode] = useState<'choices' | 'nmpz'>('choices');
  const [targetCount, setTargetCount] = useState<number>(25);
  const [deck, setDeck] = useState<QuizQuestion[]>(() => buildSessionDeck('mixed', 25));
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [pickedId, setPickedId] = useState<string | null>(null);
  const [history, setHistory] = useState<AnswerRecord[]>([]);
  const [streak, setStreak] = useState<number>(0);
  const [maxStreak, setMaxStreak] = useState<number>(0);
  const [finished, setFinished] = useState<boolean>(false);

  // Timer
  const startTimeRef = useRef<number>(Date.now());
  const [elapsedSec, setElapsedSec] = useState<number>(0);

  // Ranking & Share state
  const [ranking, setRanking] = useState<RankingEntry[]>(() => readStoredRanking());
  const [dailyState, setDailyState] = useState<DailyStorageState>(() => readDailyState());
  const todayKey = getTodayDateKey();
  const todayDailyRecord = dailyState.completedByDate[todayKey] ?? null;
  const [showRankingPanel, setShowRankingPanel] = useState<boolean>(false);
  const [rankingFilter, setRankingFilter] = useState<QuizCategoryId | 'ALL'>('ALL');
  const [playerName, setPlayerName] = useState<string>(() => {
    try {
      return window.localStorage.getItem(LAST_NICK_KEY) || '';
    } catch {
      return '';
    }
  });
  const [savedToRanking, setSavedToRanking] = useState<boolean>(false);
  const [copiedShare, setCopiedShare] = useState<boolean>(false);

  useEffect(() => {
    if (finished) return;
    const timer = window.setInterval(() => {
      setElapsedSec(Math.max(1, Math.floor((Date.now() - startTimeRef.current) / 1000)));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [finished, deck]);

  const startNewSession = useCallback((nextCat: QuizCategoryId, nextCount: number) => {
    const resolvedCount = nextCat === 'daily' ? 10 : nextCount;
    setCategory(nextCat);
    setTargetCount(resolvedCount);
    setDeck(buildSessionDeck(nextCat, resolvedCount));
    setCurrentIndex(0);
    setPickedId(null);
    setHistory([]);
    setStreak(0);
    setMaxStreak(0);
    setFinished(false);
    setSavedToRanking(false);
    setCopiedShare(false);
    startTimeRef.current = Date.now();
    setElapsedSec(0);
  }, []);

  const question = deck[currentIndex] || deck[0];

  const handleAnswer = useCallback(
    (optionId: string) => {
      if (pickedId !== null || finished) return;
      setPickedId(optionId);

      const isCorrect = optionId === question.correctId;
      const pickedOpt = question.options.find((o) => o.id === optionId);
      const correctOpt = question.options.find((o) => o.id === question.correctId);

      setHistory((prev) => [
        ...prev,
        {
          question,
          pickedId: optionId,
          pickedLabel: pickedOpt?.label || optionId,
          correctLabel: correctOpt?.label || question.correctId,
          isCorrect,
        },
      ]);

      if (isCorrect) {
        const nextStreak = streak + 1;
        setStreak(nextStreak);
        if (nextStreak > maxStreak) setMaxStreak(nextStreak);
      } else {
        setStreak(0);
      }
    },
    [pickedId, finished, question, streak, maxStreak]
  );

  const handleMapConfirm = useCallback(
    (code: string, label: string) => {
      if (pickedId !== null || finished) return;
      setPickedId(code);

      const isCorrect = question.mapTarget.acceptedCodes.includes(code);
      setHistory((prev) => [
        ...prev,
        {
          question,
          pickedId: code,
          pickedLabel: label,
          correctLabel: question.mapTarget.primaryLabel,
          isCorrect,
        },
      ]);

      if (isCorrect) {
        const nextStreak = streak + 1;
        setStreak(nextStreak);
        if (nextStreak > maxStreak) setMaxStreak(nextStreak);
      } else {
        setStreak(0);
      }
    },
    [pickedId, finished, question, streak, maxStreak]
  );

  const isCurrentCorrect =
    pickedId !== null &&
    (answerMode === 'nmpz'
      ? question.mapTarget.acceptedCodes.includes(pickedId)
      : pickedId === question.correctId);

  const advanceNext = useCallback(() => {
    if (pickedId === null) return;
    if (currentIndex + 1 >= deck.length) {
      const duration = Math.max(1, Math.floor((Date.now() - startTimeRef.current) / 1000));
      setElapsedSec(duration);
      setFinished(true);
      if (category === 'daily') {
        const correctNow = history.filter((h) => h.isCorrect).length;
        const pctNow = deck.length > 0 ? Math.round((correctNow / deck.length) * 100) : 0;
        const scoreNow = deck.length > 0 ? Math.round((correctNow / deck.length) * 5000) : 0;
        const tierNow = getTierByAccuracy(pctNow);
        const gridNow = history.map((h) => (h.isCorrect ? '🟩' : '🟥')).join('');
        setDailyState((prev) => {
          const alreadyDoneToday = Boolean(prev.completedByDate[todayKey]);
          const nextStreak = alreadyDoneToday
            ? Math.max(1, prev.streak)
            : prev.lastDate === getYesterdayDateKey()
              ? prev.streak + 1
              : 1;
          const nextState: DailyStorageState = {
            lastDate: todayKey,
            streak: nextStreak,
            completedByDate: {
              ...prev.completedByDate,
              [todayKey]: prev.completedByDate[todayKey] ?? {
                score: scoreNow,
                correctCount: correctNow,
                totalQuestions: deck.length,
                durationSec: duration,
                grid: gridNow,
                tierDivision: tierNow.division,
                tierTitle: tierNow.title,
              },
            },
          };
          try {
            window.localStorage.setItem(DAILY_STORAGE_KEY, JSON.stringify(nextState));
          } catch {
            // ignore
          }
          return nextState;
        });
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      setCurrentIndex((i) => i + 1);
      setPickedId(null);
    }
  }, [pickedId, currentIndex, deck.length, category, history, todayKey]);

  // Keyboard shortcuts: 1-4 to answer, Enter/Space to advance
  useEffect(() => {
    if (finished) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (
        document.activeElement?.tagName === 'INPUT' ||
        document.activeElement?.tagName === 'TEXTAREA'
      ) {
        return;
      }
      if (pickedId === null) {
        if (answerMode === 'choices') {
          const idx = Number(e.key) - 1;
          if (idx >= 0 && idx < question.options.length) {
            e.preventDefault();
            handleAnswer(question.options[idx].id);
          }
        }
      } else if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        advanceNext();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [finished, pickedId, question, handleAnswer, advanceNext, answerMode]);

  // Computed stats
  const correctCount = useMemo(() => history.filter((h) => h.isCorrect).length, [history]);
  const accuracyPct = deck.length > 0 ? Math.round((correctCount / deck.length) * 100) : 0;
  // Pontuação oficial de 0 a 5000 (igual partida clássica de 5 rodadas do GeoGuessr!)
  const finalScore = deck.length > 0 ? Math.round((correctCount / deck.length) * 5000) : 0;
  const achievedTier = useMemo(() => getTierByAccuracy(accuracyPct), [accuracyPct]);

  const activeCategoryMeta = useMemo(
    () => QUIZ_CATEGORIES.find((c) => c.id === category) || QUIZ_CATEGORIES[0],
    [category]
  );

  // Breakdown of performance by topic / subTopic to tell the player what to train more
  const topicBreakdown = useMemo(() => {
    if (category === 'mixed' || category === 'daily') {
      const map = new Map<CoreTopicId, { total: number; correct: number }>();
      history.forEach((h) => {
        const cur = map.get(h.question.category) || { total: 0, correct: 0 };
        cur.total += 1;
        if (h.isCorrect) cur.correct += 1;
        map.set(h.question.category, cur);
      });
      return Array.from(map.entries())
        .map(([topicId, stats]) => ({
          key: topicId,
          topicId,
          label: TOPIC_META[topicId].label,
          tip: TOPIC_META[topicId].tip,
          studyLabel: TOPIC_META[topicId].studyActionLabel,
          total: stats.total,
          correct: stats.correct,
          pct: stats.total > 0 ? Math.round((stats.correct / stats.total) * 100) : 0,
        }))
        .sort((a, b) => a.pct - b.pct || b.total - a.total);
    }

    // Single-category breakdown by subTopic
    const subMap = new Map<string, { total: number; correct: number }>();
    history.forEach((h) => {
      const cur = subMap.get(h.question.subTopic) || { total: 0, correct: 0 };
      cur.total += 1;
      if (h.isCorrect) cur.correct += 1;
      subMap.set(h.question.subTopic, cur);
    });
    return Array.from(subMap.entries())
      .map(([subLabel, stats]) => ({
        key: subLabel,
        topicId: category as CoreTopicId,
        label: subLabel,
        tip: TOPIC_META[category as CoreTopicId].tip,
        studyLabel: TOPIC_META[category as CoreTopicId].studyActionLabel,
        total: stats.total,
        correct: stats.correct,
        pct: stats.total > 0 ? Math.round((stats.correct / stats.total) * 100) : 0,
      }))
      .sort((a, b) => a.pct - b.pct || b.total - a.total);
  }, [history, category]);

  const weakTopics = useMemo(
    () => topicBreakdown.filter((t) => t.pct < 80),
    [topicBreakdown]
  );
  const wrongAnswers = useMemo(() => history.filter((h) => !h.isCorrect), [history]);

  const handleSaveRanking = (e: React.FormEvent) => {
    e.preventDefault();
    if (savedToRanking) return;
    const cleanName = (playerName.trim() || 'Jogador BR').slice(0, 24);
    try {
      window.localStorage.setItem(LAST_NICK_KEY, cleanName);
    } catch {
      // ignore
    }

    const entry: RankingEntry = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      playerName: cleanName,
      category,
      categoryLabel:
        answerMode === 'nmpz'
          ? `${activeCategoryMeta.shortLabel} • NMPZ`
          : activeCategoryMeta.shortLabel,
      totalQuestions: deck.length,
      correctCount,
      score: finalScore,
      durationSec: elapsedSec,
      tierTitle: achievedTier.division.replace('DIVISÃO ', ''),
      tierBadgeBg: achievedTier.badgeBg,
      createdAt: new Date().toLocaleDateString('pt-BR'),
    };

    const nextList = [...ranking, entry]
      .sort((a, b) => b.score - a.score || a.durationSec - b.durationSec)
      .slice(0, 30);

    setRanking(nextList);
    setSavedToRanking(true);
    try {
      window.localStorage.setItem(RANKING_STORAGE_KEY, JSON.stringify(nextList));
    } catch {
      // ignore
    }
  };

  const handleClearRanking = () => {
    setRanking([]);
    try {
      window.localStorage.removeItem(RANKING_STORAGE_KEY);
    } catch {
      // ignore
    }
  };

  const handleCopyShare = () => {
    const grid = history.map((h) => (h.isCorrect ? '🟩' : '🟥')).join('');
    const modeTag = answerMode === 'nmpz' ? ' [NMPZ Mapa]' : '';
    const headerLine =
      category === 'daily'
        ? `GeoGuia BR — Desafio Diário (${getTodayBrLabel()})${modeTag}`
        : `GeoGuia BR — ${activeCategoryMeta.label} (${deck.length} perguntas)${modeTag}`;
    const text = [
      headerLine,
      `Nível: ${achievedTier.division} (${achievedTier.title})`,
      `Pontuação: ${finalScore} / 5000 pts (${correctCount}/${deck.length} • ${accuracyPct}%) em ${formatDuration(elapsedSec)}`,
      grid,
      category === 'daily'
        ? 'Faça o desafio de hoje: https://geoguia.kaversgames.com.br/?tab=training&sub=quiz'
        : 'Treine grátis em: https://geoguia.kaversgames.com.br/?tab=training&sub=quiz',
    ].join('\n');

    navigator.clipboard?.writeText(text).then(() => {
      setCopiedShare(true);
      setTimeout(() => setCopiedShare(false), 2500);
    });
  };

  const filteredRanking = useMemo(
    () =>
      rankingFilter === 'ALL'
        ? ranking
        : ranking.filter((r) => r.category === rankingFilter),
    [ranking, rankingFilter]
  );

  return (
    <div className="space-y-6">
      {/* ==================== TOP CONFIGURATION BAR ==================== */}
      <div className="bg-[#FAF7F0] border-2 border-[#171513] p-3.5 space-y-3">
        {/* Daily Challenge Highlight Banner */}
        <div className="p-3 bg-[#F3EFE6] border-2 border-[#171513] flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
          <div className="flex items-start sm:items-center gap-2.5 min-w-0">
            <span className="p-1.5 bg-[#F4C430] border border-[#171513] text-[#171513] shrink-0">
              <Calendar className="w-4 h-4" />
            </span>
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-display text-sm font-bold text-[#171513]">
                  Desafio Diário ({getTodayBrLabel()}) — Mesmas 10 perguntas para todos hoje!
                </span>
                {dailyState.streak > 0 && (
                  <span className="font-mono text-[10px] font-bold uppercase px-2 py-0.5 bg-[#C82323] text-white border border-[#171513] inline-flex items-center gap-1">
                    <Flame className="w-3 h-3" />
                    OFENSIVA: {dailyState.streak} {dailyState.streak === 1 ? 'DIA' : 'DIAS'}
                  </span>
                )}
                {todayDailyRecord && (
                  <span className="font-mono text-[10px] font-bold uppercase px-2 py-0.5 bg-[#0B5D3B] text-white border border-[#171513]">
                    ✓ HOJE: {todayDailyRecord.correctCount}/10 ({todayDailyRecord.score} PTS)
                  </span>
                )}
              </div>
              <p className="text-[11px] text-[#5D574C] leading-snug">
                Carros, bollards reais, postes reais, vegetação, idiomas e DDDs — compartilhe seu placar 🟩🟥 com amigos e lives.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => startNewSession('daily', 10)}
            className={`px-3.5 py-2 border-2 border-[#171513] font-mono text-xs font-bold uppercase shrink-0 cursor-pointer transition ${
              category === 'daily'
                ? 'bg-[#0B5D3B] text-white shadow-[2px_2px_0px_#171513]'
                : 'bg-[#F4C430] text-[#171513] hover:bg-[#171513] hover:text-[#F4C430] shadow-[2px_2px_0px_#171513]'
            }`}
          >
            {category === 'daily'
              ? 'Jogando Desafio de Hoje'
              : todayDailyRecord
                ? 'Rever Desafio de Hoje'
                : 'Jogar Desafio do Dia →'}
          </button>
        </div>

        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          {/* Category Pills */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0 sm:flex-wrap">
            {QUIZ_CATEGORIES.map((cat) => {
              const active = cat.id === category;
              return (
                <button
                  key={cat.id}
                  onClick={() => startNewSession(cat.id, cat.id === 'daily' ? 10 : targetCount)}
                  className={`px-3 py-1.5 border border-[#171513] font-mono text-xs font-bold uppercase whitespace-nowrap shrink-0 cursor-pointer transition ${
                    active
                      ? 'bg-[#171513] text-[#F4C430]'
                      : cat.id === 'daily'
                        ? 'bg-[#F4C430]/50 text-[#171513] hover:bg-[#F4C430]'
                        : 'bg-[#F3EFE6] text-[#171513] hover:bg-[#EAE3D2]'
                  }`}
                >
                  <span className="sm:hidden">{cat.shortLabel}</span>
                  <span className="hidden sm:inline">{cat.label}</span>
                </button>
              );
            })}
          </div>

          {/* Answer Mode Toggle + Question Count Selector + Ranking Toggle */}
          <div className="flex flex-wrap items-center gap-2 font-mono text-xs shrink-0">
            <div className="inline-flex border-2 border-[#171513] overflow-hidden">
              <button
                type="button"
                onClick={() => {
                  if (answerMode !== 'choices') {
                    setAnswerMode('choices');
                    startNewSession(category, targetCount);
                  }
                }}
                className={`px-2.5 py-1 font-bold uppercase cursor-pointer transition ${
                  answerMode === 'choices'
                    ? 'bg-[#171513] text-[#F4C430]'
                    : 'bg-[#F3EFE6] text-[#171513] hover:bg-[#EAE3D2]'
                }`}
              >
                4 Opções
              </button>
              <button
                type="button"
                onClick={() => {
                  if (answerMode !== 'nmpz') {
                    setAnswerMode('nmpz');
                    startNewSession(category, targetCount);
                  }
                }}
                className={`inline-flex items-center gap-1 px-2.5 py-1 font-bold uppercase cursor-pointer transition border-l border-[#171513] ${
                  answerMode === 'nmpz'
                    ? 'bg-[#0B5D3B] text-white'
                    : 'bg-[#F3EFE6] text-[#171513] hover:bg-[#F4C430]'
                }`}
                title="Modo NMPZ: sem alternativas — clique direto no país ou estado no mapa!"
              >
                <MapIcon className="w-3.5 h-3.5" />
                NMPZ (Mapa)
              </button>
            </div>

            {category !== 'daily' && (
              <>
                <span className="text-[#6E675B] font-bold uppercase">RODADA:</span>
                {QUESTION_COUNTS.map((cnt) => (
                  <button
                    key={cnt}
                    onClick={() => startNewSession(category, cnt)}
                    className={`px-2.5 py-1 border border-[#171513] font-bold cursor-pointer transition ${
                      targetCount === cnt
                        ? 'bg-[#0B5D3B] text-white'
                        : 'bg-[#F3EFE6] text-[#171513] hover:bg-[#EAE3D2]'
                    }`}
                  >
                    {cnt}Q
                  </button>
                ))}
              </>
            )}

            <button
              onClick={() => setShowRankingPanel((v) => !v)}
              className={`inline-flex items-center gap-1.5 px-3 py-1 border-2 border-[#171513] font-bold uppercase cursor-pointer transition ${
                showRankingPanel
                  ? 'bg-[#F4C430] text-[#171513]'
                  : 'bg-[#FAF7F0] text-[#171513] hover:bg-[#F4C430]'
              }`}
            >
              <Trophy className="w-3.5 h-3.5" />
              Ranking ({ranking.length})
            </button>
          </div>
        </div>
      </div>

      {/* ==================== OPTIONAL RANKING PANEL (DURING PLAY) ==================== */}
      {showRankingPanel && !finished && (
        <RankingBoard
          entries={filteredRanking}
          totalEntries={ranking.length}
          filter={rankingFilter}
          onFilterChange={setRankingFilter}
          onClear={handleClearRanking}
        />
      )}

      {/* ==================== SCREEN A: ACTIVE 25-QUESTION SESSION ==================== */}
      {!finished && (
        <div className="bg-[#FAF7F0] border-2 border-[#171513] shadow-[5px_5px_0px_#171513]">
          {/* Session Live Status Header */}
          <div className="p-4 sm:p-5 bg-[#171513] text-[#FAF7F0] space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-[#F4C430] inline-flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5" />
                  {activeCategoryMeta.label.toUpperCase()} • VALENDO ATÉ 5.000 PTS
                </span>
                <h2 className="font-display text-xl sm:text-2xl font-bold mt-0.5">
                  Pergunta {String(currentIndex + 1).padStart(2, '0')} de {deck.length}
                </h2>
              </div>

              <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-[#0B5D3B] text-white border border-[#FAF7F0]/30 font-bold">
                  ACERTOS: {correctCount}/{history.length}
                </span>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-[#2E2A25] text-[#F4C430] border border-[#FAF7F0]/20 font-bold">
                  <Flame className="w-3.5 h-3.5" />
                  SEQ: {streak}
                </span>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-[#2E2A25] text-[#FAF7F0] border border-[#FAF7F0]/20 font-bold">
                  <Clock className="w-3.5 h-3.5 text-[#F4C430]" />
                  {formatDuration(elapsedSec)}
                </span>
              </div>
            </div>

            {/* 25-Step Segmented Progress Track */}
            <div
              className="grid gap-1"
              style={{ gridTemplateColumns: `repeat(${deck.length}, minmax(0, 1fr))` }}
            >
              {deck.map((q, idx) => {
                const rec = history[idx];
                const isCurrent = idx === currentIndex;
                let barColor = 'bg-[#FAF7F0]/20';
                if (rec) {
                  barColor = rec.isCorrect ? 'bg-[#22C55E]' : 'bg-[#EF4444]';
                } else if (isCurrent) {
                  barColor = 'bg-[#F4C430]';
                }
                return <div key={q.id + idx} className={`h-2 transition-colors ${barColor}`} />;
              })}
            </div>
          </div>

          {/* Question Body */}
          <div className="p-4 sm:p-6 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-mono text-[11px] font-bold uppercase px-2 py-0.5 bg-[#F4C430] border border-[#171513] text-[#171513]">
                {question.categoryLabel}
              </span>
              <button
                onClick={() => startNewSession(category, targetCount)}
                className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-[#F3EFE6] border border-[#171513] hover:bg-[#EAE3D2] font-mono text-[11px] font-bold uppercase cursor-pointer transition"
              >
                <RotateCcw className="w-3 h-3" />
                Reiniciar Partida
              </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              {/* Left: Photo / SVG / Big Badge */}
              <div className="lg:col-span-5 space-y-3">
                <p className="font-display text-lg sm:text-xl font-bold text-[#171513] leading-snug">
                  {question.prompt}
                </p>

                {question.bigBadge ? (
                  <div className="bg-[#171513] text-[#F4C430] border-2 border-[#171513] py-10 px-6 text-center shadow-[4px_4px_0px_#0B5D3B]">
                    <div className="font-mono text-5xl sm:text-6xl font-bold tracking-tight">
                      {question.bigBadge}
                    </div>
                  </div>
                ) : (
                  question.svgId && (
                    <VisualClueSvg
                      svgId={question.svgId}
                      imageUrl={question.imageUrl}
                      imageCaption={question.imageCaption}
                      imageCredit={question.imageCredit}
                      alt={question.prompt}
                      hideSpoiler={pickedId === null}
                      className="w-full h-52 sm:h-60"
                    />
                  )
                )}

                <div className="hidden sm:flex items-center gap-2 font-mono text-[11px] text-[#6E675B]">
                  <Keyboard className="w-3.5 h-3.5" />
                  <span>
                    {answerMode === 'nmpz'
                      ? 'Clique no país/estado no mapa • Enter/Espaço para confirmar e avançar'
                      : 'Teclas 1–4 para marcar • Enter/Espaço para avançar'}
                  </span>
                </div>
              </div>

              {/* Right: 4 Options OR Interactive NMPZ Map + Instant Feedback */}
              <div className="lg:col-span-7 space-y-3">
                {answerMode === 'nmpz' ? (
                  <QuizAnswerMap
                    target={question.mapTarget}
                    answered={pickedId !== null}
                    pickedCode={pickedId}
                    onConfirm={handleMapConfirm}
                  />
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {question.options.map((opt, idx) => {
                      const isTarget = opt.id === question.correctId;
                      const isPicked = pickedId === opt.id;
                      const answered = pickedId !== null;

                      let styleClass =
                        'bg-[#F3EFE6] border-[#171513] text-[#171513] hover:bg-[#F4C430]/35';
                      if (answered) {
                        if (isTarget) {
                          styleClass = 'bg-[#0B5D3B] border-[#171513] text-white';
                        } else if (isPicked && !isTarget) {
                          styleClass = 'bg-[#C82323] border-[#171513] text-white';
                        } else {
                          styleClass = 'bg-[#F3EFE6] border-[#171513]/25 text-[#787166] opacity-55';
                        }
                      }

                      return (
                        <button
                          key={opt.id}
                          onClick={() => handleAnswer(opt.id)}
                          disabled={answered}
                          className={`p-3.5 border-2 text-left transition cursor-pointer flex items-start justify-between gap-2.5 ${styleClass}`}
                        >
                          <div className="flex items-start gap-2.5 min-w-0">
                            <span
                              className={`font-mono text-xs font-bold px-1.5 py-0.5 border border-[#171513] shrink-0 ${
                                answered && (isTarget || isPicked)
                                  ? 'bg-[#171513] text-[#F4C430]'
                                  : 'bg-[#FAF7F0] text-[#171513]'
                              }`}
                            >
                              {idx + 1}
                            </span>
                            <div className="min-w-0">
                              <div className="font-display text-sm sm:text-base font-bold leading-snug flex items-center gap-2">
                                {opt.countryCode && answered && (
                                  <CountryFlag code={opt.countryCode} name={opt.label} size="xs" />
                                )}
                                <span>{opt.label}</span>
                              </div>
                              {opt.sublabel && (
                                <div
                                  className={`text-xs mt-0.5 leading-snug ${
                                    answered && (isTarget || isPicked)
                                      ? 'text-white/85'
                                      : 'text-[#5D574C]'
                                  }`}
                                >
                                  {opt.sublabel}
                                </div>
                              )}
                            </div>
                          </div>
                          {answered && isTarget && <CheckCircle2 className="w-5 h-5 shrink-0" />}
                          {answered && isPicked && !isTarget && (
                            <XCircle className="w-5 h-5 shrink-0" />
                          )}
                        </button>
                      );
                    })}
                  </div>
                )}

                {pickedId !== null && (
                  <div className="bg-[#EAE3D2] border-2 border-[#171513] p-4 space-y-3">
                    <div className="text-sm text-[#171513] leading-relaxed">
                      <span
                        className={`font-mono text-xs font-bold uppercase px-2 py-0.5 mr-2 ${
                          isCurrentCorrect
                            ? 'bg-[#0B5D3B] text-white'
                            : 'bg-[#C82323] text-white'
                        }`}
                      >
                        {isCurrentCorrect ? '✓ ACERTOU!' : '✗ ERROU'}
                      </span>
                      {answerMode === 'nmpz' && !isCurrentCorrect && history[history.length - 1] && (
                        <span className="font-mono text-xs font-bold text-[#C82323] mr-2">
                          (Você clicou em {history[history.length - 1].pickedLabel})
                        </span>
                      )}
                      <span>{question.explanation}</span>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                      <span className="font-mono text-[11px] text-[#5D574C]">
                        {currentIndex + 1 === deck.length
                          ? 'Última pergunta respondida!'
                          : `Faltam ${deck.length - (currentIndex + 1)} perguntas`}
                      </span>

                      <button
                        onClick={advanceNext}
                        className="px-4 py-2 bg-[#171513] text-[#F4C430] border-2 border-[#171513] hover:bg-[#0B5D3B] hover:text-white font-mono text-xs font-bold uppercase cursor-pointer transition"
                      >
                        {currentIndex + 1 === deck.length
                          ? 'Ver Meu Nível & Diagnóstico →'
                          : 'Próxima Pergunta →'}
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ==================== SCREEN B: END-OF-SESSION CONGRATS, LEVEL, DIAGNOSIS & RANKING ==================== */}
      {finished && (
        <div className="space-y-6">
          {/* 1. CONGRATS & LEVEL CARD */}
          <section className="bg-[#FAF7F0] border-2 border-[#171513] shadow-[6px_6px_0px_#171513] overflow-hidden">
            <div className="p-6 sm:p-8 bg-[#171513] text-[#FAF7F0] grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
              <div className="lg:col-span-7 space-y-3">
                <span
                  className={`inline-flex items-center gap-1.5 font-mono text-xs font-bold uppercase px-3 py-1 border border-[#FAF7F0]/30 ${achievedTier.badgeBg}`}
                >
                  <Award className="w-4 h-4" />
                  {achievedTier.division} — {achievedTier.title.toUpperCase()}
                </span>

                <h2 className="font-display text-2xl sm:text-4xl font-bold text-white leading-tight">
                  {achievedTier.congrats}
                </h2>

                <p className="text-sm text-[#C9C1B2] leading-relaxed">{achievedTier.summary}</p>

                {/* Visual History Strip */}
                <div className="pt-2 flex flex-wrap gap-1.5">
                  {history.map((h, i) => (
                    <span
                      key={i}
                      title={`Q${i + 1}: ${h.isCorrect ? 'Acertou' : 'Errou'} (${h.correctLabel})`}
                      className={`w-6 h-6 font-mono text-[10px] font-bold flex items-center justify-center border border-[#171513] ${
                        h.isCorrect ? 'bg-[#22C55E] text-[#171513]' : 'bg-[#EF4444] text-white'
                      }`}
                    >
                      {i + 1}
                    </span>
                  ))}
                </div>
              </div>

              {/* Score Box (0 - 5000 pts) */}
              <div className="lg:col-span-5 bg-[#FAF7F0] text-[#171513] border-2 border-[#F4C430] p-5 space-y-4">
                <div className="text-center border-b-2 border-[#171513]/15 pb-3">
                  <span className="font-mono text-[11px] font-bold uppercase text-[#6E675B] block">
                    PONTUAÇÃO FINAL DA PARTIDA
                  </span>
                  <div className="font-mono text-4xl sm:text-5xl font-bold text-[#0B5D3B] mt-1">
                    {finalScore.toLocaleString('pt-BR')}{' '}
                    <span className="text-lg text-[#6E675B]">/ 5.000</span>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-2 text-center font-mono">
                  <div className="bg-[#F3EFE6] border border-[#171513]/25 p-2">
                    <span className="text-[10px] text-[#6E675B] block">ACERTOS</span>
                    <span className="text-sm font-bold">
                      {correctCount}/{deck.length} ({accuracyPct}%)
                    </span>
                  </div>
                  <div className="bg-[#F3EFE6] border border-[#171513]/25 p-2">
                    <span className="text-[10px] text-[#6E675B] block">MAIOR SEQ.</span>
                    <span className="text-sm font-bold">{maxStreak} seguidas</span>
                  </div>
                  <div className="bg-[#F3EFE6] border border-[#171513]/25 p-2">
                    <span className="text-[10px] text-[#6E675B] block">TEMPO</span>
                    <span className="text-sm font-bold">{formatDuration(elapsedSec)}</span>
                  </div>
                </div>

                {/* Save to Ranking Form */}
                {!savedToRanking ? (
                  <form onSubmit={handleSaveRanking} className="flex gap-2">
                    <input
                      type="text"
                      value={playerName}
                      onChange={(e) => setPlayerName(e.target.value)}
                      placeholder="Seu apelido p/ o Ranking..."
                      maxLength={24}
                      className="flex-1 min-w-0 px-3 py-2 bg-[#F3EFE6] border-2 border-[#171513] text-xs font-mono text-[#171513] placeholder:text-[#787166] focus:outline-none"
                    />
                    <button
                      type="submit"
                      className="px-3.5 py-2 bg-[#F4C430] text-[#171513] border-2 border-[#171513] hover:bg-[#171513] hover:text-[#F4C430] font-mono text-xs font-bold uppercase cursor-pointer shrink-0 transition"
                    >
                      Salvar Ranking
                    </button>
                  </form>
                ) : (
                  <div className="px-3 py-2 bg-[#0B5D3B] text-white font-mono text-xs font-bold text-center flex items-center justify-center gap-1.5">
                    <Check className="w-4 h-4" />
                    PARTIDA REGISTRADA NO RANKING!
                  </div>
                )}
              </div>
            </div>

            {/* Action Bar */}
            <div className="px-6 py-4 bg-[#EAE3D2] border-t-2 border-[#171513] flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap gap-2">
                <button
                  onClick={() => startNewSession(category, targetCount)}
                  className="inline-flex items-center gap-2 px-4 py-2 bg-[#0B5D3B] text-white border-2 border-[#171513] hover:bg-[#171513] hover:text-[#F4C430] font-mono text-xs font-bold uppercase cursor-pointer transition"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  Jogar Novamente ({targetCount} Perguntas)
                </button>

                <button
                  onClick={handleCopyShare}
                  className="inline-flex items-center gap-2 px-3.5 py-2 bg-[#FAF7F0] text-[#171513] border-2 border-[#171513] hover:bg-[#F4C430] font-mono text-xs font-bold uppercase cursor-pointer transition"
                >
                  {copiedShare ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#0B5D3B]" />
                      Resultado Copiado!
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      Compartilhar Resultado
                    </>
                  )}
                </button>
              </div>

              {weakTopics.length > 0 && category === 'mixed' && (
                <button
                  onClick={() => startNewSession(weakTopics[0].topicId, 25)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-[#F4C430] text-[#171513] border-2 border-[#171513] font-mono text-xs font-bold uppercase cursor-pointer hover:bg-white transition"
                >
                  <Target className="w-3.5 h-3.5" />
                  Focar Ponto Fraco: {weakTopics[0].label}
                </button>
              )}
            </div>
          </section>

          {/* 2. DIAGNOSIS: O QUE VOCÊ PRECISA TREINAR MAIS */}
          <section className="bg-[#FAF7F0] border-2 border-[#171513] shadow-[5px_5px_0px_#171513] p-5 sm:p-6 space-y-5">
            <div className="border-b-2 border-[#171513] pb-3 flex flex-col sm:flex-row sm:items-end justify-between gap-2">
              <div>
                <span className="font-mono text-[11px] font-bold uppercase tracking-widest text-[#C82323] inline-flex items-center gap-1.5">
                  <Target className="w-3.5 h-3.5" />
                  DIAGNÓSTICO DE DESEMPENHO
                </span>
                <h3 className="font-display text-2xl font-bold text-[#171513]">
                  Resumo do que você precisa treinar mais
                </h3>
              </div>
              <span className="font-mono text-xs text-[#6E675B]">
                ORDENADO DA MAIOR DIFICULDADE PARA O SEU PONTO FORTE
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {topicBreakdown.map((item) => {
                const needsWork = item.pct < 75;
                return (
                  <div
                    key={item.key}
                    className={`p-4 border-2 border-[#171513] flex flex-col justify-between gap-3 ${
                      needsWork ? 'bg-[#FEF2F2]' : 'bg-[#F3EFE6]'
                    }`}
                  >
                    <div className="space-y-2">
                      <div className="flex items-center justify-between gap-2">
                        <h4 className="font-display text-base font-bold text-[#171513]">
                          {item.label}
                        </h4>
                        <span
                          className={`font-mono text-xs font-bold px-2 py-0.5 border border-[#171513] shrink-0 ${
                            item.pct >= 80
                              ? 'bg-[#0B5D3B] text-white'
                              : item.pct >= 50
                                ? 'bg-[#F4C430] text-[#171513]'
                                : 'bg-[#C82323] text-white'
                          }`}
                        >
                          {item.correct}/{item.total} ({item.pct}%)
                        </span>
                      </div>

                      {/* Mini bar */}
                      <div className="h-2 bg-[#EAE3D2] border border-[#171513]/30">
                        <div
                          className={`h-full ${
                            item.pct >= 80
                              ? 'bg-[#0B5D3B]'
                              : item.pct >= 50
                                ? 'bg-[#D97706]'
                                : 'bg-[#C82323]'
                          }`}
                          style={{ width: `${item.pct}%` }}
                        />
                      </div>

                      <p className="text-xs text-[#2E2A25] leading-relaxed">
                        {needsWork ? (
                          <>
                            <strong className="text-[#C82323] font-mono uppercase">
                              Reforçar:{' '}
                            </strong>
                            {item.tip}
                          </>
                        ) : (
                          <>
                            <strong className="text-[#0B5D3B] font-mono uppercase">
                              Ponto forte:{' '}
                            </strong>
                            Ótima taxa de leitura nesse tema!
                          </>
                        )}
                      </p>
                    </div>

                    <div className="flex flex-wrap gap-2 pt-1">
                      <button
                        onClick={() => startNewSession(item.topicId, 25)}
                        className="px-2.5 py-1.5 bg-[#171513] text-[#F4C430] hover:bg-[#0B5D3B] hover:text-white font-mono text-[11px] font-bold uppercase cursor-pointer transition"
                      >
                        Treinar 25 desse tema
                      </button>
                      {onOpenStudyTopic && (
                        <button
                          onClick={() => onOpenStudyTopic(item.topicId)}
                          className="inline-flex items-center gap-1 px-2.5 py-1.5 bg-[#FAF7F0] border border-[#171513] hover:bg-[#F4C430] font-mono text-[11px] font-bold uppercase cursor-pointer transition"
                        >
                          <BookOpen className="w-3 h-3" />
                          {item.studyLabel}
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Missed Questions Review */}
            {wrongAnswers.length > 0 && (
              <div className="pt-4 border-t-2 border-[#171513]/20 space-y-3">
                <div className="flex items-center gap-2 font-mono text-xs font-bold uppercase text-[#171513]">
                  <AlertTriangle className="w-4 h-4 text-[#C82323]" />
                  <span>REVISÃO RÁPIDA DAS {wrongAnswers.length} QUESTÕES QUE VOCÊ ERROU:</span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 max-h-[380px] overflow-y-auto pr-1">
                  {wrongAnswers.map((item, idx) => (
                    <div
                      key={idx}
                      className="p-3.5 bg-[#F3EFE6] border border-[#171513]/40 space-y-1.5 text-xs"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-[10px] font-bold uppercase px-1.5 py-0.5 bg-[#171513] text-[#F4C430]">
                          {item.question.categoryLabel}
                        </span>
                        {item.question.openCountryCode && (
                          <button
                            onClick={() => onOpenCountry(item.question.openCountryCode!)}
                            className="font-mono text-[10px] font-bold text-[#0B5D3B] hover:underline inline-flex items-center gap-0.5 cursor-pointer"
                          >
                            Ver guia <ArrowUpRight className="w-3 h-3" />
                          </button>
                        )}
                      </div>
                      <div className="text-[#C82323] line-through">
                        Você marcou: {item.pickedLabel}
                      </div>
                      <div className="font-bold text-[#0B5D3B]">
                        Correta: {item.correctLabel}
                      </div>
                      <p className="text-[#433E36] leading-snug">{item.question.explanation}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </section>

          {/* 3. RANKING BOARD */}
          <RankingBoard
            entries={filteredRanking}
            totalEntries={ranking.length}
            filter={rankingFilter}
            onFilterChange={setRankingFilter}
            onClear={handleClearRanking}
          />
        </div>
      )}
    </div>
  );
};

const RankingBoard: React.FC<{
  entries: RankingEntry[];
  totalEntries: number;
  filter: QuizCategoryId | 'ALL';
  onFilterChange: (f: QuizCategoryId | 'ALL') => void;
  onClear: () => void;
}> = ({ entries, totalEntries, filter, onFilterChange, onClear }) => (
  <section className="bg-[#FAF7F0] border-2 border-[#171513] shadow-[5px_5px_0px_#171513] overflow-hidden">
    <div className="p-4 sm:p-5 bg-[#171513] text-[#FAF7F0] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
      <div>
        <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-[#F4C430] inline-flex items-center gap-1.5">
          <Trophy className="w-3.5 h-3.5" />
          QUADRO DE HONRA &amp; DIVISÕES (0 A 5.000 PTS)
        </span>
        <h3 className="font-display text-xl font-bold mt-0.5">
          Ranking de Partidas &amp; Metas de Nível
        </h3>
      </div>

      {totalEntries > 0 && (
        <button
          onClick={onClear}
          className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-[#2E2A25] text-[#C9C1B2] hover:bg-[#C82323] hover:text-white font-mono text-[11px] uppercase cursor-pointer self-start sm:self-auto transition"
          title="Limpar histórico local do ranking"
        >
          <Trash2 className="w-3 h-3" />
          Limpar Histórico
        </button>
      )}
    </div>

    {/* Reference Division Benchmarks */}
    <div className="px-4 py-3 bg-[#EAE3D2] border-b-2 border-[#171513] flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono">
      <div className="flex flex-wrap items-center gap-2">
        <span className="font-bold text-[#171513]">PATENTES:</span>
        <span className="px-2 py-0.5 bg-[#F4C430] text-[#171513] border border-[#171513] font-bold">
          CHAMPION ≥ 4.600
        </span>
        <span className="px-2 py-0.5 bg-[#0B5D3B] text-white border border-[#171513] font-bold">
          MASTER ≥ 4.000
        </span>
        <span className="px-2 py-0.5 bg-[#1D4ED8] text-white border border-[#171513] font-bold">
          OURO ≥ 3.200
        </span>
        <span className="px-2 py-0.5 bg-[#5D574C] text-white border border-[#171513] font-bold">
          PRATA ≥ 2.200
        </span>
      </div>

      <div className="flex flex-wrap gap-1">
        <button
          onClick={() => onFilterChange('ALL')}
          className={`px-2 py-0.5 border border-[#171513] font-bold cursor-pointer ${
            filter === 'ALL' ? 'bg-[#171513] text-[#F4C430]' : 'bg-[#FAF7F0] text-[#171513]'
          }`}
        >
          TODOS
        </button>
        {QUIZ_CATEGORIES.map((c) => (
          <button
            key={c.id}
            onClick={() => onFilterChange(c.id)}
            className={`px-2 py-0.5 border border-[#171513] font-bold cursor-pointer ${
              filter === c.id ? 'bg-[#171513] text-[#F4C430]' : 'bg-[#FAF7F0] text-[#171513]'
            }`}
          >
            {c.shortLabel.toUpperCase()}
          </button>
        ))}
      </div>
    </div>

    {entries.length === 0 ? (
      <div className="p-8 text-center font-mono text-xs text-[#6E675B]">
        NENHUMA PARTIDA SALVA NESTE FILTRO AINDA. COMPLETE AS 25 PERGUNTAS E REGISTRE SEU RECORDE!
      </div>
    ) : (
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse text-xs">
          <thead>
            <tr className="bg-[#F3EFE6] border-b border-[#171513]/30 font-mono text-[10px] uppercase text-[#6E675B]">
              <th className="p-3">#</th>
              <th className="p-3">Jogador</th>
              <th className="p-3">Nível</th>
              <th className="p-3">Modo</th>
              <th className="p-3">Acertos</th>
              <th className="p-3">Tempo</th>
              <th className="p-3 text-right">Pontuação</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#171513]/15">
            {entries.slice(0, 15).map((row, idx) => (
              <tr key={row.id} className={idx === 0 ? 'bg-[#F4C430]/25 font-semibold' : ''}>
                <td className="p-3 font-mono font-bold text-[#171513]">
                  {idx === 0 ? (
                    <span className="inline-flex items-center gap-1 px-1.5 py-0.5 bg-[#F4C430] border border-[#171513]">
                      <Medal className="w-3 h-3" />1
                    </span>
                  ) : (
                    `#${idx + 1}`
                  )}
                </td>
                <td className="p-3 font-display text-sm font-bold text-[#171513]">
                  {row.playerName}
                </td>
                <td className="p-3">
                  <span
                    className={`font-mono text-[10px] font-bold uppercase px-2 py-0.5 border border-[#171513] ${row.tierBadgeBg}`}
                  >
                    {row.tierTitle}
                  </span>
                </td>
                <td className="p-3 font-mono text-[#433E36]">
                  {row.categoryLabel} ({row.totalQuestions}Q)
                </td>
                <td className="p-3 font-mono text-[#171513]">
                  {row.correctCount}/{row.totalQuestions}
                </td>
                <td className="p-3 font-mono text-[#5D574C]">
                  {formatDuration(row.durationSec)}
                </td>
                <td className="p-3 font-mono text-sm font-bold text-[#0B5D3B] text-right">
                  {row.score.toLocaleString('pt-BR')} pts
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    )}
  </section>
);
