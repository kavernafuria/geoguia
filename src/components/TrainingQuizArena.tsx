import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  ArrowUpRight,
  CheckCircle2,
  Flame,
  Keyboard,
  RotateCcw,
  Sparkles,
  Trophy,
  XCircle,
} from 'lucide-react';
import { COUNTRIES, COUNTRIES_BY_CODE } from '../data/countries';
import { BRAZIL_DDDS } from '../data/brazilDdds';
import { DIAGNOSTIC_CHARS } from '../data/scripts';
import { VEGETATION_DUELS, VEGETATION_ITEMS } from '../data/vegetation';
import { ClueCategory, CountryCode } from '../types/geo';
import { CountryFlag } from './CountryFlag';
import { VisualClueSvg } from './VisualClueSvg';

export type QuizCategoryId = 'mixed' | 'googleCar' | 'vegetation' | 'clues' | 'scripts' | 'ddds';

interface QuizOption {
  id: string;
  label: string;
  sublabel?: string;
  countryCode?: CountryCode;
}

interface QuizQuestion {
  id: string;
  category: Exclude<QuizCategoryId, 'mixed'>;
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
}

const QUIZ_CATEGORIES: { id: QuizCategoryId; label: string; shortLabel: string }[] = [
  { id: 'mixed', label: 'Desafio Misto', shortLabel: 'Misto' },
  { id: 'googleCar', label: 'Google Car & Câmeras', shortLabel: 'Carros' },
  { id: 'vegetation', label: 'Vegetação & Paisagens', shortLabel: 'Vegetação' },
  { id: 'clues', label: 'Bollards, Linhas & Placas', shortLabel: 'Pistas' },
  { id: 'scripts', label: 'Idiomas & Domínios', shortLabel: 'Idiomas' },
  { id: 'ddds', label: '67 DDDs do Brasil', shortLabel: 'DDDs BR' },
];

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
  'AU',
  'CO',
];

function shuffle<T>(arr: T[]): T[] {
  return [...arr].sort(() => Math.random() - 0.5);
}

function buildGoogleCarQuestion(prevId?: string): QuizQuestion {
  const pool = CAR_META_CODES.map((c) => COUNTRIES_BY_CODE[c]).filter(Boolean);
  // Prioriza ligeiramente países que já possuem foto real capturada
  const withPhoto = pool.filter((c) => Boolean(c.clues.googleCar.imageUrl));
  const usePhotoPool = withPhoto.length >= 4 && Math.random() < 0.65;
  const sourcePool = usePhotoPool ? withPhoto : pool;
  const candidates = sourcePool.filter((c) => `car-${c.code}` !== prevId);
  const target = candidates[Math.floor(Math.random() * candidates.length)] || pool[0];

  const distractors = shuffle(pool.filter((c) => c.code !== target.code)).slice(0, 3);
  const options: QuizOption[] = shuffle([target, ...distractors]).map((c) => ({
    id: c.code,
    label: c.name,
    sublabel: `${c.continent} • Mão ${c.drivingSide}`,
    countryCode: c.code,
  }));

  return {
    id: `car-${target.code}`,
    category: 'googleCar',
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
  };
}

