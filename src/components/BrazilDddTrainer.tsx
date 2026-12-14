import React, { useMemo, useState } from 'react';
import { CheckCircle2, Flame, HelpCircle, RotateCcw, Sparkles, XCircle } from 'lucide-react';
import {
  BRAZIL_DDDS,
  BRAZIL_DDDS_BY_CODE,
  BrazilDddEntry,
  DDD_FAMILIES,
  DddFamilyPrefix,
} from '../data/brazilDdds';

type QuizDifficulty = 'state' | 'subregion';

interface QuizQuestion {
  target: BrazilDddEntry;
  options: BrazilDddEntry[];
}

function buildQuestion(difficulty: QuizDifficulty, prevCode?: string): QuizQuestion {
  const pool =
    difficulty === 'subregion'
      ? // Prioriza estados com múltiplos DDDs onde saber a sub-região faz diferença real no 5k
        BRAZIL_DDDS
      : BRAZIL_DDDS;

  const candidates = pool.filter((d) => d.code !== prevCode);
  const target = candidates[Math.floor(Math.random() * candidates.length)] || BRAZIL_DDDS[0];

  let distractorPool: BrazilDddEntry[];
  if (difficulty === 'state') {
    // Outros estados diferentes do target
    distractorPool = BRAZIL_DDDS.filter((d) => d.uf !== target.uf);
    // Garante 1 opção por UF para não repetir o mesmo estado nas alternativas
    const seenUfs = new Set<string>([target.uf]);
    const uniqueByUf: BrazilDddEntry[] = [];
    const shuffled = [...distractorPool].sort(() => Math.random() - 0.5);
    for (const item of shuffled) {
      if (!seenUfs.has(item.uf)) {
        seenUfs.add(item.uf);
        uniqueByUf.push(item);
      }
      if (uniqueByUf.length === 3) break;
    }
    const options = [target, ...uniqueByUf].sort(() => Math.random() - 0.5);
    return { target, options };
  } else {
    // Sub-região: mistura DDDs da mesma família/vizinhos para exigir precisão real
    const sameFamily = BRAZIL_DDDS.filter(
      (d) => d.code !== target.code && d.family === target.family
    );
    const others = BRAZIL_DDDS.filter(
      (d) => d.code !== target.code && d.family !== target.family
    );
    const picked: BrazilDddEntry[] = [];
    const shuffledSame = [...sameFamily].sort(() => Math.random() - 0.5);
    const shuffledOthers = [...others].sort(() => Math.random() - 0.5);

    for (const item of shuffledSame) {
      if (picked.length < 2) picked.push(item);
    }
    for (const item of shuffledOthers) {
      if (picked.length < 3) picked.push(item);
    }
    const options = [target, ...picked].sort(() => Math.random() - 0.5);
    return { target, options };
  }
}

interface BrazilDddTrainerProps {
  selectedDddCode: string | null;
  onSelectDdd: (entry: BrazilDddEntry) => void;
}

