import React, { useMemo, useState } from 'react';
import { ArrowUpRight, Leaf, Trees } from 'lucide-react';
import {
  BRAZIL_WORLD_MIRRORS,
  VEGETATION_GROUPS,
  VEGETATION_ITEMS,
  VegetationGroupId,
} from '../data/vegetation';
import { COUNTRIES_BY_CODE } from '../data/countries';
import { CountryCode } from '../types/geo';
import { CountryFlag } from './CountryFlag';
import { VisualClueSvg } from './VisualClueSvg';

interface VegetationViewProps {
  onOpenCountry: (code: CountryCode) => void;
  onOpenBrazilMap: () => void;
}

export const VegetationView: React.FC<VegetationViewProps> = ({
  onOpenCountry,
  onOpenBrazilMap,
}) => {
  const [selectedGroup, setSelectedGroup] = useState<VegetationGroupId | 'ALL'>('ALL');

  const visibleGroups = useMemo(
    () =>
      selectedGroup === 'ALL'
        ? VEGETATION_GROUPS
        : VEGETATION_GROUPS.filter((g) => g.id === selectedGroup),
    [selectedGroup]
  );

  return (
    <div className="space-y-8">
      {/* Intro + Group Switcher */}
      <div className="bg-[#FAF7F0] border-2 border-[#171513] p-4 sm:p-5 space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          <div>
            <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-[#0B5D3B] inline-flex items-center gap-1.5">
              <Trees className="w-3.5 h-3.5" />
              COMPARATIVO BOTÂNICO • MUNDO &amp; BRASIL
            </span>
            <h2 className="font-display text-xl sm:text-2xl font-bold text-[#171513] mt-0.5">
              Como diferenciar paisagens e árvores parecidas em segundos
            </h2>
          </div>

          <button
            onClick={onOpenBrazilMap}
            className="inline-flex items-center gap-1.5 px-3 py-2 bg-[#0B5D3B] text-white border-2 border-[#171513] font-mono text-xs font-bold uppercase hover:bg-[#171513] hover:text-[#F4C430] transition cursor-pointer shrink-0 self-start"
          >
            Ver Biomas &amp; Solos no Mapa do Brasil
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0 sm:flex-wrap">
          <button
            onClick={() => setSelectedGroup('ALL')}
            className={`px-3 py-1.5 border border-[#171513] font-mono text-xs font-bold uppercase whitespace-nowrap shrink-0 cursor-pointer transition ${
              selectedGroup === 'ALL'
                ? 'bg-[#171513] text-[#F4C430]'
                : 'bg-[#F3EFE6] text-[#171513] hover:bg-[#EAE3D2]'
            }`}
          >
            Todos ({VEGETATION_ITEMS.length})
          </button>
          {VEGETATION_GROUPS.map((grp) => (
            <button
              key={grp.id}
              onClick={() => setSelectedGroup(grp.id)}
              className={`px-3 py-1.5 border border-[#171513] font-mono text-xs font-bold uppercase whitespace-nowrap shrink-0 cursor-pointer transition ${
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

      {/* Comparative Groups */}
      {visibleGroups.map((group) => {
        const items = VEGETATION_ITEMS.filter((item) => item.group === group.id);
        return (
          <section key={group.id} className="space-y-4">
            <div className="bg-[#FAF7F0] border-2 border-[#171513] p-4 sm:p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div className="space-y-1 max-w-2xl">
                <div className="font-mono text-[10px] font-bold uppercase tracking-widest text-[#0B5D3B] inline-flex items-center gap-1.5">
                  <Leaf className="w-3.5 h-3.5" />
                  GRUPO COMPARATIVO
                </div>
                <h3 className="font-display text-xl sm:text-2xl font-bold text-[#171513]">
                  {group.title}
                </h3>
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
                      <h4 className="font-display text-base font-bold text-[#171513] leading-snug">
                        {item.name}
                      </h4>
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

                    <p className="text-xs text-[#2E2A25] leading-relaxed">{item.silhouetteCue}</p>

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

                  {/* Clickable Country Flags */}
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
          </section>
        );
      })}

      {/* ==================== BRAZIL vs WORLD MIRRORS ==================== */}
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
                  {mirror.brazilBioma}{' '}
                  <span className="text-[#0B5D3B]">×</span> {mirror.worldMatch}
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
    </div>
  );
};
