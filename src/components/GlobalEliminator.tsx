import React, { useMemo, useState } from 'react';
import { ArrowUpRight, Filter, RotateCcw, Search, Swords, X } from 'lucide-react';
import { CAMERA_GEN_BY_ID } from '../data/cameraGenerations';
import { COUNTRIES } from '../data/countries';
import { DUELS } from '../data/duels';
import {
  CameraGenerationId,
  Country,
  CountryCode,
  RoadLineType,
  ScriptFamily,
} from '../types/geo';
import { CountryFlag } from './CountryFlag';
import { normalizeText } from '../utils/text';

type GenFilterId = CameraGenerationId | 'gen3_only';

const CAMERA_GEN_OPTIONS: { id: GenFilterId; label: string }[] = [
  { id: 'gen4', label: 'Gen 4 (Nítida)' },
  { id: 'gen3', label: 'Gen 3 (Clássica)' },
  { id: 'gen3_only', label: 'Só Gen 3 (Sem Gen 4!)' },
  { id: 'gen2', label: 'Gen 2 (Halo / Círculo)' },
  { id: 'shitcam', label: 'Shitcam / Smallcam' },
  { id: 'gen1', label: 'Gen 1 (Rara)' },
];

interface GlobalEliminatorProps {
  onOpenCountry: (code: CountryCode) => void;
  onOpenDuel: (duelId: string) => void;
}

const ROAD_LINE_OPTIONS: { id: RoadLineType; label: string }[] = [
  { id: 'borda-amarela', label: 'Borda Amarela' },
  { id: 'centro-amarelo', label: 'Centro Amarelo' },
  { id: 'borda-branca', label: 'Tudo Branco / Borda Branca' },
  { id: 'tracejada-curta', label: 'Tracejada Curta (SE)' },
];

const SCRIPT_OPTIONS: ScriptFamily[] = [
  'Latino',
  'Cirílico',
  'Grego',
  'Georgiano',
  'Árabe',
  'Hebraico',
  'Japonês',
  'Hangul',
  'Chinês',
  'Tailandês',
  'Khmer',
  'Devanagari',
  'Bengali',
  'Cingalês',
  'Tibetano',
];

const CONTINENT_OPTIONS: Country['continent'][] = [
  'Europa',
  'Ásia',
  'América do Sul',
  'América do Norte',
  'África',
  'Oceania',
];

