import React, { useEffect, useMemo, useState } from 'react';
import { ArrowLeft, ArrowUpRight, Layers, MapPin, Search, Trees } from 'lucide-react';
import { CAMERA_GEN_BY_ID } from '../data/cameraGenerations';
import { COUNTRIES, COUNTRIES_BY_CODE } from '../data/countries';
import { DUELS } from '../data/duels';
import { VEGETATION_DUELS, VEGETATION_ITEMS } from '../data/vegetation';
import { CameraGenerationId, CLUE_CATEGORIES, ClueCategory, CountryCode } from '../types/geo';
import { VisualClueSvg } from './VisualClueSvg';
import { VegetationView } from './VegetationView';
import { CountryAutocomplete } from './CountryAutocomplete';
import { CountryFlag } from './CountryFlag';
import { normalizeText } from '../utils/text';

export type CatalogSubTab = 'clues' | 'vegetation';

interface CatalogViewProps {
  initialCategory?: ClueCategory;
  subTab?: CatalogSubTab;
  onSubTabChange?: (tab: CatalogSubTab) => void;
  onOpenCountry: (code: CountryCode) => void;
  onOpenDuel: (duelId: string) => void;
  onOpenGenerationMap?: (gen: CameraGenerationId) => void;
  onOpenBrazilMap: () => void;
}

const CONTINENTS = ['Todos', 'Europa', 'Ásia', 'América do Sul', 'América do Norte', 'Oceania', 'África'];