function buildVegetationQuestion(prevId?: string): QuizQuestion {
  // Alterna entre espécies-chave (16 fotos) e duelos de paisagem (16 colunas com fotos)
  const useLandscapeDuel = Math.random() < 0.5;
  if (useLandscapeDuel) {
    const allCols = VEGETATION_DUELS.flatMap((d) =>
      d.columns.map((col) => ({ duel: d, col }))
    );
    const candidates = allCols.filter((x) => `vcol-${x.col.id}` !== prevId);
    const picked = candidates[Math.floor(Math.random() * candidates.length)] || allCols[0];

    const sameDuelOthers = picked.duel.columns.filter((c) => c.id !== picked.col.id);
    const otherCols = shuffle(
      allCols.filter((x) => x.duel.id !== picked.duel.id).map((x) => x.col)
    );
    const distractors = [...shuffle(sameDuelOthers), ...otherCols].slice(0, 3);

    const options: QuizOption[] = shuffle([picked.col, ...distractors]).map((col) => ({
      id: col.id,
      label: col.regionTitle,
      sublabel: col.subtitle,
      countryCode: col.countries[0],
    }));

    return {
      id: `vcol-${picked.col.id}`,
      category: 'vegetation',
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
    };
  }

  const candidates = VEGETATION_ITEMS.filter((v) => `veg-${v.id}` !== prevId);
  const target = candidates[Math.floor(Math.random() * candidates.length)] || VEGETATION_ITEMS[0];
  const distractors = shuffle(VEGETATION_ITEMS.filter((v) => v.id !== target.id)).slice(0, 3);

  const options: QuizOption[] = shuffle([target, ...distractors]).map((v) => ({
    id: v.id,
    label: v.name,
    sublabel: v.brazilRegions.length < 55 ? v.brazilRegions : v.scientificOrType,
    countryCode: v.countries[0],
  }));

  return {
    id: `veg-${target.id}`,
    category: 'vegetation',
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
  };
}

function buildVisualClueQuestion(prevId?: string): QuizQuestion {
  const cats: { id: ClueCategory; label: string }[] = [
    { id: 'bollards', label: 'BOLLARD (BALIZADOR)' },
    { id: 'roadLines', label: 'LINHAS DE ESTRADA' },
    { id: 'signs', label: 'PLACA DE TRÂNSITO' },
    { id: 'plates', label: 'PLACA VEICULAR' },
    { id: 'poles', label: 'POSTE / INFRAESTRUTURA' },
  ];
  const chosenCat = cats[Math.floor(Math.random() * cats.length)];

  // Agrupa por svgId único para não gerar alternativas ambíguas com o mesmo desenho
  const bySvg = new Map<string, typeof COUNTRIES>();
  COUNTRIES.forEach((c) => {
    const svg = c.clues[chosenCat.id].svgId;
    if (!bySvg.has(svg)) bySvg.set(svg, []);
    bySvg.get(svg)!.push(c);
  });

  const uniqueSvgCountries = Array.from(bySvg.entries())
    .filter(([, list]) => list.length <= 2)
    .map(([, list]) => list[0]);

  const pool = uniqueSvgCountries.length >= 6 ? uniqueSvgCountries : COUNTRIES;
  const candidates = pool.filter((c) => `clue-${chosenCat.id}-${c.code}` !== prevId);
  const target = candidates[Math.floor(Math.random() * candidates.length)] || pool[0];
  const targetSvg = target.clues[chosenCat.id].svgId;

  const distractors = shuffle(
    pool.filter((c) => c.code !== target.code && c.clues[chosenCat.id].svgId !== targetSvg)
  ).slice(0, 3);

  const options: QuizOption[] = shuffle([target, ...distractors]).map((c) => ({
    id: c.code,
    label: c.name,
    sublabel: `${c.domain} • Mão ${c.drivingSide}`,
    countryCode: c.code,
  }));

  const clue = target.clues[chosenCat.id];
  return {
    id: `clue-${chosenCat.id}-${target.code}`,
    category: 'clues',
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
  };
}