export const GlobalEliminator: React.FC<GlobalEliminatorProps> = ({
  onOpenCountry,
  onOpenDuel,
}) => {
  const [hemisphere, setHemisphere] = useState<'Norte' | 'Sul' | null>(null);
  const [drivingSide, setDrivingSide] = useState<'Esquerda' | 'Direita' | null>(null);
  const [roadLine, setRoadLine] = useState<RoadLineType | null>(null);
  const [script, setScript] = useState<ScriptFamily | null>(null);
  const [speedUnit, setSpeedUnit] = useState<'km/h' | 'mph' | null>(null);
  const [continent, setContinent] = useState<Country['continent'] | null>(null);
  const [cameraGen, setCameraGen] = useState<GenFilterId | null>(null);
  const [clueQuery, setClueQuery] = useState('');

  const activeFiltersCount =
    [hemisphere, drivingSide, roadLine, script, speedUnit, continent, cameraGen].filter(Boolean)
      .length + (clueQuery.trim() ? 1 : 0);

  const resetAll = () => {
    setHemisphere(null);
    setDrivingSide(null);
    setRoadLine(null);
    setScript(null);
    setSpeedUnit(null);
    setContinent(null);
    setCameraGen(null);
    setClueQuery('');
  };

  const remaining = useMemo(() => {
    const q = normalizeText(clueQuery.trim());
    return COUNTRIES.filter((c) => {
      if (hemisphere && c.hemisphere !== hemisphere) return false;
      if (drivingSide && c.drivingSide !== drivingSide) return false;
      if (roadLine && c.roadLineType !== roadLine) return false;
      if (script && c.script !== script) return false;
      if (speedUnit && c.speedUnit !== speedUnit) return false;
      if (continent && c.continent !== continent) return false;
      if (cameraGen) {
        const gens = c.cameraGenerations || [];
        if (cameraGen === 'gen3_only') {
          if (!gens.includes('gen3') || gens.includes('gen4')) return false;
        } else if (!gens.includes(cameraGen)) {
          return false;
        }
      }

      if (q) {
        const clueText = Object.values(c.clues)
          .map((cl) => `${cl.title} ${cl.summary} ${cl.tags.join(' ')}`)
          .join(' ');
        const haystack = normalizeText(
          `${c.name} ${c.englishName} ${c.domain} ${c.goldenTip} ${c.streetWords.join(' ')} ${(c.uniqueChars || []).join(' ')} ${clueText}`
        );
        if (!haystack.includes(q)) return false;
      }
      return true;
    }).sort((a, b) => a.name.localeCompare(b.name, 'pt-BR'));
  }, [hemisphere, drivingSide, roadLine, script, speedUnit, continent, cameraGen, clueQuery]);

  const suggestedDuels = useMemo(() => {
    if (remaining.length < 2 || remaining.length > 12) return [];
    const codeSet = new Set(remaining.map((c) => c.code));
    return DUELS.filter(
      (d) => d.countries.filter((code) => codeSet.has(code)).length >= 2
    ).slice(0, 4);
  }, [remaining]);

  const eliminatedPct = Math.round(((COUNTRIES.length - remaining.length) / COUNTRIES.length) * 100);

  return (
    <div className="space-y-6">
      {/* Control Panel */}
      <div className="bg-[#FAF7F0] border-2 border-[#171513] shadow-[5px_5px_0px_#171513]">
        <div className="p-4 sm:p-5 bg-[#171513] text-[#FAF7F0] flex flex-wrap items-center justify-between gap-3">
          <div>
            <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-[#F4C430] inline-flex items-center gap-1.5">
              <Filter className="w-3.5 h-3.5" />
              IDENTIFICADOR DE PAÍS • TREINO NO-MOVE
            </span>
            <h2 className="font-display text-2xl font-bold mt-0.5">
              Eliminador Global de {COUNTRIES.length} Países
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <span className="font-mono text-xs font-bold px-3 py-1 bg-[#0B5D3B] text-white border border-[#FAF7F0]/30">
              {remaining.length} / {COUNTRIES.length} RESTANTES
            </span>
            {activeFiltersCount > 0 && (
              <button
                onClick={resetAll}
                className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#F4C430] text-[#171513] font-mono text-xs font-bold uppercase hover:bg-white transition cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Limpar ({activeFiltersCount})
              </button>
            )}
          </div>
        </div>

        {/* Elimination progress bar */}
        <div className="h-2 bg-[#EAE3D2] border-b-2 border-[#171513]">
          <div
            className="h-full bg-[#0B5D3B] transition-all duration-300"
            style={{ width: `${eliminatedPct}%` }}
          />
        </div>

        <div className="p-4 sm:p-6 space-y-5">
          {/* Quick Text Filter */}
          <div className="relative">
            <Search className="w-4 h-4 text-[#6E675B] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={clueQuery}
              onChange={(e) => setClueQuery(e.target.value)}
              placeholder="Filtrar por pista específica (ex.: fita preta, snorkel, placa amarela, ALTO, PARE, escada, lowcam)..."
              className="w-full pl-9 pr-8 py-2.5 bg-[#F3EFE6] border-2 border-[#171513]/40 text-sm text-[#171513] placeholder:text-[#787166] focus:outline-none focus:border-[#171513]"
            />
            {clueQuery && (
              <button
                onClick={() => setClueQuery('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#6E675B] hover:text-[#171513] cursor-pointer"
                title="Limpar busca"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Filter Groups */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {/* 1. Hemisphere */}
            <FilterGroup label="1. Sol & Bússola (Hemisfério)">
              <ToggleChip
                active={hemisphere === 'Norte'}
                onClick={() => setHemisphere((v) => (v === 'Norte' ? null : 'Norte'))}
                label="Bússola SUL → Hemisfério Norte"
              />
              <ToggleChip
                active={hemisphere === 'Sul'}
                onClick={() => setHemisphere((v) => (v === 'Sul' ? null : 'Sul'))}
                label="Bússola NORTE → Hemisfério Sul"
              />
            </FilterGroup>

            {/* 2. Driving Side */}
            <FilterGroup label="2. Mão de Direção">
              <ToggleChip
                active={drivingSide === 'Esquerda'}
                onClick={() => setDrivingSide((v) => (v === 'Esquerda' ? null : 'Esquerda'))}
                label="Mão Esquerda (Inglesa)"
              />
              <ToggleChip
                active={drivingSide === 'Direita'}
                onClick={() => setDrivingSide((v) => (v === 'Direita' ? null : 'Direita'))}
                label="Mão Direita"
              />
            </FilterGroup>

            {/* 3. Speed Unit */}
            <FilterGroup label="3. Unidade de Velocidade">
              <ToggleChip
                active={speedUnit === 'km/h'}
                onClick={() => setSpeedUnit((v) => (v === 'km/h' ? null : 'km/h'))}
                label="km/h (Métrico)"
              />
              <ToggleChip
                active={speedUnit === 'mph'}
                onClick={() => setSpeedUnit((v) => (v === 'mph' ? null : 'mph'))}
                label="mph (Milhas: EUA, GB, PR, GU)"
              />
            </FilterGroup>

            {/* 4. Road Lines */}
            <FilterGroup label="4. Linhas do Asfalto" className="md:col-span-2 lg:col-span-2">
              {ROAD_LINE_OPTIONS.map((opt) => (
                <ToggleChip
                  key={opt.id}
                  active={roadLine === opt.id}
                  onClick={() => setRoadLine((v) => (v === opt.id ? null : opt.id))}
                  label={opt.label}
                />
              ))}
            </FilterGroup>

            {/* 5. Continent */}
            <FilterGroup label="5. Continente">
              {CONTINENT_OPTIONS.map((cont) => (
                <ToggleChip
                  key={cont}
                  active={continent === cont}
                  onClick={() => setContinent((v) => (v === cont ? null : cont))}
                  label={cont}
                />
              ))}
            </FilterGroup>

            {/* 6. Camera Generations */}
            <FilterGroup label="6. Geração de Câmera" className="md:col-span-2 lg:col-span-3">
              {CAMERA_GEN_OPTIONS.map((opt) => (
                <ToggleChip
                  key={opt.id}
                  active={cameraGen === opt.id}
                  onClick={() => setCameraGen((v) => (v === opt.id ? null : opt.id))}
                  label={opt.label}
                />
              ))}
            </FilterGroup>

            {/* 7. Script */}
            <FilterGroup label="7. Alfabeto / Escrita" className="md:col-span-2 lg:col-span-3">
              {SCRIPT_OPTIONS.map((sc) => (
                <ToggleChip
                  key={sc}
                  active={script === sc}
                  onClick={() => setScript((v) => (v === sc ? null : sc))}
                  label={sc}
                />
              ))}
            </FilterGroup>
          </div>
        </div>
      </div>

      {/* Suggested Tiebreaker Duels */}
      {suggestedDuels.length > 0 && (
        <div className="bg-[#F4C430] border-2 border-[#171513] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-2 font-mono text-xs font-bold uppercase text-[#171513]">
            <Swords className="w-4 h-4 shrink-0" />
            <span>DUELO SUGERIDO PARA DESEMPATAR ESSES CANDIDATOS:</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {suggestedDuels.map((d) => (
              <button
                key={d.id}
                onClick={() => onOpenDuel(d.id)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#171513] text-[#FAF7F0] hover:bg-[#0B5D3B] font-mono text-xs font-bold uppercase cursor-pointer transition"
              >
                <span>{d.title}</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#F4C430]" />
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Remaining Countries Grid */}
      {remaining.length === 0 ? (
        <div className="bg-[#FAF7F0] border-2 border-[#171513] p-10 text-center space-y-3">
          <div className="font-mono text-sm font-bold text-[#C82323] uppercase">
            NENHUM PAÍS COMBINA COM TODOS ESSES FILTROS AO MESMO TEMPO.
          </div>
          <button
            onClick={resetAll}
            className="px-4 py-2 bg-[#171513] text-[#F4C430] font-mono text-xs font-bold uppercase cursor-pointer"
          >
            Resetar Filtros
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {remaining.map((c) => (
            <button
              key={c.code}
              onClick={() => onOpenCountry(c.code)}
              className="text-left group bg-[#FAF7F0] border-2 border-[#171513] hover:shadow-[4px_4px_0px_#171513] transition-all flex flex-col justify-between cursor-pointer"
            >
              <div className="p-4 space-y-2.5">
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <CountryFlag code={c.code} name={c.name} size="md" />
                    <div>
                      <h3 className="font-display text-base font-bold text-[#171513] group-hover:text-[#0B5D3B] leading-tight">
                        {c.name}
                      </h3>
                      <p className="font-mono text-[10px] uppercase text-[#6E675B]">
                        {c.continent} • {c.script}
                      </p>
                    </div>
                  </div>
                  <span className="font-mono text-[11px] font-bold px-2 py-0.5 bg-[#0B5D3B] text-white shrink-0">
                    {c.domain}
                  </span>
                </div>

                <p className="text-xs text-[#433E36] leading-relaxed line-clamp-3">{c.goldenTip}</p>

                {c.cameraGenerations && c.cameraGenerations.length > 0 && (
                  <div className="flex flex-wrap items-center gap-1 pt-0.5">
                    {c.cameraGenerations.map((gId) => {
                      const g = CAMERA_GEN_BY_ID[gId];
                      return (
                        <span
                          key={gId}
                          className={`font-mono text-[9px] font-bold uppercase px-1.5 py-0.5 border border-[#171513]/60 ${g.badgeBg}`}
                        >
                          {g.shortLabel}
                        </span>
                      );
                    })}
                  </div>
                )}
              </div>

              <div className="px-4 py-2 bg-[#F3EFE6] border-t border-[#171513]/20 flex items-center justify-between font-mono text-[10px] text-[#5D574C]">
                <span>
                  Mão {c.drivingSide} • Hem. {c.hemisphere} • {c.speedUnit}
                </span>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#171513] opacity-50 group-hover:opacity-100" />
              </div>
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

const FilterGroup: React.FC<{
  label: string;
  className?: string;
  children: React.ReactNode;
}> = ({ label, className = '', children }) => (
  <div className={`space-y-2 ${className}`}>
    <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#6E675B] block">
      {label}
    </span>
    <div className="flex flex-wrap gap-1.5">{children}</div>
  </div>
);

const ToggleChip: React.FC<{
  active: boolean;
  label: string;
  onClick: () => void;
}> = ({ active, label, onClick }) => (
  <button
    type="button"
    onClick={onClick}
    className={`px-2.5 py-1.5 border border-[#171513] font-mono text-[11px] font-bold transition cursor-pointer ${
      active
        ? 'bg-[#0B5D3B] text-white shadow-[2px_2px_0px_#171513]'
        : 'bg-[#F3EFE6] text-[#171513] hover:bg-[#F4C430]/40'
    }`}
  >
    {label}
  </button>
);
