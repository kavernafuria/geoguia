import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Check, Search, X } from 'lucide-react';
import { COUNTRIES, COUNTRIES_BY_CODE } from '../data/countries';
import { Country, CountryCode } from '../types/geo';
import { normalizeText } from '../utils/text';
import { CountryFlag } from './CountryFlag';

interface CountryAutocompleteProps {
  selectedCode: CountryCode | null;
  onSelect: (code: CountryCode | null) => void;
  placeholder?: string;
  actionHint?: string;
  clearLabel?: string;
}

export const CountryAutocomplete: React.FC<CountryAutocompleteProps> = ({
  selectedCode,
  onSelect,
  placeholder = 'Digite um país para autocompletar (ex.: Quênia, Suíça, Japão)...',
  actionHint = 'Selecionar',
  clearLabel = 'Limpar país',
}) => {
  const selectedCountry = selectedCode ? COUNTRIES_BY_CODE[selectedCode] : null;
  const [inputValue, setInputValue] = useState(selectedCountry?.name ?? '');
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    setInputValue(selectedCountry ? selectedCountry.name : '');
  }, [selectedCountry]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
        if (selectedCountry) {
          setInputValue(selectedCountry.name);
        }
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [selectedCountry]);

  const suggestions = useMemo<Country[]>(() => {
    const raw = inputValue.trim();
    const q = normalizeText(raw);
    const sorted = [...COUNTRIES].sort((a, b) => a.name.localeCompare(b.name, 'pt-BR'));

    if (!q || (selectedCountry && normalizeText(selectedCountry.name) === q)) {
      return sorted.slice(0, 8);
    }

    const startsWithName: Country[] = [];
    const containsOther: Country[] = [];

    for (const c of sorted) {
      const normName = normalizeText(c.name);
      const normEn = normalizeText(c.englishName);
      const codeLow = c.code.toLowerCase();
      const domLow = c.domain.toLowerCase();

      if (normName.startsWith(q) || codeLow === q || domLow === q || domLow === `.${q}`) {
        startsWithName.push(c);
      } else if (
        normName.includes(q) ||
        normEn.includes(q) ||
        domLow.includes(q)
      ) {
        containsOther.push(c);
      }
    }

    return [...startsWithName, ...containsOther].slice(0, 10);
  }, [inputValue, selectedCountry]);

  useEffect(() => {
    setActiveIndex(0);
  }, [suggestions.length, inputValue]);

  const handlePick = (country: Country) => {
    onSelect(country.code);
    setInputValue(country.name);
    setOpen(false);
  };

  const handleClear = () => {
    onSelect(null);
    setInputValue('');
    setOpen(false);
    inputRef.current?.focus();
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (!open) setOpen(true);
      setActiveIndex((prev) => (suggestions.length > 0 ? (prev + 1) % suggestions.length : 0));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (!open) setOpen(true);
      setActiveIndex((prev) =>
        suggestions.length > 0 ? (prev - 1 + suggestions.length) % suggestions.length : 0
      );
    } else if (e.key === 'Enter') {
      if (open && suggestions[activeIndex]) {
        e.preventDefault();
        handlePick(suggestions[activeIndex]);
      }
    } else if (e.key === 'Escape') {
      setOpen(false);
      if (selectedCountry) {
        setInputValue(selectedCountry.name);
      }
    }
  };

  return (
    <div ref={containerRef} className="relative w-full">
      <div className="flex flex-col sm:flex-row sm:items-center gap-2">
        <div className="relative flex-1">
          {selectedCountry && normalizeText(inputValue) === normalizeText(selectedCountry.name) ? (
            <div className="absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none flex items-center">
              <CountryFlag code={selectedCountry.code} name={selectedCountry.name} size="sm" />
            </div>
          ) : (
            <Search className="w-4 h-4 text-[#6E675B] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          )}

          <input
            ref={inputRef}
            type="text"
            value={inputValue}
            onFocus={() => {
              setOpen(true);
              if (selectedCountry) {
                inputRef.current?.select();
              }
            }}
            onChange={(e) => {
              const val = e.target.value;
              setInputValue(val);
              setOpen(true);
              if (!val.trim() && selectedCode) {
                onSelect(null);
              }
            }}
            onKeyDown={handleKeyDown}
            placeholder={placeholder}
            aria-label={placeholder}
            aria-expanded={open}
            autoComplete="off"
            className={`w-full ${
              selectedCountry && normalizeText(inputValue) === normalizeText(selectedCountry.name)
                ? 'pl-10 font-semibold'
                : 'pl-9'
            } pr-9 py-2 bg-[#F3EFE6] border-2 ${
              selectedCountry ? 'border-[#0B5D3B] bg-[#FAF7F0]' : 'border-[#171513]'
            } text-sm text-[#171513] placeholder:text-[#787166] focus:outline-none focus:bg-white`}
          />

          {(inputValue || selectedCountry) && (
            <button
              type="button"
              onClick={handleClear}
              title={clearLabel}
              aria-label={clearLabel}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-[#5D574C] hover:text-[#171513] hover:bg-[#EAE3D2] cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        {selectedCountry && (
          <button
            type="button"
            onClick={handleClear}
            className="inline-flex items-center justify-center gap-1.5 px-3 py-2 bg-[#171513] text-[#F4C430] hover:bg-[#C82323] hover:text-white border-2 border-[#171513] font-mono text-xs font-bold uppercase shrink-0 cursor-pointer transition-colors"
          >
            <X className="w-3.5 h-3.5" />
            {clearLabel}
          </button>
        )}
      </div>

      {/* Autocomplete Dropdown */}
      {open && (
        <div className="absolute left-0 right-0 mt-1 z-30 bg-[#FAF7F0] border-2 border-[#171513] shadow-[5px_5px_0px_#171513] max-h-72 overflow-y-auto">
          {suggestions.length === 0 ? (
            <div className="px-3.5 py-3 text-xs font-mono text-[#6E675B]">
              Nenhum país catalogado encontrado para &ldquo;{inputValue}&rdquo;.
            </div>
          ) : (
            <ul role="listbox" className="divide-y divide-[#171513]/15">
              {suggestions.map((country, idx) => {
                const isActive = idx === activeIndex;
                const isSelected = selectedCode === country.code;
                return (
                  <li key={country.code} role="option" aria-selected={isSelected}>
                    <button
                      type="button"
                      onMouseEnter={() => setActiveIndex(idx)}
                      onClick={() => handlePick(country)}
                      className={`w-full px-3.5 py-2.5 text-left flex items-center justify-between gap-3 cursor-pointer transition-colors ${
                        isActive ? 'bg-[#F4C430]/45' : 'hover:bg-[#F3EFE6]'
                      }`}
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <CountryFlag code={country.code} name={country.name} size="sm" />
                        <div className="min-w-0">
                          <div className="font-display text-sm font-bold text-[#171513] truncate flex items-center gap-1.5">
                            <span>{country.name}</span>
                            <span className="font-mono text-[10px] px-1.5 py-0.2 bg-[#EAE3D2] border border-[#171513]/30 text-[#433E36]">
                              {country.domain}
                            </span>
                          </div>
                          <div className="font-mono text-[10px] uppercase text-[#6E675B] truncate">
                            {country.continent} • Mão {country.drivingSide} • {country.phoneCode}
                          </div>
                        </div>
                      </div>

                      <span className="font-mono text-[10px] font-bold uppercase px-2 py-0.5 border border-[#171513] bg-[#0B5D3B] text-white shrink-0 inline-flex items-center gap-1">
                        {isSelected && <Check className="w-3 h-3" />}
                        {actionHint}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      )}
    </div>
  );
};
