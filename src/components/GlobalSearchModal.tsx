import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Search, X } from 'lucide-react';
import { COUNTRIES } from '../data/countries';
import { DUELS } from '../data/duels';
import { BRAZIL_STATES } from '../data/brazilStates';
import { BRAZIL_DDDS } from '../data/brazilDdds';
import { DIAGNOSTIC_CHARS } from '../data/scripts';
import { VEGETATION_DUELS, VEGETATION_ITEMS } from '../data/vegetation';
import { CLUE_CATEGORIES, ClueCategory, CountryCode } from '../types/geo';
import { CountryFlag } from './CountryFlag';
import { normalizeText } from '../utils/text';

interface GlobalSearchModalProps {
  open: boolean;
  onClose: () => void;
  onSelectCountry: (code: CountryCode) => void;
  onSelectDuel: (duelId: string) => void;
  onSelectCategory: (cat: ClueCategory) => void;
  onSelectVegetation: () => void;
  onSelectBrazilState: (ufId: string, dddCode?: string) => void;
  onSelectScriptChar: (charId: string) => void;
}

type SearchResult =
  | { kind: 'duel'; id: string; title: string; subtitle: string }
  | { kind: 'country'; code: CountryCode; flag: string; title: string; subtitle: string }
  | {
      kind: 'clue';
      code: CountryCode;
      flag: string;
      category: ClueCategory;
      title: string;
      subtitle: string;
    }
  | { kind: 'vegetation'; title: string; subtitle: string }
  | { kind: 'brazil'; ufId: string; dddCode?: string; title: string; subtitle: string }
  | { kind: 'char'; charId: string; char: string; title: string; subtitle: string };