function buildScriptsDomainQuestion(prevId?: string): QuizQuestion {
  const askChar = Math.random() < 0.5 && DIAGNOSTIC_CHARS.length >= 4;
  if (askChar) {
    const singleCountryChars = DIAGNOSTIC_CHARS.filter((ch) => ch.countries.length === 1);
    const pool = singleCountryChars.length >= 6 ? singleCountryChars : DIAGNOSTIC_CHARS;
    const candidates = pool.filter((ch) => `char-${ch.id}` !== prevId);
    const target = candidates[Math.floor(Math.random() * candidates.length)] || pool[0];
    const targetCode = target.countries[0];
    const targetCountry = COUNTRIES_BY_CODE[targetCode];

    const distractors = shuffle(
      COUNTRIES.filter((c) => !target.countries.includes(c.code))
    ).slice(0, 3);

    const options: QuizOption[] = shuffle([targetCountry, ...distractors]).map((c) => ({
      id: c.code,
      label: c.name,
      sublabel: `${c.languages[0]} • ${c.domain}`,
      countryCode: c.code,
    }));

    return {
      id: `char-${target.id}`,
      category: 'scripts',
      categoryLabel: 'LETRA DIAGNÓSTICA',
      prompt: 'Qual país usa esta letra ou acento característico nas placas?',
      bigBadge: target.char,
      options,
      correctId: targetCountry.code,
      explanation: `A letra "${target.char}" (${target.group}): ${target.note}`,
      openCountryCode: targetCountry.code,
    };
  }

  // Pergunta de Domínio de Internet (.za, .hr, .si, .ee, .cz, etc.)
  const candidates = COUNTRIES.filter((c) => `dom-${c.code}` !== prevId && c.domain.startsWith('.'));
  const target = candidates[Math.floor(Math.random() * candidates.length)] || COUNTRIES[0];
  const distractors = shuffle(COUNTRIES.filter((c) => c.code !== target.code)).slice(0, 3);

  const options: QuizOption[] = shuffle([target, ...distractors]).map((c) => ({
    id: c.code,
    label: c.name,
    sublabel: `${c.continent} • ${c.phoneCode}`,
    countryCode: c.code,
  }));

  return {
    id: `dom-${target.code}`,
    category: 'scripts',
    categoryLabel: 'DOMÍNIO DE INTERNET',
    prompt: 'Você viu um site em um caminhão terminando com este domínio. Qual é o país?',
    bigBadge: target.domain,
    options,
    correctId: target.code,
    explanation: `O domínio ${target.domain} pertence a ${target.name} (${target.phoneCode}). ${target.goldenTip}`,
    openCountryCode: target.code,
  };
}

function buildDddQuestion(prevId?: string): QuizQuestion {
  const candidates = BRAZIL_DDDS.filter((d) => `ddd-${d.code}` !== prevId);
  const target = candidates[Math.floor(Math.random() * candidates.length)] || BRAZIL_DDDS[0];

  const sameFamily = shuffle(
    BRAZIL_DDDS.filter((d) => d.code !== target.code && d.family === target.family)
  ).slice(0, 1);
  const otherUfs = shuffle(
    BRAZIL_DDDS.filter(
      (d) =>
        d.code !== target.code &&
        d.uf !== target.uf &&
        !sameFamily.some((s) => s.code === d.code)
    )
  ).slice(0, 3 - sameFamily.length);

  const options: QuizOption[] = shuffle([target, ...sameFamily, ...otherUfs]).map((d) => ({
    id: d.code,
    label: `${d.stateName} (${d.uf}) — ${d.area}`,
    sublabel: d.cities,
    countryCode: 'BR',
  }));

  return {
    id: `ddd-${target.code}`,
    category: 'ddds',
    categoryLabel: 'DDD DO BRASIL',
    prompt: 'Em qual Estado e sub-região do Brasil aparece este código DDD?',
    bigBadge: `(${target.code})`,
    options,
    correctId: target.code,
    explanation: `DDD (${target.code}) — ${target.stateName} (${target.uf}): ${target.area}. Polos: ${target.cities}.`,
    openCountryCode: 'BR',
  };
}

function generateQuestion(category: QuizCategoryId, prevId?: string): QuizQuestion {
  const resolved: Exclude<QuizCategoryId, 'mixed'> =
    category === 'mixed'
      ? (['googleCar', 'vegetation', 'clues', 'scripts', 'ddds'] as const)[
          Math.floor(Math.random() * 5)
        ]
      : category;

  switch (resolved) {
    case 'googleCar':
      return buildGoogleCarQuestion(prevId);
    case 'vegetation':
      return buildVegetationQuestion(prevId);
    case 'clues':
      return buildVisualClueQuestion(prevId);
    case 'scripts':
      return buildScriptsDomainQuestion(prevId);
    case 'ddds':
      return buildDddQuestion(prevId);
  }
}

