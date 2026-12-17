import React, { useMemo, useState } from 'react';
import { ArrowUpRight, Leaf, Swords, Trees } from 'lucide-react';
import {
  BRAZIL_WORLD_MIRRORS,
  VEGETATION_DUELS,
  VEGETATION_GROUPS,
  VEGETATION_ITEMS,
  VegetationGroupId,
} from '../data/vegetation';
import { COUNTRIES_BY_CODE } from '../data/countries';
import { CountryCode } from '../types/geo';
import { CountryFlag } from './CountryFlag';
import { VisualClueSvg } from './VisualClueSvg';

type VegSectionMode = 'all' | 'duels' | 'species' | 'brazil';

interface VegetationViewProps {
  onOpenCountry: (code: CountryCode) => void;
  onOpenDuel: (duelId: string) => void;
  onOpenBrazilMap: () => void;
}

export const VegetationView: React.FC<VegetationViewProps> = ({
  onOpenCountry,
  onOpenDuel,
  onOpenBrazilMap,
}) => {
  const [sectionMode, setSectionMode] = useState<VegSectionMode>('all');
  const [activeVegDuelId, setActiveVegDuelId] = useState<string>('vduel-boreal-alpino');
  const [selectedGroup, setSelectedGroup] = useState<VegetationGroupId | 'ALL'>('ALL');

  const visibleVegDuels = useMemo(
    () =>
      activeVegDuelId === 'ALL'
        ? VEGETATION_DUELS
        : VEGETATION_DUELS.filter((d) => d.id === activeVegDuelId),
    [activeVegDuelId]
  );

  const visibleGroups = useMemo(
    () =>
      selectedGroup === 'ALL'
        ? VEGETATION_GROUPS
        : VEGETATION_GROUPS.filter((g) => g.id === selectedGroup),
    [selectedGroup]
  );

  return (
    <div className="space-y-8">
      {/* Top Section Filter Bar */}
      <div className="bg-[#FAF7F0] border-2 border-[#171513] p-4 sm:p-5 space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          <div>
            <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-[#0B5D3B] inline-flex items-center gap-1.5">
              <Trees className="w-3.5 h-3.5" />
              GUIA DE CAMPO NO-MOVE • PAISAGENS, FLORESTAS &amp; BIOMAS
            </span>
            <h2 className="font-display text-xl sm:text-2xl font-bold text-[#171513] mt-0.5">
              Duelos de Vegetação &amp; Comparativo de Espécies
            </h2>
          </div>

          <button
            onClick={onOpenBrazilMap}
            className="inline-flex items-center gap-1.5 px-3 py-2 bg-[#0B5D3B] text-white border-2 border-[#171513] font-mono text-xs font-bold uppercase hover:bg-[#171513] hover:text-[#F4C430] transition cursor-pointer shrink-0 self-start"
          >
            Biomas &amp; Solos no Mapa do Brasil
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0 sm:flex-wrap border-t border-[#171513]/15 pt-3">
          <button
            onClick={() => setSectionMode('all')}
            className={`px-3 py-1.5 border border-[#171513] font-mono text-xs font-bold uppercase whitespace-nowrap shrink-0 cursor-pointer transition ${
              sectionMode === 'all'
                ? 'bg-[#171513] text-[#F4C430]'
                : 'bg-[#F3EFE6] text-[#171513] hover:bg-[#EAE3D2]'
            }`}
          >
            Ver Tudo
          </button>
          <button
            onClick={() => setSectionMode('duels')}
            className={`px-3 py-1.5 border border-[#171513] font-mono text-xs font-bold uppercase whitespace-nowrap shrink-0 cursor-pointer transition ${
              sectionMode === 'duels'
                ? 'bg-[#171513] text-[#F4C430]'
                : 'bg-[#F3EFE6] text-[#171513] hover:bg-[#EAE3D2]'
            }`}
          >
            01 Duelos de Paisagem ({VEGETATION_DUELS.length})
          </button>
          <button
            onClick={() => setSectionMode('species')}
            className={`px-3 py-1.5 border border-[#171513] font-mono text-xs font-bold uppercase whitespace-nowrap shrink-0 cursor-pointer transition ${
              sectionMode === 'species'
                ? 'bg-[#171513] text-[#F4C430]'
                : 'bg-[#F3EFE6] text-[#171513] hover:bg-[#EAE3D2]'
            }`}
          >
            02 Espécies-Chave ({VEGETATION_ITEMS.length})
          </button>
          <button
            onClick={() => setSectionMode('brazil')}
            className={`px-3 py-1.5 border border-[#171513] font-mono text-xs font-bold uppercase whitespace-nowrap shrink-0 cursor-pointer transition ${
              sectionMode === 'brazil'
                ? 'bg-[#171513] text-[#F4C430]'
                : 'bg-[#F3EFE6] text-[#171513] hover:bg-[#EAE3D2]'
            }`}
          >
            03 Espelhos Brasil × Mundo ({BRAZIL_WORLD_MIRRORS.length})
          </button>
        </div>
      </div>

      {/* ==================== BLOCO 1: DUELOS DE VEGETAÇÃO & PAISAGEM ==================== */}
      {(sectionMode === 'all' || sectionMode === 'duels') && (
        <section className="space-y-5">
          {/* Selector of the 5 Landscape Duels */}
          <div className="bg-[#FAF7F0] border-2 border-[#171513] p-4 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#0B5D3B] inline-flex items-center gap-1.5">
                <Swords className="w-4 h-4" />
                SELECIONE O DUELO DE VEGETAÇÃO (CLIQUE NAS FOTOS PARA AMPLIAR):
              </span>
              <button
                onClick={() =>
                  setActiveVegDuelId((prev) =>
                    prev === 'ALL' ? VEGETATION_DUELS[0].id : 'ALL'
                  )
                }
                className={`px-2.5 py-1 border border-[#171513] font-mono text-[11px] font-bold uppercase cursor-pointer transition ${
                  activeVegDuelId === 'ALL'
                    ? 'bg-[#0B5D3B] text-white'
                    : 'bg-[#F3EFE6] text-[#171513] hover:bg-[#F4C430]'
                }`}
              >
                {activeVegDuelId === 'ALL' ? 'Mostrando Todos (5)' : 'Expandir Todos os 5'}
              </button>
            </div>

            {/* Mobile Select */}
            <div className="sm:hidden">
              <select
                value={activeVegDuelId}
                onChange={(e) => setActiveVegDuelId(e.target.value)}
                className="w-full px-3 py-2.5 bg-[#F3EFE6] border-2 border-[#171513] font-display text-sm font-bold text-[#171513] focus:outline-none"
              >
                {VEGETATION_DUELS.map((vd, idx) => (
                  <option key={vd.id} value={vd.id}>
                    0{idx + 1} — {vd.shortTitle}
                  </option>
                ))}
                <option value="ALL">Ver todos os 5 confrontos</option>
              </select>
            </div>

            {/* Desktop Duel Tabs */}
            <div className="hidden sm:flex flex-wrap gap-2">
              {VEGETATION_DUELS.map((vd, idx) => {
                const active = activeVegDuelId === vd.id;
                const leadFlags = vd.columns.map((c) => c.countries[0]);
                return (
                  <button
                    key={vd.id}
                    onClick={() => setActiveVegDuelId(vd.id)}
                    className={`flex items-center gap-2 px-3 py-2 border border-[#171513] text-xs font-mono font-bold uppercase transition-all cursor-pointer ${
                      active
                        ? 'bg-[#171513] text-[#FAF7F0] shadow-[2px_2px_0px_#0B5D3B]'
                        : 'bg-[#F3EFE6] text-[#171513] hover:bg-[#EAE3D2]'
                    }`}
                  >
                    <span className={active ? 'text-[#F4C430]' : 'text-[#6E675B]'}>
                      0{idx + 1}
                    </span>
                    <span className="flex items-center gap-1">
                      {leadFlags.map((code, i) => (
                        <CountryFlag
                          key={`${vd.id}-${code}-${i}`}
                          code={code}
                          name={COUNTRIES_BY_CODE[code]?.name}
                          size="xs"
                        />
                      ))}
                    </span>
                    <span>{vd.shortTitle}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Render Selected Vegetation Duel(s) */}
          {visibleVegDuels.map((vduel) => (
            <div key={vduel.id} className="space-y-4">
              {/* Duel Split Header */}
              <div className="bg-[#FAF7F0] border-2 border-[#171513] shadow-[5px_5px_0px_#171513]">
                <div className="grid grid-cols-1 lg:grid-cols-12">
                  <div className="lg:col-span-7 p-5 sm:p-6 border-b-2 lg:border-b-0 lg:border-r-2 border-[#171513] space-y-2">
                    <span className="font-mono text-[11px] font-bold uppercase tracking-widest text-[#0B5D3B]">
                      {vduel.badge} • CONFRONTO DE PAISAGEM
                    </span>
                    <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#171513] leading-tight">
                      {vduel.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#433E36] leading-relaxed">
                      <strong className="text-[#171513]">Por que enganam:</strong>{' '}
                      {vduel.whyConfusing}
                    </p>
                  </div>

                  <div className="lg:col-span-5 bg-[#F4C430] p-5 sm:p-6 flex flex-col justify-between gap-2">
                    <div className="flex items-center justify-between border-b border-[#171513]/30 pb-1.5">
                      <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#171513]">
                        LEITURA EM 5 SEGUNDOS
                      </span>
                      <span className="font-mono text-[10px] font-bold px-1.5 py-0.5 bg-[#171513] text-[#F4C430]">
                        NO-MOVE
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm font-medium text-[#171513] leading-relaxed">
                      {vduel.quickRule}
                    </p>
                  </div>
                </div>
              </div>

              {/* Side-by-Side Landscape Cards */}
              <div
                className={`grid grid-cols-1 md:grid-cols-2 ${
                  vduel.columns.length === 4 ? 'xl:grid-cols-4' : 'xl:grid-cols-3'
                } gap-4`}
              >
                {vduel.columns.map((col) => (
                  <article
                    key={col.id}
                    className="bg-[#FAF7F0] border-2 border-[#171513] flex flex-col justify-between hover:shadow-[4px_4px_0px_#171513] transition-all"
                  >
                    <div className="p-4 space-y-3.5">
                      {/* Header + Flags */}
                      <div className="space-y-1.5 pb-2.5 border-b border-[#171513]/15">
                        <div className="flex flex-wrap gap-1.5">
                          {col.countries.map((code) => {
                            const c = COUNTRIES_BY_CODE[code];
                            if (!c) return null;
                            return (
                              <button
                                key={code}
                                onClick={() => onOpenCountry(code)}
                                title={`Abrir guia de ${c.name}`}
                                className="inline-flex items-center gap-1 px-1.5 py-0.5 bg-[#F3EFE6] border border-[#171513]/40 hover:bg-[#F4C430] font-mono text-[10px] font-bold text-[#171513] cursor-pointer"
                              >
                                <CountryFlag code={code} name={c.name} size="xs" />
                                <span>{c.name}</span>
                              </button>
                            );
                          })}
                        </div>
                        <h4 className="font-display text-lg font-bold text-[#171513] leading-snug pt-0.5">
                          {col.regionTitle}
                        </h4>
                        <span className="font-mono text-[10px] uppercase text-[#6E675B] block">
                          {col.subtitle}
                        </span>
                      </div>

                      {/* Real Photo with Lightbox */}
                      <VisualClueSvg
                        svgId={col.svgId}
                        imageUrl={col.imageUrl}
                        imageCaption={col.imageCaption}
                        imageCredit={col.imageCredit}
                        alt={`${col.regionTitle} — ${vduel.shortTitle}`}
                        className="w-full h-40"
                      />

                      {/* 3 Reading Layers */}
                      <div className="space-y-2.5 text-xs">
                        <div className="bg-[#F3EFE6] border border-[#171513]/25 p-2.5 leading-relaxed">
                          <span className="font-mono text-[10px] font-bold uppercase text-[#0B5D3B] block mb-0.5">
                            1. COPA &amp; TRONCOS:
                          </span>
                          <span className="text-[#171513]">{col.canopyAndTrunks}</span>
                        </div>

                        <div className="bg-[#F3EFE6] border border-[#171513]/25 p-2.5 leading-relaxed">
                          <span className="font-mono text-[10px] font-bold uppercase text-[#1D4ED8] block mb-0.5">
                            2. CHÃO &amp; ACOSTAMENTO:
                          </span>
                          <span className="text-[#171513]">{col.groundAndRoadside}</span>
                        </div>

                        <div className="bg-[#F4C430]/30 border-l-3 border-[#171513] px-2.5 py-2 leading-relaxed">
                          <span className="font-mono text-[10px] font-bold uppercase text-[#171513] block mb-0.5">
                            3. CONFIRMAÇÃO NA PISTA:
                          </span>
                          <span className="text-[#171513] font-medium">{col.roadTiebreaker}</span>
                        </div>
                      </div>
                    </div>

                    {col.relatedDuelId && (
                      <div className="px-4 py-2.5 bg-[#EAE3D2] border-t border-[#171513]/20">
                        <button
                          onClick={() => onOpenDuel(col.relatedDuelId!)}
                          className="w-full py-1.5 px-2.5 bg-[#FAF7F0] border border-[#171513] hover:bg-[#171513] hover:text-[#F4C430] font-mono text-[11px] font-bold uppercase flex items-center justify-between gap-2 transition cursor-pointer"
                        >
                          <span className="truncate">
                            {col.relatedDuelLabel || 'Abrir Duelo Completo'}
                          </span>
                          <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
                        </button>
                      </div>
                    )}
                  </article>
                ))}
              </div>
            </div>
          ))}
        </section>
      )}

      {/* ==================== BLOCO 2: COMPARATIVO POR ESPÉCIES ==================== */}
      {(sectionMode === 'all' || sectionMode === 'species') && (
        <section className="space-y-6 pt-2">
          <div className="border-b-2 border-[#171513] pb-3 flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div>
              <span className="font-mono text-[11px] font-bold uppercase tracking-widest text-[#0B5D3B]">
                ATLAS DE ESPÉCIES DIAGNÓSTICAS
              </span>
              <h3 className="font-display text-2xl font-bold text-[#171513]">
                16 Árvores &amp; Formações que Entregam a Região
              </h3>
            </div>

            <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0 sm:flex-wrap">
              <button
                onClick={() => setSelectedGroup('ALL')}
                className={`px-2.5 py-1 border border-[#171513] font-mono text-[11px] font-bold uppercase whitespace-nowrap shrink-0 cursor-pointer transition ${
                  selectedGroup === 'ALL'
                    ? 'bg-[#171513] text-[#F4C430]'
                    : 'bg-[#F3EFE6] text-[#171513] hover:bg-[#EAE3D2]'
                }`}
              >
                Todas ({VEGETATION_ITEMS.length})
              </button>
              {VEGETATION_GROUPS.map((grp) => (
                <button
                  key={grp.id}
                  onClick={() => setSelectedGroup(grp.id)}
                  className={`px-2.5 py-1 border border-[#171513] font-mono text-[11px] font-bold uppercase whitespace-nowrap shrink-0 cursor-pointer transition ${
                    selectedGroup === grp.id
                      ? 'bg-[#171513] text-[#F4C430]'
                      : 'bg-[#F3EFE6] text-[#171513] hover:bg-[#EAE3D2]'
                  }`}
                >
                  {grp.label}
                </button>
              ))}
            </div>
          </div>

          {visibleGroups.map((group) => {
            const items = VEGETATION_ITEMS.filter((item) => item.group === group.id);
            return (
              <div key={group.id} className="space-y-4">
                <div className="bg-[#FAF7F0] border-2 border-[#171513] p-4 sm:p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                  <div className="space-y-1 max-w-2xl">
                    <div className="font-mono text-[10px] font-bold uppercase tracking-widest text-[#0B5D3B] inline-flex items-center gap-1.5">
                      <Leaf className="w-3.5 h-3.5" />
                      GRUPO BOTÂNICO
                    </div>
                    <h4 className="font-display text-xl font-bold text-[#171513]">
                      {group.title}
                    </h4>
                    <p className="text-xs sm:text-sm text-[#433E36] leading-relaxed">
                      {group.description}
                    </p>
                  </div>

                  <div className="lg:max-w-md bg-[#F4C430] border-2 border-[#171513] p-3.5">
                    <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#171513] block mb-1">
                      DESEMPATE VISUAL RÁPIDO
                    </span>
                    <p className="text-xs font-medium text-[#171513] leading-snug">
                      {group.tiebreakerTip}
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
                  {items.map((item) => (
                    <article
                      key={item.id}
                      className="bg-[#FAF7F0] border-2 border-[#171513] flex flex-col justify-between hover:shadow-[4px_4px_0px_#171513] transition-all"
                    >
                      <div className="p-4 space-y-3">
                        <div>
                          <h5 className="font-display text-base font-bold text-[#171513] leading-snug">
                            {item.name}
                          </h5>
                          <span className="font-mono text-[10px] text-[#6E675B] block mt-0.5">
                            {item.scientificOrType}
                          </span>
                        </div>

                        <VisualClueSvg
                          svgId={item.svgId}
                          imageUrl={item.imageUrl}
                          imageCaption={item.imageCaption}
                          imageCredit={item.imageCredit}
                          alt={item.name}
                          className="w-full h-32"
                        />

                        <p className="text-xs text-[#2E2A25] leading-relaxed">
                          {item.silhouetteCue}
                        </p>

                        <div className="bg-[#F3EFE6] border border-[#171513]/25 p-2.5 text-[11px] leading-snug">
                          <span className="font-mono font-bold uppercase text-[#0B5D3B] block mb-0.5">
                            NO BRASIL:
                          </span>
                          <span className="text-[#171513]">{item.brazilRegions}</span>
                        </div>

                        <div className="bg-[#F4C430]/25 border-l-3 border-[#171513] px-2.5 py-2 text-[11px] text-[#2E2A25] leading-snug">
                          <strong className="font-mono uppercase text-[10px] text-[#171513] block">
                            Cuidado:
                          </strong>
                          {item.lookalikeWarning}
                        </div>
                      </div>

                      <div className="px-4 py-2.5 bg-[#EAE3D2] border-t border-[#171513]/20">
                        <span className="font-mono text-[9px] font-bold uppercase text-[#6E675B] block mb-1.5">
                          ONDE APARECE (CLIQUE NO PAÍS):
                        </span>
                        <div className="flex flex-wrap gap-1.5">
                          {item.countries.map((code) => {
                            const country = COUNTRIES_BY_CODE[code];
                            if (!country) return null;
                            return (
                              <button
                                key={code}
                                onClick={() => onOpenCountry(code)}
                                title={`Abrir guia de ${country.name}`}
                                className="inline-flex items-center gap-1 px-1.5 py-0.5 bg-[#FAF7F0] border border-[#171513]/40 hover:bg-[#F4C430] hover:border-[#171513] text-[10px] font-mono font-bold text-[#171513] cursor-pointer transition"
                              >
                                <CountryFlag code={code} name={country.name} size="xs" />
                                <span>{code}</span>
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            );
          })}
        </section>
      )}

      {/* ==================== BLOCO 3: BRAZIL vs WORLD MIRRORS ==================== */}
      {(sectionMode === 'all' || sectionMode === 'brazil') && (
        <section className="bg-[#FAF7F0] border-2 border-[#171513] shadow-[5px_5px_0px_#171513]">
          <div className="p-4 sm:p-5 bg-[#171513] text-[#FAF7F0] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-[#F4C430]">
                ESPELHOS CLÁSSICOS
              </span>
              <h3 className="font-display text-xl font-bold mt-0.5">
                Biomas do Brasil × Países Parecidos no Mundo
              </h3>
            </div>
            <span className="font-mono text-[11px] text-[#C9C1B2]">
              EVITE CHUTAR BRASIL NO EXTERIOR (E VICE-VERSA)
            </span>
          </div>

          <div className="divide-y-2 divide-[#171513]/20">
            {BRAZIL_WORLD_MIRRORS.map((mirror) => (
              <div
                key={mirror.id}
                className="p-4 sm:p-5 grid grid-cols-1 lg:grid-cols-12 gap-4 items-start"
              >
                <div className="lg:col-span-4 space-y-1.5">
                  <div className="font-display text-base font-bold text-[#171513]">
                    {mirror.brazilBioma} <span className="text-[#0B5D3B]">×</span>{' '}
                    {mirror.worldMatch}
                  </div>
                  <div className="font-mono text-[11px] text-[#6E675B]">
                    Brasil: {mirror.brazilStates}
                  </div>
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {mirror.worldCodes.map((code) => {
                      const c = COUNTRIES_BY_CODE[code];
                      if (!c) return null;
                      return (
                        <button
                          key={code}
                          onClick={() => onOpenCountry(code)}
                          className="inline-flex items-center gap-1 px-2 py-0.5 bg-[#F3EFE6] border border-[#171513]/40 hover:bg-[#F4C430] font-mono text-[10px] font-bold cursor-pointer"
                        >
                          <CountryFlag code={code} name={c.name} size="xs" />
                          <span>{c.name}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="lg:col-span-8 bg-[#F3EFE6] border-l-4 border-[#0B5D3B] p-3 text-xs sm:text-sm text-[#2E2A25] leading-relaxed">
                  {mirror.howToSeparate}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
};
