import React, { useEffect, useMemo, useState } from 'react';
import { ArrowUpRight, RotateCcw, Swords } from 'lucide-react';
import { COUNTRIES_BY_CODE } from '../data/countries';
import {
  CHAR_GROUPS,
  DIAGNOSTIC_CHARS,
  NON_LATIN_SCRIPTS,
} from '../data/scripts';
import { CountryCode } from '../types/geo';
import { CountryFlag } from './CountryFlag';

interface ScriptsViewProps {
  initialChar?: string | null;
  onOpenCountry: (code: CountryCode) => void;
  onOpenDuel: (duelId: string) => void;
}

export const ScriptsView: React.FC<ScriptsViewProps> = ({
  initialChar,
  onOpenCountry,
  onOpenDuel,
}) => {
  const [selectedCharIds, setSelectedCharIds] = useState<string[]>([]);

  useEffect(() => {
    if (initialChar) {
      const q = initialChar.toLowerCase();
      const found = DIAGNOSTIC_CHARS.find(
        (item) => item.id === initialChar || item.char.toLowerCase().includes(q)
      );
      if (found) setSelectedCharIds([found.id]);
    }
  }, [initialChar]);

  const toggleChar = (id: string) => {
    setSelectedCharIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const selectedObjects = useMemo(
    () => DIAGNOSTIC_CHARS.filter((c) => selectedCharIds.includes(c.id)),
    [selectedCharIds]
  );

  const matchingCountries = useMemo(() => {
    if (selectedObjects.length === 0) return [];
    const first = selectedObjects[0].countries;
    return first.filter((code) =>
      selectedObjects.every((ch) => ch.countries.includes(code))
    );
  }, [selectedObjects]);

  return (
    <div className="space-y-9">
      {/* Header */}
      <div className="border-b-2 border-[#171513] pb-4 flex flex-col md:flex-row md:items-end justify-between gap-2">
        <div>
          <span className="font-mono text-[11px] font-bold uppercase tracking-widest text-[#0B5D3B]">
            DECIFRADOR LINGUÍSTICO DE CAMPO
          </span>
          <h1 className="font-display text-3xl font-bold text-[#171513] tracking-tight">
            Identificador de Letras &amp; Alfabetos
          </h1>
        </div>
        <span className="font-mono text-xs text-[#6E675B]">
          CLIQUE NOS CARACTERES QUE APARECEM NA PLACA PARA FILTRAR PAÍSES
        </span>
      </div>

      {/* SECTION 1: Combinable Diagnostic Characters */}
      <section className="bg-[#FAF7F0] border-2 border-[#171513] shadow-[5px_5px_0px_#171513]">
        <div className="px-5 py-3.5 bg-[#171513] text-[#FAF7F0] flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-3">
            <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#F4C430]">
              VI ESSA LETRA NA PLACA
            </span>
            <span className="text-xs text-[#C9C1B2] hidden sm:inline">
              Combine uma ou mais letras para cruzar países compatíveis
            </span>
          </div>
          {selectedCharIds.length > 0 && (
            <button
              onClick={() => setSelectedCharIds([])}
              className="inline-flex items-center gap-1.5 text-xs font-mono uppercase px-2.5 py-1 bg-[#FAF7F0] text-[#171513] hover:bg-[#F4C430] transition cursor-pointer font-semibold"
            >
              <RotateCcw className="w-3 h-3" />
              Limpar ({selectedCharIds.length})
            </button>
          )}
        </div>

        <div className="p-5 md:p-6 space-y-6">
          {/* Character groups */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {CHAR_GROUPS.map((group) => {
              const chars = DIAGNOSTIC_CHARS.filter((c) => c.group === group);
              return (
                <div
                  key={group}
                  className="bg-[#F3EFE6] border border-[#171513]/30 p-4 space-y-3"
                >
                  <div className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#0B5D3B]">
                    {group}
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {chars.map((item) => {
                      const active = selectedCharIds.includes(item.id);
                      return (
                        <button
                          key={item.id}
                          onClick={() => toggleChar(item.id)}
                          className={`min-w-[48px] px-3 py-2 border-2 border-[#171513] font-mono text-base font-bold transition-all cursor-pointer ${
                            active
                              ? 'bg-[#0B5D3B] text-white shadow-[2px_2px_0px_#171513]'
                              : 'bg-[#FAF7F0] text-[#171513] hover:bg-[#F4C430]'
                          }`}
                        >
                          {item.char}
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Results area */}
          <div className="pt-4 border-t-2 border-[#171513]/20 space-y-4">
            {selectedObjects.length === 0 ? (
              <div className="bg-[#F3EFE6] border border-dashed border-[#171513]/40 p-5 text-center font-mono text-xs text-[#5D574C]">
                SELECIONE QUALQUER CARACTERE ACIMA (EX.: <strong className="text-[#171513]">ø</strong>,{' '}
                <strong className="text-[#171513]">ř</strong>,{' '}
                <strong className="text-[#171513]">ł</strong>,{' '}
                <strong className="text-[#171513]">ї</strong>) PARA VER OS PAÍSES POSSÍVEIS E
                PALAVRAS DE RUA
              </div>
            ) : (
              <>
                {/* Notes for selected chars */}
                <div className="bg-[#F4C430]/35 border-l-4 border-[#171513] px-4 py-3 space-y-1">
                  {selectedObjects.map((ch) => (
                    <p key={ch.id} className="text-xs text-[#171513]">
                      <span className="font-mono font-bold text-sm mr-2 px-1.5 py-0.5 bg-[#171513] text-[#F4C430]">
                        {ch.char}
                      </span>
                      {ch.note}
                    </p>
                  ))}
                </div>

                {/* Matching countries */}
                {matchingCountries.length === 0 ? (
                  <div className="p-4 bg-[#C82323]/10 border border-[#C82323] font-mono text-xs font-bold text-[#C82323]">
                    NENHUM PAÍS CATALOGADO POSSUI TODOS ESSES CARACTERES AO MESMO TEMPO. DESMARQUE UM DELES.
                  </div>
                ) : (
                  <div className="space-y-2.5">
                    <div className="font-mono text-[11px] font-bold uppercase text-[#6E675B]">
                      PAÍSES COMPATÍVEIS ({matchingCountries.length}):
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                      {matchingCountries.map((code) => {
                        const country = COUNTRIES_BY_CODE[code];
                        return (
                          <div
                            key={code}
                            className="bg-[#F3EFE6] border-2 border-[#171513] p-4 flex flex-col justify-between gap-3"
                          >
                            <div className="space-y-2">
                              <div className="flex items-center justify-between gap-2">
                                <div className="flex items-center gap-2.5">
                                  <CountryFlag code={code} name={country.name} size="md" />
                                  <div>
                                    <div className="font-display font-bold text-base text-[#171513] leading-tight">
                                      {country.name}
                                    </div>
                                    <div className="font-mono text-[10px] text-[#6E675B]">
                                      {country.domain} • {country.languages.join(', ')}
                                    </div>
                                  </div>
                                </div>
                              </div>

                              <div className="flex flex-wrap gap-1 pt-1">
                                {country.streetWords.slice(0, 4).map((w) => (
                                  <span
                                    key={w}
                                    className="font-mono text-[11px] px-1.5 py-0.5 bg-[#FAF7F0] border border-[#171513]/30 text-[#171513]"
                                  >
                                    {w}
                                  </span>
                                ))}
                              </div>
                            </div>

                            <div className="flex items-center gap-2 pt-2 border-t border-[#171513]/15">
                              <button
                                onClick={() => onOpenCountry(code)}
                                className="flex-1 py-1.5 px-2.5 bg-[#171513] text-[#FAF7F0] hover:bg-[#0B5D3B] font-mono text-[11px] font-bold uppercase inline-flex items-center justify-center gap-1 transition cursor-pointer"
                              >
                                Guia
                                <ArrowUpRight className="w-3 h-3" />
                              </button>
                              <button
                                onClick={() => onOpenDuel(country.duelId)}
                                className="flex-1 py-1.5 px-2.5 bg-[#FAF7F0] border border-[#171513] hover:bg-[#F4C430] text-[#171513] font-mono text-[11px] font-bold uppercase inline-flex items-center justify-center gap-1 transition cursor-pointer"
                              >
                                <Swords className="w-3 h-3" />
                                Duelo
                              </button>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </section>

      {/* SECTION 2: Non-Latin Visual Script Comparator */}
      <section className="space-y-4">
        <div className="border-b-2 border-[#171513] pb-2 flex items-baseline justify-between">
          <h2 className="font-display text-xl font-bold text-[#171513]">
            Comparador Visual de Escritas Não-Latinas
          </h2>
          <span className="font-mono text-xs text-[#6E675B]">
            {String(NON_LATIN_SCRIPTS.length).padStart(2, '0')} SISTEMAS
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {NON_LATIN_SCRIPTS.map((script) => (
            <article
              key={script.id}
              className="bg-[#FAF7F0] border-2 border-[#171513] shadow-[4px_4px_0px_#171513] flex flex-col justify-between"
            >
              <div className="p-5 space-y-3.5">
                <div className="flex items-start justify-between gap-2">
                  <h3 className="font-display text-lg font-bold text-[#171513] leading-tight">
                    {script.name}
                  </h3>
                  <div className="flex items-center gap-1 shrink-0">
                    {script.countries.map((c) => (
                      <button
                        key={c}
                        onClick={() => onOpenCountry(c)}
                        title={`Abrir guia: ${COUNTRIES_BY_CODE[c].name}`}
                        className="cursor-pointer hover:scale-105 transition-transform"
                      >
                        <CountryFlag code={c} name={COUNTRIES_BY_CODE[c].name} size="xs" />
                      </button>
                    ))}
                  </div>
                </div>

                {/* Big Typographic Specimen Box */}
                <div className="bg-[#F3EFE6] border border-[#171513]/35 px-3 py-4 text-center text-lg sm:text-2xl font-bold text-[#171513] tracking-wide break-words">
                  {script.sample}
                </div>

                {/* 3s rule */}
                <div className="bg-[#F4C430] border border-[#171513] px-3 py-2 text-xs font-semibold text-[#171513] leading-snug">
                  {script.rule3s}
                </div>

                {/* Quick bullets */}
                <ul className="space-y-1.5 text-xs text-[#433E36]">
                  {script.clues.map((clue, idx) => (
                    <li key={idx} className="flex items-start gap-1.5">
                      <span className="font-mono font-bold text-[#0B5D3B]">•</span>
                      <span>{clue}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="px-5 py-2.5 bg-[#EAE3D2] border-t-2 border-[#171513] flex items-center justify-between">
                <button
                  onClick={() => onOpenDuel(script.duelId)}
                  className="font-mono text-[11px] font-bold uppercase text-[#0B5D3B] hover:underline inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <Swords className="w-3.5 h-3.5" />
                  Abrir Duelo Comparativo →
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
};
