import React, { useEffect, useMemo, useState } from 'react';
import { ArrowUpRight, Check, Compass, RotateCcw, AlertTriangle, Search, X } from 'lucide-react';
import { DUELS } from '../data/duels';
import { COUNTRIES_BY_CODE } from '../data/countries';
import { CountryCode, Duel } from '../types/geo';
import { VisualClueSvg } from './VisualClueSvg';
import { CountryFlag } from './CountryFlag';
import { normalizeText } from '../utils/text';

const DUEL_CONTINENTS = [
  'Todos',
  'Ilhas',
  'América do Sul',
  'América do Norte',
  'Europa',
  'Ásia',
  'África',
  'Oceania',
] as const;

interface DuelsViewProps {
  selectedDuelId: string;
  initialFilter?: string | null;
  onSelectDuel: (id: string) => void;
  onOpenCountry: (code: CountryCode) => void;
}

export const DuelsView: React.FC<DuelsViewProps> = ({
  selectedDuelId,
  initialFilter,
  onSelectDuel,
  onOpenCountry,
}) => {
  const [activeClues, setActiveClues] = useState<string[]>([]);
  const [continentFilter, setContinentFilter] = useState<string>(initialFilter || 'Todos');
  const [duelQuery, setDuelQuery] = useState<string>('');

  useEffect(() => {
    if (initialFilter) {
      setContinentFilter(initialFilter);
    }
  }, [initialFilter]);

  const filteredDuels = useMemo(() => {
    const q = normalizeText(duelQuery.trim());
    return DUELS.map((d, idx) => ({ duel: d, index: idx })).filter(({ duel: d }) => {
      if (continentFilter === 'Ilhas') {
        if (!d.isIslandDuel) return false;
      } else if (continentFilter !== 'Todos') {
        const hasContinent = d.countries.some(
          (code) => COUNTRIES_BY_CODE[code].continent === continentFilter
        );
        if (!hasContinent) return false;
      }
      if (!q) return true;
      const handleContinentClick = (cont: string) => {
    setContinentFilter(cont);
    const firstMatch = DUELS.find((d) => {
      if (cont === 'Ilhas') return Boolean(d.isIslandDuel);
      if (cont === 'Todos') return true;
      return d.countries.some((c) => COUNTRIES_BY_CODE[c].continent === cont);
    });
    if (firstMatch && firstMatch.id !== selectedDuelId) {
      const currentStillMatches =
        cont === 'Todos' ||
        (cont === 'Ilhas'
          ? Boolean(duel.isIslandDuel)
          : duel.countries.some((c) => COUNTRIES_BY_CODE[c].continent === cont));
      if (!currentStillMatches) {
        onSelectDuel(firstMatch.id);
        setActiveClues([]);
      }
    }
  };

  return (
        normalizeText(d.title).includes(q) ||
        normalizeText(d.subtitle).includes(q) ||
        d.countries.some((c) => {
          const country = COUNTRIES_BY_CODE[c];
          const handleContinentClick = (cont: string) => {
    setContinentFilter(cont);
    const firstMatch = DUELS.find((d) => {
      if (cont === 'Ilhas') return Boolean(d.isIslandDuel);
      if (cont === 'Todos') return true;
      return d.countries.some((c) => COUNTRIES_BY_CODE[c].continent === cont);
    });
    if (firstMatch && firstMatch.id !== selectedDuelId) {
      const currentStillMatches =
        cont === 'Todos' ||
        (cont === 'Ilhas'
          ? Boolean(duel.isIslandDuel)
          : duel.countries.some((c) => COUNTRIES_BY_CODE[c].continent === cont));
      if (!currentStillMatches) {
        onSelectDuel(firstMatch.id);
        setActiveClues([]);
      }
    }
  };

  return (
            c.toLowerCase().includes(q) ||
            normalizeText(country.name).includes(q) ||
            normalizeText(country.englishName).includes(q)
          );
        })
      );
    });
  }, [continentFilter, duelQuery]);

  const duel: Duel = useMemo(
    () => DUELS.find((d) => d.id === selectedDuelId) ?? DUELS[0],
    [selectedDuelId]
  );

  const handleSelectDuel = (id: string) => {
    onSelectDuel(id);
    setActiveClues([]);
  };

  const toggleClue = (clueId: string) => {
    setActiveClues((prev) =>
      prev.includes(clueId) ? prev.filter((id) => id !== clueId) : [...prev, clueId]
    );
  };

  const remainingCountries = useMemo(() => {
    if (activeClues.length === 0) return duel.countries;
    return duel.countries.filter((code) =>
      activeClues.every((clueId) => {
        const clue = duel.eliminatorClues.find((c) => c.id === clueId);
        return clue ? clue.matches.includes(code) : true;
      })
    );
  }, [duel, activeClues]);

  const selectedClueObjects = useMemo(
    () => duel.eliminatorClues.filter((c) => activeClues.includes(c.id)),
    [duel, activeClues]
  );

  const handleContinentClick = (cont: string) => {
    setContinentFilter(cont);
    const firstMatch = DUELS.find((d) => {
      if (cont === 'Ilhas') return Boolean(d.isIslandDuel);
      if (cont === 'Todos') return true;
      return d.countries.some((c) => COUNTRIES_BY_CODE[c].continent === cont);
    });
    if (firstMatch && firstMatch.id !== selectedDuelId) {
      const currentStillMatches =
        cont === 'Todos' ||
        (cont === 'Ilhas'
          ? Boolean(duel.isIslandDuel)
          : duel.countries.some((c) => COUNTRIES_BY_CODE[c].continent === cont));
      if (!currentStillMatches) {
        onSelectDuel(firstMatch.id);
        setActiveClues([]);
      }
    }
  };

  return (
    <div className="space-y-8">
      {/* Duel Filter Bar */}
      <div className="bg-[#FAF7F0] border-2 border-[#171513] p-3.5 space-y-3">
        <div className="flex flex-col lg:flex-row gap-3 lg:items-center justify-between">
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-[#6E675B] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={duelQuery}
              onChange={(e) => setDuelQuery(e.target.value)}
              placeholder="Filtrar duelo por país, sigla ou tema (ex.: Uruguai, Bálticos, JP)..."
              className="w-full pl-9 pr-8 py-2 bg-[#F3EFE6] border border-[#171513]/40 text-sm text-[#171513] placeholder:text-[#787166] focus:outline-none focus:border-[#171513]"
            />
            {duelQuery && (
              <button
                onClick={() => setDuelQuery('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#6E675B] hover:text-[#171513] cursor-pointer"
                title="Limpar busca"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0 sm:flex-wrap">
            {DUEL_CONTINENTS.map((cont) => (
              <button
                key={cont}
                onClick={() => handleContinentClick(cont)}
                className={`px-2.5 py-1.5 border border-[#171513] font-mono text-[11px] font-semibold uppercase whitespace-nowrap shrink-0 transition cursor-pointer ${
                  continentFilter === cont
                    ? 'bg-[#171513] text-[#FAF7F0]'
                    : 'bg-[#F3EFE6] text-[#171513] hover:bg-[#EAE3D2]'
                }`}
              >
                {cont}
              </button>
            ))}
            <span className="font-mono text-[11px] font-bold px-2 py-1 bg-[#0B5D3B] text-white shrink-0">
              {filteredDuels.length}/{DUELS.length}
            </span>
          </div>
        </div>

        {/* Duel Index Selector — Mobile Dropdown + Desktop Folder Tabs */}
        {filteredDuels.length === 0 ? (
          <div className="p-4 bg-[#F3EFE6] border border-dashed border-[#171513]/40 text-center font-mono text-xs text-[#5D574C]">
            NENHUM DUELO ENCONTRADO PARA ESSES FILTROS.{' '}
            <button
              onClick={() => {
                setContinentFilter('Todos');
                setDuelQuery('');
              }}
              className="text-[#0B5D3B] font-bold underline cursor-pointer ml-1"
            >
              LIMPAR FILTROS
            </button>
          </div>
        ) : (
          <>
            {/* Mobile quick duel picker */}
            <div className="sm:hidden">
              <label className="block font-mono text-[10px] font-bold uppercase text-[#6E675B] mb-1">
                SELECIONAR DUELO ({filteredDuels.length} DISPONÍVEIS):
              </label>
              <select
                value={duel.id}
                onChange={(e) => handleSelectDuel(e.target.value)}
                className="w-full px-3 py-2.5 bg-[#F3EFE6] border-2 border-[#171513] font-display text-sm font-bold text-[#171513] focus:outline-none"
              >
                {filteredDuels.map(({ duel: item, index: idx }) => (
                  <option key={item.id} value={item.id}>
                    {String(idx + 1).padStart(2, '0')} — {item.title}
                  </option>
                ))}
              </select>
            </div>

            {/* Desktop folder tabs */}
            <div className="hidden sm:flex flex-wrap gap-2 max-h-44 overflow-y-auto pr-1">
            {filteredDuels.map(({ duel: item, index: idx }) => {
              const isActive = item.id === duel.id;
              const handleContinentClick = (cont: string) => {
    setContinentFilter(cont);
    const firstMatch = DUELS.find((d) => {
      if (cont === 'Ilhas') return Boolean(d.isIslandDuel);
      if (cont === 'Todos') return true;
      return d.countries.some((c) => COUNTRIES_BY_CODE[c].continent === cont);
    });
    if (firstMatch && firstMatch.id !== selectedDuelId) {
      const currentStillMatches =
        cont === 'Todos' ||
        (cont === 'Ilhas'
          ? Boolean(duel.isIslandDuel)
          : duel.countries.some((c) => COUNTRIES_BY_CODE[c].continent === cont));
      if (!currentStillMatches) {
        onSelectDuel(firstMatch.id);
        setActiveClues([]);
      }
    }
  };

  return (
                <button
                  key={item.id}
                  onClick={() => handleSelectDuel(item.id)}
                  className={`flex items-center gap-2 px-3 py-1.5 border border-[#171513] text-xs font-mono font-semibold uppercase tracking-wide transition-all cursor-pointer ${
                    isActive
                      ? 'bg-[#171513] text-[#FAF7F0] shadow-[2px_2px_0px_#0B5D3B]'
                      : 'bg-[#F3EFE6] text-[#171513] hover:bg-[#EAE3D2]'
                  }`}
                >
                  <span className={isActive ? 'text-[#F4C430]' : 'text-[#787166]'}>
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span className="flex items-center gap-1">
                    {item.countries.map((c) => (
                      <CountryFlag key={c} code={c} name={COUNTRIES_BY_CODE[c].name} size="xs" />
                    ))}
                  </span>
                  <span>{item.countries.join(' / ')}</span>
                </button>
              );
            })}
            </div>
          </>
        )}
      </div>

      {/* Dedicated Islands 5-Second Triage Banner */}
      {(continentFilter === 'Ilhas' || duel.isIslandDuel) && (
        <section className="bg-[#171513] text-[#FAF7F0] border-2 border-[#171513] shadow-[4px_4px_0px_#0B5D3B] p-4 sm:p-5 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#FAF7F0]/15 pb-2">
            <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#F4C430] inline-flex items-center gap-2">
              <Compass className="w-4 h-4" />
              MÓDULO INSULAR • CHECKLIST &ldquo;ILHA EM 5 SEGUNDOS&rdquo;
            </span>
            <span className="font-mono text-[10px] text-[#C9C1B2]">
              {DUELS.filter((d) => d.isIslandDuel).length} DUELOS DE ILHAS DISPONÍVEIS
            </span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5 text-xs">
            <div className="bg-[#23201C] border border-[#FAF7F0]/15 p-2.5">
              <span className="font-mono text-[10px] font-bold text-[#F4C430] block">
                1. SOL &amp; BÚSSOLA
              </span>
              <span className="text-[#E5DEC9]">
                Sol ao Norte = Reunião, NZ ou Indonésia sul. Sol ao Sul = Caribe, Ásia Norte ou Europa.
              </span>
            </div>
            <div className="bg-[#23201C] border border-[#FAF7F0]/15 p-2.5">
              <span className="font-mono text-[10px] font-bold text-[#F4C430] block">
                2. MÃO DE DIREÇÃO
              </span>
              <span className="text-[#E5DEC9]">
                Esquerda separa Chipre/Malta de Grécia/Itália e GB/IE/JP/LK/ID do restante.
              </span>
            </div>
            <div className="bg-[#23201C] border border-[#FAF7F0]/15 p-2.5">
              <span className="font-mono text-[10px] font-bold text-[#F4C430] block">
                3. CARRO &amp; RACK
              </span>
              <span className="text-[#E5DEC9]">
                Fita traseira (RE), rack prata (FO), rack preto (DO/CW), listrado (LK), barco (GL).
              </span>
            </div>
            <div className="bg-[#23201C] border border-[#FAF7F0]/15 p-2.5">
              <span className="font-mono text-[10px] font-bold text-[#F4C430] block">
                4. VEGETAÇÃO &amp; SOLO
              </span>
              <span className="text-[#E5DEC9]">
                Musgo/lava (IS) × penhasco verde (FO) × calcário amarelo (MT) × cactos (CW).
              </span>
            </div>
          </div>
        </section>
      )}

      {/* Editorial Duel Header — Split 2-column layout */}
      <section className="bg-[#FAF7F0] border-2 border-[#171513] shadow-[5px_5px_0px_#171513]">
        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* Left: Title + Why confusing */}
          <div className="lg:col-span-7 p-6 md:p-7 border-b-2 lg:border-b-0 lg:border-r-2 border-[#171513] space-y-3">
            <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-[#0B5D3B] font-bold">
              <span>FICHA DE CONFRONTO</span>
              <span>•</span>
              <span className="text-[#6E675B]">{duel.subtitle}</span>
            </div>
            <h1 className="font-display text-3xl md:text-4xl font-bold tracking-tight text-[#171513] leading-[1.1]">
              {duel.title}
            </h1>
            <p className="text-sm md:text-[15px] text-[#433E36] leading-relaxed pt-1">
              <strong className="text-[#171513]">Por que confundem:</strong> {duel.whyConfusing}
            </p>
          </div>

          {/* Right: Road-Sign Yellow 3-Second Shortcut */}
          <div className="lg:col-span-5 bg-[#F4C430] p-6 md:p-7 flex flex-col justify-between gap-3">
            <div className="flex items-center justify-between border-b border-[#171513]/30 pb-2">
              <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#171513]">
                REGRA DE 3 SEGUNDOS
              </span>
              <span className="font-mono text-[11px] font-bold px-1.5 py-0.5 bg-[#171513] text-[#F4C430]">
                ATALHO
              </span>
            </div>
            <p className="text-sm md:text-[15px] font-medium text-[#171513] leading-relaxed">
              {duel.quickRule}
            </p>
          </div>
        </div>
      </section>

      {/* Interactive Field Checklist / Eliminator */}
      <section className="bg-[#FAF7F0] border-2 border-[#171513]">
        <div className="px-5 py-3.5 bg-[#171513] text-[#FAF7F0] flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-3">
            <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#F4C430]">
              CHECKLIST DE CAMPO
            </span>
            <span className="text-xs text-[#C9C1B2] hidden sm:inline">
              Marque o que você vê na tela para descartar países impossíveis
            </span>
          </div>
          {activeClues.length > 0 && (
            <button
              onClick={() => setActiveClues([])}
              className="inline-flex items-center gap-1.5 text-xs font-mono uppercase px-2.5 py-1 bg-[#FAF7F0] text-[#171513] hover:bg-[#F4C430] transition cursor-pointer font-semibold"
            >
              <RotateCcw className="w-3 h-3" />
              Limpar ({activeClues.length})
            </button>
          )}
        </div>

        <div className="p-5 md:p-6 space-y-5">
          {/* Clue checkboxes */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
            {duel.eliminatorClues.map((clue) => {
              const checked = activeClues.includes(clue.id);
              const handleContinentClick = (cont: string) => {
    setContinentFilter(cont);
    const firstMatch = DUELS.find((d) => {
      if (cont === 'Ilhas') return Boolean(d.isIslandDuel);
      if (cont === 'Todos') return true;
      return d.countries.some((c) => COUNTRIES_BY_CODE[c].continent === cont);
    });
    if (firstMatch && firstMatch.id !== selectedDuelId) {
      const currentStillMatches =
        cont === 'Todos' ||
        (cont === 'Ilhas'
          ? Boolean(duel.isIslandDuel)
          : duel.countries.some((c) => COUNTRIES_BY_CODE[c].continent === cont));
      if (!currentStillMatches) {
        onSelectDuel(firstMatch.id);
        setActiveClues([]);
      }
    }
  };

  return (
                <button
                  key={clue.id}
                  onClick={() => toggleClue(clue.id)}
                  className={`text-left p-3 border transition-all flex items-start gap-2.5 cursor-pointer ${
                    checked
                      ? 'bg-[#0B5D3B] text-white border-[#171513] shadow-[2px_2px_0px_#171513]'
                      : 'bg-[#F3EFE6] text-[#171513] border-[#171513]/30 hover:border-[#171513] hover:bg-[#EAE3D2]'
                  }`}
                >
                  <span
                    className={`mt-0.5 w-4 h-4 shrink-0 border flex items-center justify-center ${
                      checked
                        ? 'bg-[#F4C430] border-[#171513] text-[#171513]'
                        : 'bg-white border-[#171513]'
                    }`}
                  >
                    {checked && <Check className="w-3 h-3 stroke-[3]" />}
                  </span>
                  <span className="text-xs font-medium leading-snug">{clue.label}</span>
                </button>
              );
            })}
          </div>

          {/* Verdict Strip */}
          <div className="pt-4 border-t border-[#171513]/20 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-3">
              <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#6E675B]">
                PAÍSES POSSÍVEIS:
              </span>

              {duel.countries.map((code) => {
                const country = COUNTRIES_BY_CODE[code];
                const isMatch = remainingCountries.includes(code);
                const isWinner =
                  isMatch && remainingCountries.length === 1 && activeClues.length > 0;
                const handleContinentClick = (cont: string) => {
    setContinentFilter(cont);
    const firstMatch = DUELS.find((d) => {
      if (cont === 'Ilhas') return Boolean(d.isIslandDuel);
      if (cont === 'Todos') return true;
      return d.countries.some((c) => COUNTRIES_BY_CODE[c].continent === cont);
    });
    if (firstMatch && firstMatch.id !== selectedDuelId) {
      const currentStillMatches =
        cont === 'Todos' ||
        (cont === 'Ilhas'
          ? Boolean(duel.isIslandDuel)
          : duel.countries.some((c) => COUNTRIES_BY_CODE[c].continent === cont));
      if (!currentStillMatches) {
        onSelectDuel(firstMatch.id);
        setActiveClues([]);
      }
    }
  };

  return (
                  <button
                    key={code}
                    onClick={() => onOpenCountry(code)}
                    className={`inline-flex items-center gap-2 px-3.5 py-2 border-2 text-sm font-bold transition-all cursor-pointer ${
                      isWinner
                        ? 'bg-[#0B5D3B] text-white border-[#171513] shadow-[3px_3px_0px_#171513]'
                        : isMatch
                          ? 'bg-white text-[#171513] border-[#171513] hover:bg-[#F4C430]'
                          : 'bg-[#E9E3D5] text-[#8C8372] border-[#171513]/25 opacity-60'
                    }`}
                  >
                    <CountryFlag code={code} name={country.name} size="sm" />
                    <span className={!isMatch ? 'line-through' : ''}>{country.name}</span>
                    {!isMatch && (
                      <span className="font-mono text-[9px] uppercase px-1 py-0.5 border border-[#C82323] text-[#C82323] font-bold">
                        DESCARTADO
                      </span>
                    )}
                    {isWinner && (
                      <span className="font-mono text-[9px] uppercase px-1.5 py-0.5 bg-[#F4C430] text-[#171513] font-bold">
                        CRAVADO
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            {remainingCountries.length === 0 && (
              <div className="inline-flex items-center gap-2 text-xs font-mono font-bold text-[#C82323] bg-[#C82323]/10 border border-[#C82323] px-3 py-2">
                <AlertTriangle className="w-4 h-4 shrink-0" />
                PISTAS CONFLITANTES — DESMARQUE UMA OPÇÃO
              </div>
            )}
          </div>

          {selectedClueObjects.length > 0 && remainingCountries.length > 0 && (
            <div className="bg-[#F3EFE6] border-l-4 border-[#0B5D3B] px-4 py-3 space-y-1">
              {selectedClueObjects.map((c) => (
                <p key={c.id} className="text-xs text-[#2E2A25]">
                  <strong className="font-mono uppercase text-[#0B5D3B]">{c.label}:</strong>{' '}
                  {c.explanation}
                </p>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Side-by-Side Technical Comparison (Mobile Cards + Desktop Table) */}
      <section className="bg-[#FAF7F0] border-2 border-[#171513] overflow-hidden">
        <div className="px-4 sm:px-5 py-3.5 border-b-2 border-[#171513] bg-[#EAE3D2] flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-display text-base font-bold uppercase tracking-tight text-[#171513]">
            Quadro Comparativo Lado a Lado
          </h2>
          <span className="font-mono text-[11px] text-[#5D574C]">
            CLIQUE NO PAÍS PARA ABRIR O GUIA
          </span>
        </div>

        {/* Mobile Stacked Cards (md:hidden) — Zero horizontal overflow */}
        <div className="md:hidden divide-y-2 divide-[#171513]">
          {duel.comparisonRows.map((row) => (
            <div key={row.label} className="p-4 space-y-3">
              <div className="font-mono text-xs font-bold uppercase tracking-wider text-[#0B5D3B] border-b border-[#171513]/20 pb-1.5">
                {row.label}
              </div>
              <div className="space-y-3">
                {duel.countries.map((code) => {
                  const country = COUNTRIES_BY_CODE[code];
                  const cell = row.values[code];
                  const isDimmed =
                    activeClues.length > 0 && !remainingCountries.includes(code);
                  if (!cell) return null;
                  const handleContinentClick = (cont: string) => {
    setContinentFilter(cont);
    const firstMatch = DUELS.find((d) => {
      if (cont === 'Ilhas') return Boolean(d.isIslandDuel);
      if (cont === 'Todos') return true;
      return d.countries.some((c) => COUNTRIES_BY_CODE[c].continent === cont);
    });
    if (firstMatch && firstMatch.id !== selectedDuelId) {
      const currentStillMatches =
        cont === 'Todos' ||
        (cont === 'Ilhas'
          ? Boolean(duel.isIslandDuel)
          : duel.countries.some((c) => COUNTRIES_BY_CODE[c].continent === cont));
      if (!currentStillMatches) {
        onSelectDuel(firstMatch.id);
        setActiveClues([]);
      }
    }
  };

  return (
                    <div
                      key={code}
                      className={`p-3 bg-[#F3EFE6] border border-[#171513]/30 space-y-2 transition-opacity ${
                        isDimmed ? 'opacity-30' : ''
                      }`}
                    >
                      <button
                        onClick={() => onOpenCountry(code)}
                        className="flex items-center justify-between w-full text-left cursor-pointer"
                      >
                        <span className="flex items-center gap-2 font-display text-sm font-bold text-[#171513]">
                          <CountryFlag code={code} name={country.name} size="sm" />
                          <span>{country.name}</span>
                        </span>
                        <span className="font-mono text-[10px] text-[#6E675B]">
                          {country.domain} ↗
                        </span>
                      </button>

                      {cell.svgId && (
                        <VisualClueSvg
                          svgId={cell.svgId}
                          imageUrl={cell.imageUrl}
                          imageCaption={cell.imageCaption}
                          alt={`${row.label} — ${country.name}`}
                          className="w-full h-24"
                        />
                      )}

                      <p
                        className={`text-xs leading-snug ${
                          cell.highlight
                            ? 'text-[#171513] font-semibold bg-[#F4C430]/45 border-l-3 border-[#171513] px-2 py-1.5'
                            : 'text-[#433E36]'
                        }`}
                      >
                        {cell.text}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        {/* Desktop Side-by-Side Table (hidden md:block) */}
        <div className="hidden md:block overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[700px]">
            <thead>
              <tr className="border-b-2 border-[#171513] bg-[#FAF7F0]">
                <th className="sticky left-0 z-10 bg-[#FAF7F0] p-4 font-mono text-[11px] font-bold uppercase tracking-wider text-[#6E675B] w-44 min-w-[160px] border-r-2 border-[#171513]/30">
                  Critério / Pista
                </th>
                {duel.countries.map((code) => {
                  const country = COUNTRIES_BY_CODE[code];
                  const isDimmed =
                    activeClues.length > 0 && !remainingCountries.includes(code);
                  const handleContinentClick = (cont: string) => {
    setContinentFilter(cont);
    const firstMatch = DUELS.find((d) => {
      if (cont === 'Ilhas') return Boolean(d.isIslandDuel);
      if (cont === 'Todos') return true;
      return d.countries.some((c) => COUNTRIES_BY_CODE[c].continent === cont);
    });
    if (firstMatch && firstMatch.id !== selectedDuelId) {
      const currentStillMatches =
        cont === 'Todos' ||
        (cont === 'Ilhas'
          ? Boolean(duel.isIslandDuel)
          : duel.countries.some((c) => COUNTRIES_BY_CODE[c].continent === cont));
      if (!currentStillMatches) {
        onSelectDuel(firstMatch.id);
        setActiveClues([]);
      }
    }
  };

  return (
                    <th
                      key={code}
                      className={`p-4 border-r last:border-r-0 border-[#171513]/20 transition-opacity ${
                        isDimmed ? 'opacity-30' : ''
                      }`}
                    >
                      <button
                        onClick={() => onOpenCountry(code)}
                        className="group flex items-start gap-2.5 text-left cursor-pointer"
                      >
                        <CountryFlag code={code} name={country.name} size="md" className="mt-0.5" />
                        <div>
                          <div className="font-display text-base font-bold text-[#171513] group-hover:text-[#0B5D3B] flex items-center gap-1">
                            {country.name}
                            <ArrowUpRight className="w-3.5 h-3.5 opacity-50 group-hover:opacity-100" />
                          </div>
                          <div className="font-mono text-[11px] text-[#6E675B]">
                            {country.domain} • {country.phoneCode} • Mão {country.drivingSide}
                          </div>
                        </div>
                      </button>
                    </th>
                  );
                })}
              </tr>
            </thead>
            <tbody className="divide-y divide-[#171513]/20">
              {duel.comparisonRows.map((row) => (
                <tr key={row.label} className="hover:bg-[#F3EFE6]/70 transition-colors">
                  <td className="sticky left-0 z-10 p-4 align-top border-r-2 border-[#171513]/30 bg-[#F3EFE6]">
                    <span className="font-display text-sm font-bold text-[#171513]">
                      {row.label}
                    </span>
                  </td>
                  {duel.countries.map((code) => {
                    const cell = row.values[code];
                    const isDimmed =
                      activeClues.length > 0 && !remainingCountries.includes(code);
                    const handleContinentClick = (cont: string) => {
    setContinentFilter(cont);
    const firstMatch = DUELS.find((d) => {
      if (cont === 'Ilhas') return Boolean(d.isIslandDuel);
      if (cont === 'Todos') return true;
      return d.countries.some((c) => COUNTRIES_BY_CODE[c].continent === cont);
    });
    if (firstMatch && firstMatch.id !== selectedDuelId) {
      const currentStillMatches =
        cont === 'Todos' ||
        (cont === 'Ilhas'
          ? Boolean(duel.isIslandDuel)
          : duel.countries.some((c) => COUNTRIES_BY_CODE[c].continent === cont));
      if (!currentStillMatches) {
        onSelectDuel(firstMatch.id);
        setActiveClues([]);
      }
    }
  };

  return (
                      <td
                        key={code}
                        className={`p-4 align-top border-r last:border-r-0 border-[#171513]/20 transition-opacity ${
                          isDimmed ? 'opacity-25' : ''
                        }`}
                      >
                        {cell && (
                          <div className="space-y-2.5">
                            {cell.svgId && (
                              <VisualClueSvg
                                svgId={cell.svgId}
                                imageUrl={cell.imageUrl}
                                imageCaption={cell.imageCaption}
                                alt={`${row.label} — ${COUNTRIES_BY_CODE[code].name}`}
                                className="w-full max-w-[210px] h-24"
                              />
                            )}
                            <p
                              className={`text-sm leading-snug ${
                                cell.highlight
                                  ? 'text-[#171513] font-semibold bg-[#F4C430]/45 border-l-3 border-[#171513] px-2.5 py-1.5'
                                  : 'text-[#433E36]'
                              }`}
                            >
                              {cell.text}
                            </p>
                          </div>
                        )}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
};
