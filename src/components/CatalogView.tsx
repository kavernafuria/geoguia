import React, { useEffect, useMemo, useState } from 'react';
import { ArrowUpRight, Layers, Search, Trees } from 'lucide-react';
import { COUNTRIES } from '../data/countries';
import { CLUE_CATEGORIES, ClueCategory, CountryCode } from '../types/geo';
import { VisualClueSvg } from './VisualClueSvg';
import { VegetationView } from './VegetationView';
import { CountryFlag } from './CountryFlag';
import { normalizeText } from '../utils/text';

export type CatalogSubTab = 'clues' | 'vegetation';

interface CatalogViewProps {
  initialCategory?: ClueCategory;
  subTab?: CatalogSubTab;
  onSubTabChange?: (tab: CatalogSubTab) => void;
  onOpenCountry: (code: CountryCode) => void;
  onOpenDuel: (duelId: string) => void;
  onOpenBrazilMap: () => void;
}

const CONTINENTS = ['Todos', 'Europa', 'Ásia', 'América do Sul', 'América do Norte', 'Oceania', 'África'];

export const CatalogView: React.FC<CatalogViewProps> = ({
  initialCategory = 'roadLines',
  subTab = 'clues',
  onSubTabChange,
  onOpenCountry,
  onOpenDuel,
  onOpenBrazilMap,
}) => {
  const [internalSubTab, setInternalSubTab] = useState<CatalogSubTab>(subTab);
  const [category, setCategory] = useState<ClueCategory>(initialCategory);
  const [continent, setContinent] = useState<string>('Todos');
  const [drivingSide, setDrivingSide] = useState<'Todas' | 'Esquerda' | 'Direita'>('Todas');
  const [query, setQuery] = useState('');

  useEffect(() => {
    setInternalSubTab(subTab);
  }, [subTab]);

  const setActiveSubTab = (next: CatalogSubTab) => {
    setInternalSubTab(next);
    onSubTabChange?.(next);
  };

  const activeCategoryMeta = CLUE_CATEGORIES.find((c) => c.id === category)!;

  const filteredCountries = useMemo(() => {
    const q = normalizeText(query.trim());
    return [...COUNTRIES]
      .sort((a, b) => a.name.localeCompare(b.name, 'pt-BR'))
      .filter((country) => {
        if (continent !== 'Todos' && country.continent !== continent) return false;
        if (drivingSide !== 'Todas' && country.drivingSide !== drivingSide) return false;
        if (!q) return true;
        const clue = country.clues[category];
        return (
          normalizeText(country.name).includes(q) ||
          normalizeText(clue.title).includes(q) ||
          normalizeText(clue.summary).includes(q) ||
          clue.tags.some((t) => normalizeText(t).includes(q))
        );
      });
  }, [category, continent, drivingSide, query]);

  return (
    <div className="space-y-6">
      {/* Header & Sub-tab Selector */}
      <div className="space-y-4">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b-2 border-[#171513] pb-4">
          <div>
            <span className="font-mono text-[11px] font-bold uppercase tracking-widest text-[#0B5D3B]">
              {internalSubTab === 'vegetation'
                ? 'ATLAS BOTÂNICO COMPARATIVO'
                : 'CATÁLOGO DE PRANCHAS VISUAIS'}
            </span>
            <h1 className="font-display text-3xl font-bold text-[#171513] tracking-tight">
              {internalSubTab === 'vegetation'
                ? 'Comparativo de Vegetações & Biomas'
                : activeCategoryMeta.label}
            </h1>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setActiveSubTab('clues')}
              className={`inline-flex items-center gap-2 px-3.5 py-2 border-2 border-[#171513] text-xs font-mono font-bold uppercase cursor-pointer transition-all ${
                internalSubTab === 'clues'
                  ? 'bg-[#171513] text-[#FAF7F0] shadow-[3px_3px_0px_#0B5D3B]'
                  : 'bg-[#FAF7F0] text-[#171513] hover:bg-[#EAE3D2]'
              }`}
            >
              <Layers className="w-3.5 h-3.5" />
              01 Pistas &amp; Carros
            </button>
            <button
              onClick={() => setActiveSubTab('vegetation')}
              className={`inline-flex items-center gap-2 px-3.5 py-2 border-2 border-[#171513] text-xs font-mono font-bold uppercase cursor-pointer transition-all ${
                internalSubTab === 'vegetation'
                  ? 'bg-[#171513] text-[#FAF7F0] shadow-[3px_3px_0px_#0B5D3B]'
                  : 'bg-[#FAF7F0] text-[#171513] hover:bg-[#EAE3D2]'
              }`}
            >
              <Trees className="w-3.5 h-3.5" />
              02 Vegetações (Novo)
            </button>
          </div>
        </div>

        {internalSubTab === 'clues' && (
          <div className="grid grid-cols-2 sm:flex sm:flex-wrap gap-2">
            {CLUE_CATEGORIES.map((cat) => {
              const active = cat.id === category;
              return (
                <button
                  key={cat.id}
                  onClick={() => setCategory(cat.id)}
                  className={`px-3 py-2 border border-[#171513] text-[11px] sm:text-xs font-mono font-semibold uppercase tracking-wide transition-all cursor-pointer text-center ${
                    active
                      ? 'bg-[#0B5D3B] text-white shadow-[2px_2px_0px_#171513]'
                      : 'bg-[#FAF7F0] text-[#171513] hover:bg-[#EAE3D2]'
                  }`}
                >
                  <span className="sm:hidden">{cat.shortLabel}</span>
                  <span className="hidden sm:inline">{cat.label}</span>
                </button>
              );
            })}
          </div>
        )}
      </div>

      {internalSubTab === 'vegetation' ? (
        <VegetationView
          onOpenCountry={onOpenCountry}
          onOpenDuel={onOpenDuel}
          onOpenBrazilMap={onOpenBrazilMap}
        />
      ) : (
        <>

      {/* Filters Toolbar */}
      <div className="bg-[#FAF7F0] border-2 border-[#171513] p-3.5 flex flex-col lg:flex-row gap-3 lg:items-center justify-between">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-[#6E675B] absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={`Filtrar em ${activeCategoryMeta.shortLabel} (ex.: amarela, vermelha, 5 listras)...`}
            className="w-full pl-9 pr-3 py-2 bg-[#F3EFE6] border border-[#171513]/40 text-sm text-[#171513] placeholder:text-[#787166] focus:outline-none focus:border-[#171513]"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2.5 text-xs font-mono">
          <select
            value={continent}
            onChange={(e) => setContinent(e.target.value)}
            className="bg-[#F3EFE6] border border-[#171513] px-2.5 py-1.5 text-[#171513] focus:outline-none cursor-pointer"
          >
            {CONTINENTS.map((c) => (
              <option key={c} value={c}>
                CONTINENTE: {c.toUpperCase()}
              </option>
            ))}
          </select>

          <select
            value={drivingSide}
            onChange={(e) => setDrivingSide(e.target.value as 'Todas' | 'Esquerda' | 'Direita')}
            className="bg-[#F3EFE6] border border-[#171513] px-2.5 py-1.5 text-[#171513] focus:outline-none cursor-pointer"
          >
            <option value="Todas">MÃO: TODAS</option>
            <option value="Esquerda">MÃO ESQUERDA</option>
            <option value="Direita">MÃO DIREITA</option>
          </select>

          <span className="px-2 py-1 bg-[#171513] text-[#FAF7F0] font-bold">
            {filteredCountries.length} PAÍSES
          </span>
        </div>
      </div>

      {/* Plates Grid */}
      {filteredCountries.length === 0 ? (
        <div className="bg-[#FAF7F0] border-2 border-[#171513] p-10 text-center text-[#5D574C] text-sm font-mono">
          Nenhuma prancha encontrada para esses filtros.
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredCountries.map((country) => {
            const clue = country.clues[category];
            return (
              <article
                key={country.code}
                className="group bg-[#FAF7F0] border-2 border-[#171513] flex flex-col justify-between transition-all hover:shadow-[4px_4px_0px_#171513]"
              >
                <div className="p-4 space-y-3">
                  {/* Card Top */}
                  <div className="flex items-start justify-between gap-2 pb-2 border-b border-[#171513]/15">
                    <button
                      onClick={() => onOpenCountry(country.code)}
                      className="flex items-center gap-2 text-left cursor-pointer"
                    >
                      <CountryFlag code={country.code} name={country.name} size="md" />
                      <div>
                        <div className="font-display font-bold text-[#171513] group-hover:text-[#0B5D3B] text-base flex items-center gap-1 leading-tight">
                          {country.name}
                          <ArrowUpRight className="w-3.5 h-3.5 opacity-50 group-hover:opacity-100" />
                        </div>
                        <div className="font-mono text-[10px] uppercase text-[#6E675B]">
                          {country.continent} • Mão {country.drivingSide}
                        </div>
                      </div>
                    </button>
                    <span className="font-mono text-[11px] font-bold px-1.5 py-0.5 bg-[#EAE3D2] border border-[#171513]/30 text-[#171513]">
                      {country.domain}
                    </span>
                  </div>

                  {/* Technical Diagram */}
                  <VisualClueSvg
                    svgId={clue.svgId}
                    imageUrl={clue.imageUrl}
                    imageCaption={clue.imageCaption}
                    imageCredit={clue.imageCredit}
                    alt={`${clue.title} — ${country.name}`}
                    className="w-full h-32"
                  />

                  {/* Caption */}
                  <div>
                    <h3 className="font-display text-sm font-bold text-[#171513]">{clue.title}</h3>
                    <p className="text-xs text-[#433E36] mt-1 leading-relaxed">{clue.summary}</p>
                  </div>
                </div>

                {/* Tags strip */}
                <div className="px-4 py-2.5 bg-[#F3EFE6] border-t border-[#171513]/15 flex flex-wrap gap-1.5">
                  {clue.tags.map((tag) => (
                    <button
                      key={tag}
                      onClick={() => setQuery(tag)}
                      className="font-mono text-[10px] uppercase px-2 py-0.5 bg-[#FAF7F0] border border-[#171513]/30 text-[#433E36] hover:bg-[#F4C430] hover:text-[#171513] hover:border-[#171513] transition cursor-pointer"
                    >
                      #{tag}
                    </button>
                  ))}
                </div>
              </article>
            );
          })}
        </div>
      )}
        </>
      )}
    </div>
  );
};