interface TrainingQuizArenaProps {
  onOpenCountry: (code: CountryCode) => void;
}

export const TrainingQuizArena: React.FC<TrainingQuizArenaProps> = ({ onOpenCountry }) => {
  const [category, setCategory] = useState<QuizCategoryId>('mixed');
  const [question, setQuestion] = useState<QuizQuestion>(() => generateQuestion('mixed'));
  const [pickedId, setPickedId] = useState<string | null>(null);
  const [streak, setStreak] = useState<number>(0);
  const [totalAnswered, setTotalAnswered] = useState<number>(0);
  const [totalCorrect, setTotalCorrect] = useState<number>(0);
  const [bestByCat, setBestByCat] = useState<Record<string, number>>(() => {
    try {
      const raw = window.localStorage.getItem('geoguia_quiz_best_v1');
      return raw ? JSON.parse(raw) : {};
    } catch {
      return {};
    }
  });

  const currentBest = bestByCat[category] || 0;
  const accuracy = totalAnswered > 0 ? Math.round((totalCorrect / totalAnswered) * 100) : 0;

  const handleSelectCategory = (nextCat: QuizCategoryId) => {
    setCategory(nextCat);
    setPickedId(null);
    setStreak(0);
    setQuestion(generateQuestion(nextCat));
  };

  const handleAnswer = useCallback(
    (optionId: string) => {
      if (pickedId !== null) return;
      setPickedId(optionId);
      setTotalAnswered((n) => n + 1);

      if (optionId === question.correctId) {
        setTotalCorrect((n) => n + 1);
        const nextStreak = streak + 1;
        setStreak(nextStreak);
        if (nextStreak > (bestByCat[category] || 0)) {
          const updated = { ...bestByCat, [category]: nextStreak };
          setBestByCat(updated);
          try {
            window.localStorage.setItem('geoguia_quiz_best_v1', JSON.stringify(updated));
          } catch {
            // ignore storage errors
          }
        }
      } else {
        setStreak(0);
      }
    },
    [pickedId, question.correctId, streak, bestByCat, category]
  );

  const nextRound = useCallback(() => {
    setPickedId(null);
    setQuestion(generateQuestion(category, question.id));
  }, [category, question.id]);

  // Keyboard shortcuts: 1-4 to pick option, Enter/Space for next round
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (
        document.activeElement?.tagName === 'INPUT' ||
        document.activeElement?.tagName === 'TEXTAREA'
      ) {
        return;
      }
      if (pickedId === null) {
        const idx = Number(e.key) - 1;
        if (idx >= 0 && idx < question.options.length) {
          e.preventDefault();
          handleAnswer(question.options[idx].id);
        }
      } else if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        nextRound();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [pickedId, question.options, handleAnswer, nextRound]);

  const activeCategoryLabel = useMemo(
    () => QUIZ_CATEGORIES.find((c) => c.id === category)?.label || 'Desafio Misto',
    [category]
  );

  return (
    <div className="space-y-6">
      {/* Category Selector + Scoreboard */}
      <div className="bg-[#FAF7F0] border-2 border-[#171513] shadow-[5px_5px_0px_#171513]">
        <div className="p-4 sm:p-5 bg-[#171513] text-[#FAF7F0] flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          <div>
            <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-[#F4C430] inline-flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5" />
              ARENA DE TREINO RÁPIDO • FOTOS REAIS + METAS
            </span>
            <h2 className="font-display text-2xl font-bold mt-0.5">{activeCategoryLabel}</h2>
          </div>

          <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-[#0B5D3B] text-white border border-[#FAF7F0]/30 font-bold">
              <Flame className="w-3.5 h-3.5 text-[#F4C430]" />
              SEQUÊNCIA: {streak}
            </span>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-[#2E2A25] text-[#F4C430] border border-[#FAF7F0]/20 font-bold">
              <Trophy className="w-3.5 h-3.5" />
              RECORDE: {currentBest}
            </span>
            {totalAnswered > 0 && (
              <span className="px-2.5 py-1 bg-[#FAF7F0] text-[#171513] font-bold">
                PRECISÃO: {accuracy}% ({totalCorrect}/{totalAnswered})
              </span>
            )}
          </div>
        </div>

        {/* Mode Tabs */}
        <div className="p-3.5 bg-[#F3EFE6] border-b-2 border-[#171513] flex items-center gap-1.5 overflow-x-auto sm:flex-wrap">
          {QUIZ_CATEGORIES.map((cat) => {
            const active = cat.id === category;
            return (
              <button
                key={cat.id}
                onClick={() => handleSelectCategory(cat.id)}
                className={`px-3 py-1.5 border border-[#171513] font-mono text-xs font-bold uppercase whitespace-nowrap shrink-0 cursor-pointer transition ${
                  active
                    ? 'bg-[#171513] text-[#F4C430]'
                    : 'bg-[#FAF7F0] text-[#171513] hover:bg-[#EAE3D2]'
                }`}
              >
                <span className="sm:hidden">{cat.shortLabel}</span>
                <span className="hidden sm:inline">{cat.label}</span>
              </button>
            );
          })}
        </div>

        {/* Active Question Card */}
        <div className="p-4 sm:p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-mono text-[11px] font-bold uppercase px-2 py-0.5 bg-[#F4C430] border border-[#171513] text-[#171513]">
              {question.categoryLabel}
            </span>
            <button
              onClick={nextRound}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-[#F3EFE6] border border-[#171513] hover:bg-[#F4C430] font-mono text-[11px] font-bold uppercase cursor-pointer transition"
            >
              <RotateCcw className="w-3 h-3" />
              Pular Pergunta
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Visual Clue / Badge */}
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
                    className="w-full h-52 sm:h-60"
                  />
                )
              )}

              <div className="hidden sm:flex items-center gap-2 font-mono text-[11px] text-[#6E675B]">
                <Keyboard className="w-3.5 h-3.5" />
                <span>Atalhos: teclas 1–4 para responder • Enter/Espaço para avançar</span>
              </div>
            </div>

            {/* 4 Options + Feedback */}
            <div className="lg:col-span-7 space-y-3">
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
                              <CountryFlag
                                code={opt.countryCode}
                                name={opt.label}
                                size="xs"
                              />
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

              {pickedId !== null && (
                <div className="bg-[#EAE3D2] border-2 border-[#171513] p-4 space-y-3">
                  <div className="text-sm text-[#171513] leading-relaxed">
                    <span
                      className={`font-mono text-xs font-bold uppercase px-2 py-0.5 mr-2 ${
                        pickedId === question.correctId
                          ? 'bg-[#0B5D3B] text-white'
                          : 'bg-[#C82323] text-white'
                      }`}
                    >
                      {pickedId === question.correctId ? '✓ ACERTOU!' : '✗ ERROU'}
                    </span>
                    <span>{question.explanation}</span>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                    {question.openCountryCode ? (
                      <button
                        onClick={() => onOpenCountry(question.openCountryCode!)}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#FAF7F0] border border-[#171513] hover:bg-[#F4C430] font-mono text-xs font-bold uppercase cursor-pointer"
                      >
                        Abrir Guia de {COUNTRIES_BY_CODE[question.openCountryCode]?.name}
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </button>
                    ) : (
                      <span />
                    )}

                    <button
                      onClick={nextRound}
                      className="px-4 py-2 bg-[#171513] text-[#F4C430] border-2 border-[#171513] hover:bg-[#0B5D3B] hover:text-white font-mono text-xs font-bold uppercase cursor-pointer transition"
                    >
                      Próxima Pergunta →
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
