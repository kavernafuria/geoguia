import React, { useMemo, useState } from 'react';
import { ArrowLeft, ArrowUpRight, Search } from 'lucide-react';
import { CAMERA_GEN_BY_ID } from '../data/cameraGenerations';
import { COUNTRIES, COUNTRIES_BY_CODE } from '../data/countries';
import { DUELS } from '../data/duels';
import { CameraGenerationId, CLUE_CATEGORIES, CountryCode } from '../types/geo';
import { VisualClueSvg } from './VisualClueSvg';
import { CountryFlag } from './CountryFlag';
import { normalizeText } from '../utils/text';

interface CountriesViewProps {
  selectedCountryCode: CountryCode | null;
  onSelectCountry: (code: CountryCode | null) => void;
  onOpenDuel: (duelId: string) => void;
  onOpenGenerationMap?: (gen: CameraGenerationId) => void;
}

export const CountriesView: React.FC<CountriesViewProps> = ({
  selectedCountryCode,
  onSelectCountry,
  onOpenDuel,
  onOpenGenerationMap,
}) => {
  const [search, setSearch] = useState('');
  const [continent, setContinent] = useState('Todos');

  const filteredCountries = useMemo(() => {
    const q = normalizeText(search.trim());
    return [...COUNTRIES]
      .sort((a, b) => a.name.localeCompare(b.name, 'pt-BR'))
      .filter((c) => {
        if (continent !== 'Todos' && c.continent !== continent) return false;
        if (!q) return true;
        return (
          normalizeText(c.name).includes(q) ||
          normalizeText(c.englishName).includes(q) ||
          c.domain.toLowerCase().includes(q) ||
          normalizeText(c.goldenTip).includes(q) ||
          c.streetWords.some((w) => normalizeText(w).includes(q))
        );
      });
  }, [search, continent]);

  // ==================== COUNTRY DETAIL DOSSIER ====================
  if (selectedCountryCode) {
    const country = COUNTRIES_BY_CODE[selectedCountryCode];
    const relatedDuels = DUELS.filter((d) => d.countries.includes(country.code));

    return (
      <div className="space-y-8">
        {/* Top Actions */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            onClick={() => onSelectCountry(null)}
            className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase px-3 py-2 bg-[#FAF7F0] border border-[#171513] hover:bg-[#EAE3D2] transition cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Índice de Países
          </button>

          <div className="flex flex-wrap items-center gap-2">
            {relatedDuels.map((d) => (
              <button
                key={d.id}
                onClick={() => onOpenDuel(d.id)}
                className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase px-3 py-2 bg-[#0B5D3B] text-white border-2 border-[#171513] shadow-[3px_3px_0px_#171513] hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-none transition-all cursor-pointer"
              >
                Duelo: {d.countries.join(' × ')}
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            ))}
          </div>
        </div>

        {/* Country Passport Header */}
        <section className="bg-[#FAF7F0] border-2 border-[#171513] shadow-[5px_5px_0px_#171513]">
          <div className="p-6 md:p-7 border-b-2 border-[#171513] flex flex-col lg:flex-row lg:items-center justify-between gap-5">
            <div className="flex items-center gap-4">
              <CountryFlag code={country.code} name={country.name} size="lg" className="shadow-[2px_2px_0px_#171513]" />
              <div>
                <div className="flex items-center gap-2.5">
                  <h1 className="font-display text-3xl md:text-4xl font-bold text-[#171513] tracking-tight">
                    {country.name}
                  </h1>
                  <span className="font-mono text-xs font-bold px-2 py-0.5 bg-[#171513] text-[#FAF7F0]">
                    {country.code}
                  </span>
                </div>
                <p className="font-mono text-xs uppercase tracking-wider text-[#6E675B] mt-1">
                  {country.continent} • Hemisfério {country.hemisphere} (Sol ao{' '}
                  {country.hemisphere === 'Sul' ? 'Norte' : 'Sul'})
                </p>
              </div>
            </div>

            {/* Golden Tip Warning Plaque */}
            <div className="lg:max-w-lg bg-[#F4C430] border-2 border-[#171513] p-4">
              <span className="font-mono text-[10px] font-bold uppercase tracking-widest block mb-1 text-[#171513]">
                PISTA DE OURO
              </span>
              <p className="text-sm font-medium text-[#171513] leading-snug">
                {country.goldenTip}
              </p>
            </div>
          </div>

          {/* GeoTips Technical Spec Strip */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-[1px] bg-[#171513]/20 border-t border-[#171513]/20">
            <SpecCell label="Mão de Direção" value={country.drivingSide} />
            <SpecCell label="Domínio" value={country.domain} mono />
            <SpecCell label="Código DDI" value={country.phoneCode} mono />
            <SpecCell label="Velocidade" value={country.speedUnit} mono />
            <SpecCell label="Moeda" value={country.currency} />
            <SpecCell label="Idiomas" value={country.languages.slice(0, 2).join(', ')} />
          </div>

          {/* Street terms, characters & camera generations */}
          <div className="px-6 py-3.5 border-t border-[#171513]/20 flex flex-wrap items-center gap-x-6 gap-y-2.5 text-xs bg-[#FAF7F0]">
            {country.cameraGenerations && country.cameraGenerations.length > 0 && (
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="font-mono font-bold uppercase text-[#6E675B]">
                  Gerações de Câmera:
                </span>
                {country.cameraGenerations.map((genId) => {
                  const g = CAMERA_GEN_BY_ID[genId];
                  return (
                    <button
                      key={genId}
                      type="button"
                      onClick={() => onOpenGenerationMap?.(genId)}
                      title={`Ver todos os países com ${g.shortLabel} no Mapa-Múndi`}
                      className={`font-mono text-[11px] font-bold uppercase px-2 py-0.5 border border-[#171513] cursor-pointer hover:opacity-85 transition ${g.badgeBg}`}
                    >
                      {g.shortLabel}
                    </button>
                  );
                })}
              </div>
            )}

            <div className="flex flex-wrap items-center gap-1.5">
              <span className="font-mono font-bold uppercase text-[#6E675B]">Palavras de rua:</span>
              {country.streetWords.map((w) => (
                <span
                  key={w}
                  className="font-mono px-2 py-0.5 bg-[#EAE3D2] border border-[#171513]/30 text-[#171513]"
                >
                  {w}
                </span>
              ))}
            </div>

            {country.uniqueChars && country.uniqueChars.length > 0 && (
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="font-mono font-bold uppercase text-[#6E675B]">Letras-chave:</span>
                {country.uniqueChars.map((ch) => (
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

        {/* Visual Plates for this Country */}
        <section className="space-y-4">
          <div className="border-b-2 border-[#171513] pb-2 flex items-baseline justify-between">
            <h2 className="font-display text-xl font-bold text-[#171513]">
              Pranchas Visuais — {country.name}
            </h2>
            <span className="font-mono text-xs text-[#6E675B]">06 CATEGORIAS</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {CLUE_CATEGORIES.map((cat) => {
              const clue = country.clues[cat.id];
              return (
                <div
                  key={cat.id}
                  className="bg-[#FAF7F0] border-2 border-[#171513] p-4 space-y-3"
                >
                  <div className="font-mono text-[10px] font-bold uppercase tracking-widest text-[#0B5D3B]">
                    {cat.label}
                  </div>
                  <VisualClueSvg
                    svgId={clue.svgId}
                    imageUrl={clue.imageUrl}
                    imageCaption={clue.imageCaption}
                    imageCredit={clue.imageCredit}
                    alt={`${cat.label} — ${country.name}`}
                    className="w-full h-28"
                  />
                  <div>
                    <h3 className="font-display text-sm font-bold text-[#171513]">{clue.title}</h3>
                    <p className="text-xs text-[#433E36] mt-1 leading-relaxed">{clue.summary}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Plonk It style Meta & Region Guessing */}
        <section className="space-y-4">
          <div className="border-b-2 border-[#171513] pb-2 flex items-baseline justify-between">
            <h2 className="font-display text-xl font-bold text-[#171513]">
              Notas de Campo &amp; Region Guessing
            </h2>
            <span className="font-mono text-xs text-[#6E675B]">ESTRATÉGIA</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {country.metaPoints.map((pt, idx) => (
              <div
                key={idx}
                className="bg-[#FAF7F0] border-2 border-[#171513] p-5 space-y-2"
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
    );
  }

  // ==================== COUNTRY DIRECTORY ====================
  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-2 border-b-2 border-[#171513] pb-4">
        <div>
          <span className="font-mono text-[11px] font-bold uppercase tracking-widest text-[#0B5D3B]">
            ÍNDICE ALFABÉTICO &amp; GEOGRÁFICO
          </span>
          <h1 className="font-display text-3xl font-bold text-[#171513] tracking-tight">
            Guias por País
          </h1>
        </div>
        <span className="font-mono text-xs text-[#6E675B]">
          {filteredCountries.length} DE {COUNTRIES.length} PAÍSES CATALOGADOS
        </span>
      </div>

      {/* Filter Bar */}
      <div className="bg-[#FAF7F0] border-2 border-[#171513] p-3.5 flex flex-col lg:flex-row gap-3 lg:items-center justify-between">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-[#6E675B] absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Buscar país, domínio (.za, .pl), palavra de rua (Straat, Tie)..."
            className="w-full pl-9 pr-3 py-2 bg-[#F3EFE6] border border-[#171513]/40 text-sm text-[#171513] placeholder:text-[#787166] focus:outline-none focus:border-[#171513]"
          />
        </div>

        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0 sm:flex-wrap">
          {['Todos', 'Europa', 'Ásia', 'América do Sul', 'América do Norte', 'Oceania', 'África'].map(
            (cont) => (
              <button
                key={cont}
                onClick={() => setContinent(cont)}
                className={`px-3 py-1.5 border border-[#171513] font-mono text-xs font-semibold uppercase whitespace-nowrap shrink-0 transition cursor-pointer ${
                  continent === cont
                    ? 'bg-[#171513] text-[#FAF7F0]'
                    : 'bg-[#F3EFE6] text-[#171513] hover:bg-[#EAE3D2]'
                }`}
              >
                {cont}
              </button>
            )
          )}
        </div>
      </div>

      {/* Directory Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {filteredCountries.map((country) => (
          <button
            key={country.code}
            onClick={() => onSelectCountry(country.code)}
            className="text-left group bg-[#FAF7F0] border-2 border-[#171513] hover:shadow-[4px_4px_0px_#171513] transition-all flex flex-col justify-between cursor-pointer"
          >
            <div className="p-5 space-y-3">
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-3">
                  <CountryFlag code={country.code} name={country.name} size="md" />
                  <div>
                    <h3 className="font-display text-lg font-bold text-[#171513] group-hover:text-[#0B5D3B] leading-tight">
                      {country.name}
                    </h3>
                    <p className="font-mono text-[10px] uppercase text-[#6E675B]">
                      {country.continent}
                    </p>
                  </div>
                </div>
                <span className="font-mono text-xs font-bold px-2 py-0.5 bg-[#0B5D3B] text-white">
                  {country.domain}
                </span>
              </div>

              <p className="text-xs text-[#433E36] leading-relaxed line-clamp-3">
                {country.goldenTip}
              </p>

              {country.cameraGenerations && country.cameraGenerations.length > 0 && (
                <div className="flex flex-wrap items-center gap-1 pt-0.5">
                  {country.cameraGenerations.map((genId) => {
                    const g = CAMERA_GEN_BY_ID[genId];
                    return (
                      <span
                        key={genId}
                        className={`font-mono text-[9px] font-bold uppercase px-1.5 py-0.5 border border-[#171513]/60 ${g.badgeBg}`}
                      >
                        {g.shortLabel}
                      </span>
                    );
                  })}
                </div>
              )}
            </div>

            <div className="px-5 py-2.5 bg-[#F3EFE6] border-t border-[#171513]/20 flex items-center justify-between font-mono text-[11px] text-[#5D574C]">
              <span>
                Mão {country.drivingSide} • {country.phoneCode} • {country.speedUnit}
              </span>
              <ArrowUpRight className="w-3.5 h-3.5 text-[#171513] opacity-50 group-hover:opacity-100" />
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};

const SpecCell: React.FC<{ label: string; value: string; mono?: boolean }> = ({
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