export const CatalogView: React.FC<CatalogViewProps> = ({
  initialCategory = 'roadLines',
  subTab = 'clues',
  onSubTabChange,
  onOpenCountry,
  onOpenDuel,
  onOpenGenerationMap,
  onOpenBrazilMap,
}) => {
  const [internalSubTab, setInternalSubTab] = useState<CatalogSubTab>(subTab);
  const [category, setCategory] = useState<ClueCategory>(initialCategory);
  const [continent, setContinent] = useState<string>('Todos');
  const [drivingSide, setDrivingSide] = useState<'Todas' | 'Esquerda' | 'Direita'>('Todas');
  const [query, setQuery] = useState('');
  const [selectedCountryCode, setSelectedCountryCode] = useState<CountryCode | null>(null);
  const [showAllInCurated, setShowAllInCurated] = useState(false);

  useEffect(() => {
    setInternalSubTab(subTab);
  }, [subTab]);

  useEffect(() => {
    setCategory(initialCategory);
    setShowAllInCurated(false);
  }, [initialCategory]);

  const setActiveSubTab = (next: CatalogSubTab) => {
    setInternalSubTab(next);
    setSelectedCountryCode(null);
    onSubTabChange?.(next);
  };

  const activeCategoryMeta = CLUE_CATEGORIES.find((c) => c.id === category)!;
  const selectedCountry = selectedCountryCode ? COUNTRIES_BY_CODE[selectedCountryCode] : null;
  const isCuratedPhotoCategory =
    category === 'bollards' || category === 'poles' || category === 'googleCar';

  const filteredCountries = useMemo(() => {
    const q = normalizeText(query.trim());
    return [...COUNTRIES]
      .sort((a, b) => a.name.localeCompare(b.name, 'pt-BR'))
      .filter((country) => {
        if (isCuratedPhotoCategory && !showAllInCurated && !country.clues[category].imageUrl) {
          return false;
        }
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
  }, [category, continent, drivingSide, isCuratedPhotoCategory, query, showAllInCurated]);

  const countryCatalogBundle = useMemo(() => {
    if (!selectedCountry) return null;
    const code = selectedCountry.code;
    const relatedDuels = DUELS.filter((d) => d.countries.includes(code));
    const vegSpecies = VEGETATION_ITEMS.filter((v) => v.countries.includes(code));
    const vegLandscapes = VEGETATION_DUELS.flatMap((duel) =>
      duel.columns
        .filter((col) => col.countries.includes(code))
        .map((col) => ({ duel, col }))
    );
    return { relatedDuels, vegSpecies, vegLandscapes };
  }, [selectedCountry]);

  return (
    <div className="space-y-6">
      {/* Header & Sub-tab Selector */}
      <div className="space-y-4">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b-2 border-[#171513] pb-4">
          <div>
            <span className="font-mono text-[11px] font-bold uppercase tracking-widest text-[#0B5D3B]">
              {selectedCountry
                ? `RAIO-X COMPLETO NO CATÁLOGO • ${selectedCountry.name.toUpperCase()}`
                : internalSubTab === 'vegetation'
                  ? 'ATLAS BOTÂNICO COMPARATIVO'
                  : 'CATÁLOGO DE PRANCHAS VISUAIS'}
            </span>
            <h1 className="font-display text-3xl font-bold text-[#171513] tracking-tight">
              {selectedCountry
                ? `Tudo sobre ${selectedCountry.name}`
                : internalSubTab === 'vegetation'
                  ? 'Comparativo de Vegetações & Biomas'
                  : activeCategoryMeta.label}
            </h1>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setActiveSubTab('clues')}
              className={`inline-flex items-center gap-2 px-3.5 py-2 border-2 border-[#171513] text-xs font-mono font-bold uppercase cursor-pointer transition-all ${
                !selectedCountry && internalSubTab === 'clues'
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
                !selectedCountry && internalSubTab === 'vegetation'
                  ? 'bg-[#171513] text-[#FAF7F0] shadow-[3px_3px_0px_#0B5D3B]'
                  : 'bg-[#FAF7F0] text-[#171513] hover:bg-[#EAE3D2]'
              }`}
            >
              <Trees className="w-3.5 h-3.5" />
              02 Vegetações
            </button>
          </div>
        </div>

        {/* Country Autocomplete — See everything for a country right inside Catalog */}
        <div className="bg-[#FAF7F0] border-2 border-[#171513] p-3.5 space-y-2 shadow-[3px_3px_0px_#171513]">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#0B5D3B]">
              VER TUDO QUE TEM NO PAÍS (PISTAS, CARRO, VEGETAÇÃO &amp; RESUMO)
            </span>
            <span className="font-mono text-[10px] uppercase text-[#6E675B]">
              {COUNTRIES.length} PAÍSES DISPONÍVEIS
            </span>
          </div>
          <CountryAutocomplete
            selectedCode={selectedCountryCode}
            onSelect={setSelectedCountryCode}
            placeholder="Comece a digitar um país para ver todas as pistas dele de uma vez (ex.: Brasil, Quênia, Suíça)..."
            actionHint="Ver tudo do país"
            clearLabel="Voltar ao catálogo"
          />
        </div>

        {!selectedCountry && internalSubTab === 'clues' && (
          <div className="grid grid-cols-2 sm:flex sm:flex-wrap gap-2">
            {CLUE_CATEGORIES.map((cat) => {
              const active = cat.id === category;
              return (
                <button
                  key={cat.id}
                  onClick={() => {
                    setCategory(cat.id);
                    setShowAllInCurated(false);
                  }}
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

      {/* ==================== MODE A: FULL COUNTRY CATALOG VIEW ==================== */}
      {selectedCountry && countryCatalogBundle ? (
        <div className="space-y-7">
          {/* Quick Actions Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <button
              onClick={() => setSelectedCountryCode(null)}
              className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase px-3 py-2 bg-[#FAF7F0] border-2 border-[#171513] hover:bg-[#EAE3D2] transition cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Voltar para listagem do Catálogo
            </button>

            <div className="flex flex-wrap items-center gap-2">
              {selectedCountry.code === 'BR' && (
                <button
                  onClick={onOpenBrazilMap}
                  className="inline-flex items-center gap-1.5 text-xs font-mono font-bold uppercase px-3 py-2 bg-[#F4C430] text-[#171513] border-2 border-[#171513] shadow-[3px_3px_0px_#171513] hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-none transition-all cursor-pointer"
                >
                  <MapPin className="w-3.5 h-3.5" />
                  Mapa dos 67 DDDs do Brasil
                </button>
              )}

              {countryCatalogBundle.relatedDuels.map((d) => (
                <button
                  key={d.id}
                  onClick={() => onOpenDuel(d.id)}
                  className="inline-flex items-center gap-1.5 text-xs font-mono font-bold uppercase px-3 py-2 bg-[#FAF7F0] text-[#171513] border-2 border-[#171513] hover:bg-[#F4C430] transition cursor-pointer"
                >
                  Duelo: {d.countries.join(' × ')}
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              ))}

              <button
                onClick={() => onOpenCountry(selectedCountry.code)}
                className="inline-flex items-center gap-1.5 text-xs font-mono font-bold uppercase px-3.5 py-2 bg-[#0B5D3B] text-white border-2 border-[#171513] shadow-[3px_3px_0px_#171513] hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-none transition-all cursor-pointer"
              >
                Abrir na Aba Guias
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Country Technical Summary Card */}
          <section className="bg-[#FAF7F0] border-2 border-[#171513] shadow-[5px_5px_0px_#171513]">
            <div className="p-5 sm:p-6 border-b-2 border-[#171513] flex flex-col lg:flex-row lg:items-center justify-between gap-5">
              <div className="flex items-center gap-4">
                <CountryFlag
                  code={selectedCountry.code}
                  name={selectedCountry.name}
                  size="lg"
                  className="shadow-[2px_2px_0px_#171513]"
                />
                <div>
                  <div className="flex items-center gap-2.5">
                    <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#171513] tracking-tight">
                      {selectedCountry.name}
                    </h2>
                    <span className="font-mono text-xs font-bold px-2 py-0.5 bg-[#171513] text-[#FAF7F0]">
                      {selectedCountry.code}
                    </span>
                  </div>
                  <p className="font-mono text-xs uppercase tracking-wider text-[#6E675B] mt-1">
                    {selectedCountry.continent} • Hemisfério {selectedCountry.hemisphere} (Sol ao{' '}
                    {selectedCountry.hemisphere === 'Sul' ? 'Norte' : 'Sul'})
                  </p>
                </div>
              </div>

              <div className="lg:max-w-lg bg-[#F4C430] border-2 border-[#171513] p-3.5">
                <span className="font-mono text-[10px] font-bold uppercase tracking-widest block mb-1 text-[#171513]">
                  PISTA DE OURO
                </span>
                <p className="text-sm font-medium text-[#171513] leading-snug">
                  {selectedCountry.goldenTip}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-[1px] bg-[#171513]/20 border-t border-[#171513]/20">
              <CatalogSpecCell label="Mão de Direção" value={selectedCountry.drivingSide} />
              <CatalogSpecCell label="Domínio" value={selectedCountry.domain} mono />
              <CatalogSpecCell label="Código DDI" value={selectedCountry.phoneCode} mono />
              <CatalogSpecCell label="Velocidade" value={selectedCountry.speedUnit} mono />
              <CatalogSpecCell label="Moeda" value={selectedCountry.currency} />
              <CatalogSpecCell
                label="Idiomas"
                value={selectedCountry.languages.slice(0, 2).join(', ')}
              />
            </div>

            <div className="px-5 py-3 border-t border-[#171513]/20 flex flex-wrap items-center gap-x-6 gap-y-2.5 text-xs bg-[#FAF7F0]">
              {selectedCountry.cameraGenerations &&
                selectedCountry.cameraGenerations.length > 0 && (
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="font-mono font-bold uppercase text-[#6E675B]">
                      Gerações de Câmera:
                    </span>
                    {selectedCountry.cameraGenerations.map((genId) => {
                      const g = CAMERA_GEN_BY_ID[genId];
                      return (
                        <button
                          key={genId}
                          type="button"
                          onClick={() => onOpenGenerationMap?.(genId)}
                          title={`Filtrar países com ${g.shortLabel} no Mapa-Múndi`}
                          className={`font-mono text-[11px] font-bold uppercase px-2 py-0.5 border border-[#171513] cursor-pointer hover:opacity-85 transition ${g.badgeBg}`}
                        >
                          {g.shortLabel}
                        </button>
                      );
                    })}
                  </div>
                )}

              <div className="flex flex-wrap items-center gap-1.5">
                <span className="font-mono font-bold uppercase text-[#6E675B]">
                  Palavras de rua:
                </span>
                {selectedCountry.streetWords.map((w) => (
                  <span
                    key={w}
                    className="font-mono px-2 py-0.5 bg-[#EAE3D2] border border-[#171513]/30 text-[#171513]"
                  >
                    {w}
                  </span>
                ))}
              </div>

              {selectedCountry.uniqueChars && selectedCountry.uniqueChars.length > 0 && (
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="font-mono font-bold uppercase text-[#6E675B]">
                    Letras-chave:
                  </span>
                  {selectedCountry.uniqueChars.map((ch) => (
                    <span
                      key={ch}
                      className="font-mono font-bold px-2 py-0.5 bg-[#0B5D3B] text-white"
                    >
                      {ch}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </section>

          {/* All 6 Visual Plates of this Country */}
          <section className="space-y-4">
            <div className="border-b-2 border-[#171513] pb-2 flex items-baseline justify-between gap-2">
              <h2 className="font-display text-xl font-bold text-[#171513]">
                Todas as Pranchas Visuais &amp; Google Car — {selectedCountry.name}
              </h2>
              <span className="font-mono text-xs text-[#6E675B]">06 CATEGORIAS DO CATÁLOGO</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {CLUE_CATEGORIES.map((cat) => {
                const clue = selectedCountry.clues[cat.id];
                return (
                  <article
                    key={cat.id}
                    className="bg-[#FAF7F0] border-2 border-[#171513] flex flex-col justify-between shadow-[3px_3px_0px_#171513]"
                  >
                    <div className="p-4 space-y-3">
                      <div className="flex items-center justify-between gap-2 pb-2 border-b border-[#171513]/15">
                        <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#0B5D3B]">
                          {cat.label}
                        </span>
                        <button
                          type="button"
                          onClick={() => {
                            setCategory(cat.id);
                            setInternalSubTab('clues');
                            setSelectedCountryCode(null);
                          }}
                          className="font-mono text-[10px] uppercase px-2 py-0.5 bg-[#EAE3D2] hover:bg-[#F4C430] border border-[#171513]/40 text-[#171513] cursor-pointer transition"
                        >
                          Comparar países →
                        </button>
                      </div>

                      <VisualClueSvg
                        svgId={clue.svgId}
                        imageUrl={clue.imageUrl}
                        imageCaption={clue.imageCaption}
                        imageCredit={clue.imageCredit}
                        alt={`${cat.label} — ${selectedCountry.name}`}
                        className="w-full h-36"
                      />

                      <div>
                        <h3 className="font-display text-sm font-bold text-[#171513]">
                          {clue.title}
                        </h3>
                        <p className="text-xs text-[#433E36] mt-1 leading-relaxed">
                          {clue.summary}
                        </p>
                      </div>
                    </div>

                    <div className="px-4 py-2.5 bg-[#F3EFE6] border-t border-[#171513]/15 flex flex-wrap gap-1.5">
                      {clue.tags.map((tag) => (
                        <button
                          key={tag}
                          onClick={() => {
                            setCategory(cat.id);
                            setInternalSubTab('clues');
                            setQuery(tag);
                            setSelectedCountryCode(null);
                          }}
                          className="font-mono text-[10px] uppercase px-2 py-0.5 bg-[#FAF7F0] border border-[#171513]/30 text-[#433E36] hover:bg-[#F4C430] hover:text-[#171513] cursor-pointer transition"
                        >
                          #{tag}
                        </button>
                      ))}
                    </div>
                  </article>
                );
              })}
            </div>
          </section>

          {/* Vegetation & Biomes associated with this Country */}
          {(countryCatalogBundle.vegSpecies.length > 0 ||
            countryCatalogBundle.vegLandscapes.length > 0) && (
            <section className="space-y-4">
              <div className="border-b-2 border-[#171513] pb-2 flex items-baseline justify-between gap-2">
                <h2 className="font-display text-xl font-bold text-[#171513]">
                  Vegetações &amp; Paisagens de {selectedCountry.name}
                </h2>
                <span className="font-mono text-xs text-[#0B5D3B] font-bold">
                  {countryCatalogBundle.vegSpecies.length +
                    countryCatalogBundle.vegLandscapes.length}{' '}
                  FICHAS BOTÂNICAS
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {countryCatalogBundle.vegLandscapes.map(({ duel, col }) => (
                  <article
                    key={col.id}
                    className="bg-[#FAF7F0] border-2 border-[#171513] p-4 space-y-3 flex flex-col justify-between"
                  >
                    <div className="space-y-3">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-[10px] font-bold uppercase px-2 py-0.5 bg-[#0B5D3B] text-white">
                          {duel.badge}
                        </span>
                        <span className="font-mono text-[10px] uppercase text-[#6E675B]">
                          Paisagem
                        </span>
                      </div>

                      <VisualClueSvg
                        svgId={col.svgId}
                        imageUrl={col.imageUrl}
                        imageCaption={col.imageCaption}
                        imageCredit={col.imageCredit}
                        alt={col.regionTitle}
                        className="w-full h-36"
                      />

                      <div>
                        <h3 className="font-display text-sm font-bold text-[#171513]">
                          {col.regionTitle}
                        </h3>
                        <p className="font-mono text-[10px] uppercase text-[#6E675B] mb-1.5">
                          {col.subtitle}
                        </p>
                        <p className="text-xs text-[#433E36] leading-relaxed">
                          {col.canopyAndTrunks}
                        </p>
                      </div>
                    </div>

                    <div className="pt-2 border-t border-[#171513]/15 text-[11px] text-[#171513]">
                      <strong className="font-mono uppercase text-[#0B5D3B]">Desempate: </strong>
                      {col.roadTiebreaker}
                    </div>
                  </article>
                ))}

                {countryCatalogBundle.vegSpecies.map((item) => (
                  <article
                    key={item.id}
                    className="bg-[#FAF7F0] border-2 border-[#171513] p-4 space-y-3 flex flex-col justify-between"
                  >
                    <div className="space-y-3">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-[10px] font-bold uppercase px-2 py-0.5 bg-[#F4C430] text-[#171513] border border-[#171513]">
                          Espécie / Bioma
                        </span>
                        <span className="font-mono text-[10px] uppercase text-[#6E675B] truncate">
                          {item.group}
                        </span>
                      </div>

                      <VisualClueSvg
                        svgId={item.svgId}
                        imageUrl={item.imageUrl}
                        imageCaption={item.imageCaption}
                        imageCredit={item.imageCredit}
                        alt={item.name}
                        className="w-full h-36"
                      />

                      <div>
                        <h3 className="font-display text-sm font-bold text-[#171513]">
                          {item.name}
                        </h3>
                        <p className="text-xs text-[#433E36] mt-1 leading-relaxed">
                          {item.silhouetteCue}
                        </p>
                      </div>
                    </div>

                    <div className="pt-2 border-t border-[#171513]/15 text-[11px] text-[#433E36]">
                      <strong className="font-mono uppercase text-[#C82323]">Cuidado: </strong>
                      {item.lookalikeWarning}
                    </div>
                  </article>
                ))}
              </div>
            </section>
          )}

          {/* Field Notes & Region Guessing */}
          <section className="space-y-4">
            <div className="border-b-2 border-[#171513] pb-2 flex items-baseline justify-between">
              <h2 className="font-display text-xl font-bold text-[#171513]">
                Notas de Campo &amp; Region Guessing — {selectedCountry.name}
              </h2>
              <span className="font-mono text-xs text-[#6E675B]">ESTRATÉGIA</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {selectedCountry.metaPoints.map((pt, idx) => (
                <div
                  key={idx}
                  className="bg-[#FAF7F0] border-2 border-[#171513] p-4 sm:p-5 space-y-2"
                >
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-display text-base font-bold text-[#171513]">{pt.title}</h3>
                    <span
                      className={`font-mono text-[10px] font-bold uppercase px-2 py-0.5 border border-[#171513] shrink-0 ${
                        pt.level === 'Básico'
                          ? 'bg-[#0B5D3B] text-white'
                          : pt.level === 'Intermediário'
                            ? 'bg-[#F4C430] text-[#171513]'
                            : 'bg-[#171513] text-[#FAF7F0]'
                      }`}
                    >
                      {pt.level}
                    </span>
                  </div>
                  <p className="text-sm text-[#433E36] leading-relaxed">{pt.detail}</p>
                </div>
              ))}
            </div>
          </section>
        </div>
      ) : internalSubTab === 'vegetation' ? (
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

          {/* Curated Real-Photo Notice for Bollards, Poles & Google Car */}
          {isCuratedPhotoCategory && (
            <div className="bg-[#EFE9DC] border border-[#171513]/30 px-3.5 py-2 text-xs text-[#433E36] flex flex-wrap items-center justify-between gap-2">
              <span>
                <strong className="font-mono uppercase text-[#0B5D3B]">Curadoria visual:</strong>{' '}
                {showAllInCurated
                  ? `exibindo todos os ${COUNTRIES.length} países (incluindo fichas sem foto real).`
                  : category === 'bollards'
                    ? 'exibindo apenas países com bollard ou marco quilométrico característico (foto real).'
                    : category === 'poles'
                      ? 'exibindo apenas países com poste diagnóstico em foto real no Street View.'
                      : 'exibindo apenas países com Google Car marcante em foto real.'}
              </span>
              <button
                type="button"
                onClick={() => setShowAllInCurated((v) => !v)}
                className="font-mono text-[10px] font-bold uppercase px-2.5 py-1 bg-[#FAF7F0] border border-[#171513] text-[#171513] hover:bg-[#F4C430] transition cursor-pointer"
              >
                {showAllInCurated ? 'Mostrar só fotos reais' : `Ver todos (${COUNTRIES.length})`}
              </button>
            </div>
          )}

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
                          onClick={() => setSelectedCountryCode(country.code)}
                          className="flex items-center gap-2 text-left cursor-pointer"
                          title={`Ver tudo sobre ${country.name} aqui no Catálogo`}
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
                        <div className="flex flex-col items-end gap-1 shrink-0">
                          <span className="font-mono text-[11px] font-bold px-1.5 py-0.5 bg-[#EAE3D2] border border-[#171513]/30 text-[#171513]">
                            {country.domain}
                          </span>
                          {country.cameraGenerations && (
                            <div className="flex items-center gap-0.5">
                              {country.cameraGenerations.map((genId) => {
                                const g = CAMERA_GEN_BY_ID[genId];
                                return (
                                  <span
                                    key={genId}
                                    className={`font-mono text-[8px] font-bold uppercase px-1 py-0.2 border border-[#171513]/50 ${g.badgeBg}`}
                                  >
                                    {g.shortLabel}
                                  </span>
                                );
                              })}
                            </div>
                          )}
                        </div>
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
                        <h3 className="font-display text-sm font-bold text-[#171513]">
                          {clue.title}
                        </h3>
                        <p className="text-xs text-[#433E36] mt-1 leading-relaxed">
                          {clue.summary}
                        </p>
                      </div>
                    </div>

                    {/* Tags strip */}
                    <div className="px-4 py-2.5 bg-[#F3EFE6] border-t border-[#171513]/15 flex flex-wrap items-center justify-between gap-1.5">
                      <div className="flex flex-wrap gap-1.5">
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
                      <button
                        type="button"
                        onClick={() => setSelectedCountryCode(country.code)}
                        className="font-mono text-[10px] font-bold uppercase text-[#0B5D3B] hover:underline cursor-pointer"
                      >
                        Ver tudo →
                      </button>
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

const CatalogSpecCell: React.FC<{ label: string; value: string; mono?: boolean }> = ({
  label,
  value,
  mono,
}) => (
  <div className="p-3.5 bg-[#F3EFE6]">
    <div className="font-mono text-[10px] uppercase tracking-wider text-[#6E675B]">{label}</div>
    <div className={`text-sm font-bold text-[#171513] mt-0.5 truncate ${mono ? 'font-mono' : ''}`}>
      {value}
    </div>
  </div>
);