export const GlobalSearchModal: React.FC<GlobalSearchModalProps> = ({
  open,
  onClose,
  onSelectCountry,
  onSelectDuel,
  onSelectCategory,
  onSelectVegetation,
  onSelectBrazilState,
  onSelectScriptChar,
}) => {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) {
      setQuery('');
      setActiveIndex(0);
      setTimeout(() => inputRef.current?.focus(), 30);
    }
  }, [open]);

  const results = useMemo<SearchResult[]>(() => {
    const q = normalizeText(query.trim());
    const list: SearchResult[] = [];

    if (!q) {
      DUELS.slice(0, 3).forEach((d) =>
        list.push({ kind: 'duel', id: d.id, title: d.title, subtitle: d.subtitle })
      );
      COUNTRIES.slice(0, 4).forEach((c) =>
        list.push({
          kind: 'country',
          code: c.code,
          flag: c.flag,
          title: c.name,
          subtitle: `${c.domain} • ${c.goldenTip.slice(0, 75)}...`,
        })
      );
      return list;
    }

    // 1. Duels
    DUELS.forEach((d) => {
      if (
        normalizeText(d.title).includes(q) ||
        normalizeText(d.subtitle).includes(q) ||
        normalizeText(d.quickRule).includes(q)
      ) {
        list.push({ kind: 'duel', id: d.id, title: d.title, subtitle: d.subtitle });
      }
    });

    // 2. Brazil Specific DDDs (67 official codes + sub-regions + cities) & UFs
    const digitsOnly = q.replace(/\D/g, '');
    const matchedDddUfs = new Set<string>();
    BRAZIL_DDDS.forEach((d) => {
      const exactDdd = digitsOnly.length === 2 && d.code === digitsOnly;
      const prefixDdd =
        q.includes('ddd') && digitsOnly.length >= 1 && d.code.startsWith(digitsOnly);
      const cityOrAreaHit =
        q.length >= 3 &&
        (normalizeText(d.cities).includes(q) || normalizeText(d.area).includes(q));
      if (exactDdd || prefixDdd || cityOrAreaHit) {
        matchedDddUfs.add(d.ufId);
        list.push({
          kind: 'brazil',
          ufId: d.ufId,
          dddCode: d.code,
          title: `DDD (${d.code}) — ${d.stateName} (${d.uf}): ${d.area}`,
          subtitle: `Polos: ${d.cities}`,
        });
      }
    });

    BRAZIL_STATES.forEach((st) => {
      if (matchedDddUfs.has(st.id)) return;
      const textHit = normalizeText(st.name).includes(q) || st.uf.toLowerCase() === q;
      if (textHit) {
        list.push({
          kind: 'brazil',
          ufId: st.id,
          title: `${st.name} (${st.uf}) — DDD ${st.ddds.join(', ')}`,
          subtitle: `${st.biome} • ${st.tips[0]}`,
        });
      }
    });

    // 3. Diagnostic characters
    DIAGNOSTIC_CHARS.forEach((ch) => {
      if (
        normalizeText(ch.char).includes(q) ||
        normalizeText(ch.note).includes(q) ||
        normalizeText(ch.group).includes(q)
      ) {
        list.push({
          kind: 'char',
          charId: ch.id,
          char: ch.char,
          title: `Letra "${ch.char}" (${ch.group})`,
          subtitle: `${ch.countries.join(', ')} — ${ch.note}`,
        });
      }
    });

    // 3.5 Vegetation Duels & Biomes
    VEGETATION_DUELS.forEach((vd) => {
      if (
        normalizeText(vd.title).includes(q) ||
        normalizeText(vd.quickRule).includes(q) ||
        vd.columns.some(
          (col) =>
            normalizeText(col.regionTitle).includes(q) ||
            normalizeText(col.canopyAndTrunks).includes(q) ||
            normalizeText(col.groundAndRoadside).includes(q)
        )
      ) {
        list.push({
          kind: 'vegetation',
          title: `Duelo de Vegetação: ${vd.title}`,
          subtitle: vd.quickRule,
        });
      }
    });

    VEGETATION_ITEMS.forEach((veg) => {
      if (
        normalizeText(veg.name).includes(q) ||
        normalizeText(veg.silhouetteCue).includes(q) ||
        normalizeText(veg.brazilRegions).includes(q) ||
        normalizeText(veg.lookalikeWarning).includes(q)
      ) {
        list.push({
          kind: 'vegetation',
          title: `Vegetação: ${veg.name}`,
          subtitle: `${veg.brazilRegions} • ${veg.silhouetteCue}`,
        });
      }
    });

    // 4. Countries & visual clues
    COUNTRIES.forEach((c) => {
      const countryMatch =
        normalizeText(c.name).includes(q) ||
        normalizeText(c.englishName).includes(q) ||
        c.domain.toLowerCase().includes(q) ||
        c.phoneCode.includes(q) ||
        c.streetWords.some((w) => normalizeText(w).includes(q)) ||
        c.uniqueChars?.some((ch) => normalizeText(ch).includes(q)) ||
        normalizeText(c.goldenTip).includes(q);

      if (countryMatch) {
        list.push({
          kind: 'country',
          code: c.code,
          flag: c.flag,
          title: c.name,
          subtitle: `${c.domain} • ${c.goldenTip.slice(0, 80)}`,
        });
      }

      CLUE_CATEGORIES.forEach((cat) => {
        const clue = c.clues[cat.id];
        if (
          normalizeText(clue.title).includes(q) ||
          normalizeText(clue.summary).includes(q) ||
          clue.tags.some((t) => normalizeText(t).includes(q))
        ) {
          list.push({
            kind: 'clue',
            code: c.code,
            flag: c.flag,
            category: cat.id,
            title: `${c.name} — ${clue.title}`,
            subtitle: `${cat.label}: ${clue.summary}`,
          });
        }
      });
    });

    return list.slice(0, 16);
  }, [query]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  const handleSelectItem = (item: SearchResult) => {
    if (item.kind === 'duel') onSelectDuel(item.id);
    else if (item.kind === 'brazil') onSelectBrazilState(item.ufId, item.dddCode);
    else if (item.kind === 'char') onSelectScriptChar(item.charId);
    else if (item.kind === 'vegetation') onSelectVegetation();
    else onSelectCountry(item.code);
    onClose();
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (!open) return;
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActiveIndex((prev) => (results.length > 0 ? (prev + 1) % results.length : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActiveIndex((prev) =>
          results.length > 0 ? (prev - 1 + results.length) % results.length : 0
        );
      } else if (e.key === 'Enter' && results[activeIndex]) {
        e.preventDefault();
        handleSelectItem(results[activeIndex]);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose, results, activeIndex]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-[#171513]/70 backdrop-blur-[2px] flex items-start justify-center p-3 sm:p-4 pt-3 sm:pt-[10vh]"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl bg-[#FAF7F0] border-2 border-[#171513] shadow-[8px_8px_0px_#171513] overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 px-4 py-3.5 border-b-2 border-[#171513] bg-[#F3EFE6]">
          <Search className="w-4 h-4 text-[#0B5D3B] shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Busque país, DDD (85, 47), letra (ø, ї, ł) ou pista (linha amarela, bollard)..."
            className="w-full bg-transparent text-[#171513] placeholder:text-[#787166] text-sm font-medium focus:outline-none"
          />
          <button
            onClick={onClose}
            className="p-1 border border-[#171513]/30 hover:bg-[#171513] hover:text-white transition cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="max-h-[55vh] sm:max-h-[60vh] overflow-y-auto divide-y divide-[#171513]/15">
          {results.length === 0 ? (
            <div className="p-8 text-center font-mono text-xs text-[#6E675B]">
              NENHUM RESULTADO PARA &ldquo;{query.toUpperCase()}&rdquo;
            </div>
          ) : (
            results.map((item, idx) => {
              const isSelected = idx === activeIndex;
              return (
                <button
                  key={idx}
                  onMouseEnter={() => setActiveIndex(idx)}
                  onClick={() => handleSelectItem(item)}
                  className={`w-full text-left px-4 py-3 transition flex items-center justify-between gap-3 cursor-pointer ${
                    isSelected ? 'bg-[#F4C430]/45' : 'hover:bg-[#F4C430]/25'
                  }`}
                >
                  <div className="min-w-0 flex-1">
                    <div className="font-display text-sm font-bold text-[#171513] truncate flex items-center gap-2">
                      {'code' in item && <CountryFlag code={item.code} size="xs" />}
                      {item.kind === 'brazil' && <CountryFlag code="BR" size="xs" />}
                      {item.kind === 'char' && (
                        <span className="font-mono text-xs px-1.5 py-0.5 bg-[#171513] text-[#F4C430]">
                          {item.char}
                        </span>
                      )}
                      <span className="truncate">{item.title}</span>
                    </div>
                    <div className="text-xs text-[#5D574C] truncate mt-0.5">{item.subtitle}</div>
                  </div>
                  <span
                    className={`font-mono text-[10px] font-bold uppercase px-2 py-0.5 border border-[#171513] shrink-0 ${
                      item.kind === 'duel'
                        ? 'bg-[#F4C430] text-[#171513]'
                        : item.kind === 'country'
                          ? 'bg-[#0B5D3B] text-white'
                          : item.kind === 'brazil'
                            ? 'bg-[#1D4ED8] text-white'
                            : item.kind === 'vegetation'
                              ? 'bg-[#15803D] text-white'
                              : item.kind === 'char'
                                ? 'bg-[#171513] text-[#FAF7F0]'
                                : 'bg-[#EAE3D2] text-[#171513]'
                    }`}
                  >
                    {item.kind === 'duel'
                      ? 'Duelo'
                      : item.kind === 'country'
                        ? 'País'
                        : item.kind === 'brazil'
                          ? 'Brasil / DDD'
                          : item.kind === 'vegetation'
                            ? 'Vegetação'
                            : item.kind === 'char'
                              ? 'Letra'
                              : 'Pista'}
                  </span>
                </button>
              );
            })
          )}
        </div>

        <div className="px-4 py-2.5 bg-[#EAE3D2] border-t-2 border-[#171513] flex items-center justify-between font-mono text-[11px] text-[#5D574C]">
          <span>↑↓ NAVEGAR • ENTER ABRIR • ESC FECHAR</span>
          <button
            onClick={() => {
              onSelectCategory('bollards');
              onClose();
            }}
            className="text-[#0B5D3B] font-bold hover:underline cursor-pointer"
          >
            ABRIR PRANCHAS →
          </button>
        </div>
      </div>
    </div>
  );
};