export const BrazilDddTrainer: React.FC<BrazilDddTrainerProps> = ({
  selectedDddCode,
  onSelectDdd,
}) => {
  const [activeFamilyFilter, setActiveFamilyFilter] = useState<DddFamilyPrefix | 'ALL'>('ALL');
  const [difficulty, setDifficulty] = useState<QuizDifficulty>('state');
  const [question, setQuestion] = useState<QuizQuestion>(() => buildQuestion('state'));
  const [pickedCode, setPickedCode] = useState<string | null>(null);
  const [streak, setStreak] = useState<number>(0);
  const [bestStreak, setBestStreak] = useState<number>(() => {
    try {
      return Number(window.localStorage.getItem('geoguia_ddd_best_streak') || '0') || 0;
    } catch {
      return 0;
    }
  });

  const dddsByFamily = useMemo(() => {
    const map: Record<DddFamilyPrefix, BrazilDddEntry[]> = {
      '1x': [],
      '2x': [],
      '3x': [],
      '4x': [],
      '5x': [],
      '6x': [],
      '7x': [],
      '8x': [],
      '9x': [],
    };
    BRAZIL_DDDS.forEach((d) => {
      map[d.family].push(d);
    });
    return map;
  }, []);

  const visibleFamilies = useMemo(
    () =>
      activeFamilyFilter === 'ALL'
        ? DDD_FAMILIES
        : DDD_FAMILIES.filter((f) => f.prefix === activeFamilyFilter),
    [activeFamilyFilter]
  );

  const selectedEntry = selectedDddCode ? BRAZIL_DDDS_BY_CODE[selectedDddCode] : null;

  const handleDifficultyChange = (next: QuizDifficulty) => {
    setDifficulty(next);
    setPickedCode(null);
    setQuestion(buildQuestion(next, question.target.code));
  };

  const handleAnswer = (code: string) => {
    if (pickedCode !== null) return;
    setPickedCode(code);
    if (code === question.target.code) {
      const nextStreak = streak + 1;
      setStreak(nextStreak);
      if (nextStreak > bestStreak) {
        setBestStreak(nextStreak);
        try {
          window.localStorage.setItem('geoguia_ddd_best_streak', String(nextStreak));
        } catch {
          // ignore storage restrictions
        }
      }
    } else {
      setStreak(0);
    }
  };

  const nextQuizRound = () => {
    setPickedCode(null);
    setQuestion(buildQuestion(difficulty, question.target.code));
  };

  return (
    <div className="space-y-6 pt-2">
      {/* ==================== BLOCO 1: TREINO RELÂMPAGO DE DDDs ==================== */}
      <div className="bg-[#FAF7F0] border-2 border-[#171513] shadow-[5px_5px_0px_#171513]">
        <div className="p-4 sm:p-5 bg-[#171513] text-[#FAF7F0] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <span className="font-mono text-[10px] uppercase tracking-widest text-[#F4C430] inline-flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5" />
              TREINADOR PRÁTICO • 67 DDDs DO BRASIL
            </span>
            <h3 className="font-display text-xl sm:text-2xl font-bold mt-0.5">
              Quiz Relâmpago de DDDs
            </h3>
          </div>

          <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-[#0B5D3B] text-white border border-[#FAF7F0]/30 font-bold">
              <Flame className="w-3.5 h-3.5 text-[#F4C430]" />
              SEQUÊNCIA: {streak}
            </span>
            <span className="px-2.5 py-1 bg-[#2E2A25] text-[#F4C430] border border-[#FAF7F0]/20 font-bold">
              RECORDE: {bestStreak}
            </span>
          </div>
        </div>

        <div className="p-4 sm:p-6 space-y-5">
          {/* Difficulty Switch */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#171513]/20 pb-3">
            <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
              <span className="text-[#6E675B] font-bold uppercase">MODO DE TREINO:</span>
              <button
                onClick={() => handleDifficultyChange('state')}
                className={`px-3 py-1.5 border border-[#171513] font-bold uppercase cursor-pointer transition ${
                  difficulty === 'state'
                    ? 'bg-[#171513] text-[#F4C430]'
                    : 'bg-[#F3EFE6] text-[#171513] hover:bg-[#EAE3D2]'
                }`}
              >
                Nível 1 • Acertar Estado
              </button>
              <button
                onClick={() => handleDifficultyChange('subregion')}
                className={`px-3 py-1.5 border border-[#171513] font-bold uppercase cursor-pointer transition ${
                  difficulty === 'subregion'
                    ? 'bg-[#171513] text-[#F4C430]'
                    : 'bg-[#F3EFE6] text-[#171513] hover:bg-[#EAE3D2]'
                }`}
              >
                Nível 2 • Sub-região &amp; Cidades (5K)
              </button>
            </div>

            <button
              onClick={nextQuizRound}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#F3EFE6] border border-[#171513] hover:bg-[#F4C430] font-mono text-xs font-bold uppercase cursor-pointer transition"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Sortear Outro
            </button>
          </div>

          {/* Question Display */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
            <div className="lg:col-span-4 bg-[#F3EFE6] border-2 border-[#171513] p-5 text-center">
              <span className="font-mono text-[11px] font-bold uppercase text-[#6E675B] block">
                VOCÊ VIU NUMA PLACA O TELEFONE:
              </span>
              <div className="font-mono text-4xl sm:text-5xl font-bold text-[#171513] my-3 tracking-tight">
                ({question.target.code}) <span className="text-[#8C8372] text-2xl">9xxxx-xxxx</span>
              </div>
              <span className="font-mono text-xs text-[#0B5D3B] font-bold uppercase">
                {difficulty === 'state'
                  ? 'Em qual Estado você está?'
                  : 'Qual sub-região / polo é esse DDD?'}
              </span>
            </div>

            <div className="lg:col-span-8 space-y-2.5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {question.options.map((opt) => {
                  const isTarget = opt.code === question.target.code;
                  const isPicked = pickedCode === opt.code;
                  const answered = pickedCode !== null;

                  let styleClass =
                    'bg-[#F3EFE6] border-[#171513] text-[#171513] hover:bg-[#F4C430]/35';
                  if (answered) {
                    if (isTarget) {
                      styleClass = 'bg-[#0B5D3B] border-[#171513] text-white';
                    } else if (isPicked && !isTarget) {
                      styleClass = 'bg-[#C82323] border-[#171513] text-white';
                    } else {
                      styleClass = 'bg-[#F3EFE6] border-[#171513]/30 text-[#787166] opacity-60';
                    }
                  }

                  return (
                    <button
                      key={opt.code}
                      onClick={() => handleAnswer(opt.code)}
                      disabled={answered}
                      className={`p-3.5 border-2 text-left transition cursor-pointer flex items-start justify-between gap-2 ${styleClass}`}
                    >
                      <div className="min-w-0">
                        {difficulty === 'state' ? (
                          <>
                            <div className="font-display text-base font-bold">
                              {opt.stateName} ({opt.uf})
                            </div>
                            <div
                              className={`text-xs font-mono mt-0.5 ${
                                answered && (isTarget || isPicked)
                                  ? 'text-white/85'
                                  : 'text-[#5D574C]'
                              }`}
                            >
                              Família {opt.family}
                            </div>
                          </>
                        ) : (
                          <>
                            <div className="font-display text-sm font-bold leading-snug">
                              {opt.uf} — {opt.area}
                            </div>
                            <div
                              className={`text-xs mt-1 leading-snug ${
                                answered && (isTarget || isPicked)
                                  ? 'text-white/90'
                                  : 'text-[#5D574C]'
                              }`}
                            >
                              {opt.cities}
                            </div>
                          </>
                        )}
                      </div>
                      {answered && isTarget && <CheckCircle2 className="w-5 h-5 shrink-0" />}
                      {answered && isPicked && !isTarget && (
                        <XCircle className="w-5 h-5 shrink-0" />
                      )}
                    </button>
                  );
                })}
              </div>

              {pickedCode !== null && (
                <div className="bg-[#EAE3D2] border-2 border-[#171513] p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="text-sm text-[#171513]">
                    <span className="font-mono font-bold uppercase mr-1.5">
                      {pickedCode === question.target.code ? '✓ ACERTOU!' : '✗ RESPOSTA CORRETA:'}
                    </span>
                    <strong>
                      DDD ({question.target.code}) — {question.target.stateName} (
                      {question.target.uf}):
                    </strong>{' '}
                    {question.target.area} ({question.target.cities}).
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      onClick={() => onSelectDdd(question.target)}
                      className="px-3 py-1.5 bg-[#FAF7F0] border border-[#171513] hover:bg-[#F4C430] font-mono text-xs font-bold uppercase cursor-pointer"
                    >
                      Ver no Mapa
                    </button>
                    <button
                      onClick={nextQuizRound}
                      className="px-3.5 py-1.5 bg-[#171513] text-[#F4C430] border border-[#171513] hover:bg-[#0B5D3B] hover:text-white font-mono text-xs font-bold uppercase cursor-pointer"
                    >
                      Próximo DDD →
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* ==================== BLOCO 2: REGRA MNEMÔNICA + GRADE 1x–9x ==================== */}
      <div className="bg-[#FAF7F0] border-2 border-[#171513] shadow-[5px_5px_0px_#171513] p-4 sm:p-6 space-y-5">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-3 border-b-2 border-[#171513] pb-4">
          <div>
            <span className="font-mono text-[11px] font-bold uppercase tracking-widest text-[#0B5D3B] inline-flex items-center gap-1.5">
              <HelpCircle className="w-3.5 h-3.5" />
              COMO DECORAR EM 2 MINUTOS
            </span>
            <h3 className="font-display text-2xl font-bold text-[#171513] mt-0.5">
              A Espiral Geográfica das Famílias 1x a 9x (Todos os 67 DDDs)
            </h3>
            <p className="text-sm text-[#4A453C] mt-1 max-w-3xl">
              O primeiro dígito do DDD segue um caminho lógico pelo mapa: sai de{' '}
              <strong>São Paulo (1x)</strong>, vai ao <strong>RJ/ES (2x)</strong> e{' '}
              <strong>Minas (3x)</strong>, desce ao <strong>Sul (4x PR/SC e 5x RS)</strong>, sobe
              pelo <strong>Centro-Oeste até AC/RO (6x)</strong>, atravessa{' '}
              <strong>Bahia/Sergipe (7x)</strong>, sobe o <strong>Nordeste (8x)</strong> e fecha na{' '}
              <strong>Amazônia + Maranhão (9x)</strong>. Clique em qualquer DDD abaixo para focar no
              mapa:
            </p>
          </div>

          {/* Filter by prefix */}
          <div className="flex flex-wrap gap-1 font-mono text-xs shrink-0">
            <button
              onClick={() => setActiveFamilyFilter('ALL')}
              className={`px-2.5 py-1 border border-[#171513] font-bold cursor-pointer ${
                activeFamilyFilter === 'ALL'
                  ? 'bg-[#171513] text-[#F4C430]'
                  : 'bg-[#F3EFE6] text-[#171513] hover:bg-[#EAE3D2]'
              }`}
            >
              TODOS (67)
            </button>
            {DDD_FAMILIES.map((fam) => (
              <button
                key={fam.prefix}
                onClick={() => setActiveFamilyFilter(fam.prefix)}
                className={`px-2 py-1 border border-[#171513] font-bold cursor-pointer ${
                  activeFamilyFilter === fam.prefix
                    ? 'bg-[#171513] text-[#F4C430]'
                    : 'bg-[#F3EFE6] text-[#171513] hover:bg-[#EAE3D2]'
                }`}
              >
                {fam.prefix}
              </button>
            ))}
          </div>
        </div>

        {selectedEntry && (
          <div className="bg-[#F4C430]/30 border-2 border-[#171513] p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div className="text-sm text-[#171513]">
              <span className="font-mono text-xs font-bold px-2 py-0.5 bg-[#171513] text-[#F4C430] mr-2">
                DDD ({selectedEntry.code})
              </span>
              <strong>
                {selectedEntry.stateName} ({selectedEntry.uf}) — {selectedEntry.area}:
              </strong>{' '}
              {selectedEntry.cities}
              {selectedEntry.hint ? ` • ${selectedEntry.hint}` : ''}
            </div>
          </div>
        )}

        {/* 9 Family Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {visibleFamilies.map((fam) => {
            const entries = dddsByFamily[fam.prefix];
            return (
              <div
                key={fam.prefix}
                className="bg-[#F3EFE6] border-2 border-[#171513] flex flex-col justify-between"
              >
                <div>
                  <div
                    className="px-3.5 py-2.5 border-b-2 border-[#171513] flex items-center justify-between gap-2 text-white"
                    style={{ backgroundColor: fam.color }}
                  >
                    <div>
                      <div className="font-mono text-[10px] uppercase tracking-wider opacity-90">
                        {fam.title}
                      </div>
                      <div className="font-display text-sm font-bold">{fam.statesLabel}</div>
                    </div>
                    <span className="font-mono text-lg font-bold px-2 py-0.5 bg-[#171513] text-[#F4C430]">
                      {fam.prefix}
                    </span>
                  </div>

                  <p className="px-3.5 pt-3 text-xs text-[#3D3830] leading-relaxed">
                    {fam.mnemonic}
                  </p>
                </div>

                <div className="p-3.5 space-y-1.5">
                  {entries.map((d) => {
                    const isActive = selectedDddCode === d.code;
                    return (
                      <button
                        key={d.code}
                        onClick={() => onSelectDdd(d)}
                        className={`w-full text-left px-2.5 py-1.5 border border-[#171513] transition cursor-pointer flex items-start gap-2 ${
                          isActive
                            ? 'bg-[#171513] text-[#FAF7F0]'
                            : 'bg-[#FAF7F0] text-[#171513] hover:bg-[#F4C430]/35'
                        }`}
                      >
                        <span
                          className={`font-mono text-xs font-bold px-1.5 py-0.5 shrink-0 ${
                            isActive
                              ? 'bg-[#F4C430] text-[#171513]'
                              : 'bg-[#EAE3D2] text-[#171513]'
                          }`}
                        >
                          ({d.code})
                        </span>
                        <div className="min-w-0 flex-1">
                          <div className="text-xs font-bold leading-snug">
                            {d.uf} • {d.area}
                          </div>
                          <div
                            className={`text-[11px] truncate ${
                              isActive ? 'text-[#C9C1B2]' : 'text-[#6E675B]'
                            }`}
                          >
                            {d.cities}
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
