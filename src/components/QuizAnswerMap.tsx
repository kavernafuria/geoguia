import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Check, Compass, MapPin, Minus, Plus, RotateCcw } from 'lucide-react';
import { geoNaturalEarth1, geoPath } from 'd3-geo';
import { feature } from 'topojson-client';
import worldTopology from 'world-atlas/countries-110m.json';
import brazilMap from '@svg-maps/brazil';
import { COUNTRIES_BY_CODE, COUNTRIES_BY_ISO_NUMERIC } from '../data/countries';
import { BRAZIL_STATES_BY_ID } from '../data/brazilStates';
import { CountryCode } from '../types/geo';
import { CountryFlag } from './CountryFlag';

export interface QuizMapTarget {
  mode: 'world' | 'brazil';
  acceptedCodes: string[]; // CountryCode[] for world, lowercase UF ids ('sp','sc'...) for brazil
  primaryLabel: string;
}

interface QuizAnswerMapProps {
  target: QuizMapTarget;
  answered: boolean;
  pickedCode: string | null;
  onConfirm: (code: string, label: string) => void;
}

const WORLD_W = 960;
const WORLD_H = 500;
const MIN_ZOOM = 1;
const MAX_ZOOM = 4;

// Pequenos países / ilhas clicáveis facilmente no modo NMPZ
const MICRO_PINS: { code: CountryCode; coords: [number, number] }[] = [
  { code: 'SG', coords: [103.8198, 1.3521] },
  { code: 'FO', coords: [-6.9118, 61.8926] },
  { code: 'CW', coords: [-68.99, 12.1696] },
  { code: 'RE', coords: [55.5364, -21.1151] },
  { code: 'GU', coords: [144.7937, 13.4443] },
  { code: 'MT', coords: [14.3754, 35.9375] },
  { code: 'LU', coords: [6.1296, 49.8153] },
  { code: 'CY', coords: [33.4299, 35.1264] },
  { code: 'PR', coords: [-66.5901, 18.2208] },
  { code: 'SZ', coords: [31.4659, -26.5225] },
  { code: 'LS', coords: [28.2336, -29.6099] },
];

const QUICK_REGIONS: { id: string; label: string; zoom: number; coords: [number, number] }[] = [
  { id: 'world', label: 'Mundo', zoom: 1, coords: [0, 12] },
  { id: 'europe', label: 'Europa', zoom: 3.2, coords: [15, 51] },
  { id: 'americas', label: 'Américas', zoom: 2.0, coords: [-72, -6] },
  { id: 'africa', label: 'África', zoom: 2.2, coords: [18, -2] },
  { id: 'asia', label: 'Ásia', zoom: 2.2, coords: [98, 28] },
  { id: 'oceania', label: 'Oceania', zoom: 2.6, coords: [142, -26] },
];

const projection = geoNaturalEarth1()
  .scale(172)
  .translate([WORLD_W / 2, WORLD_H / 2 + 18]);
const pathGen = geoPath().projection(projection);

interface WorldFeature {
  id: string;
  d: string;
}

const WORLD_FEATURES: WorldFeature[] = (() => {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const fc = feature(worldTopology as any, (worldTopology as any).objects.countries) as any;
  return (fc.features || [])
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    .map((f: any) => {
      const id = String(f.id ?? '').padStart(3, '0');
      const d = pathGen(f) || '';
      return { id, d };
    })
    .filter((f: WorldFeature) => f.id !== '010' && f.d.length > 0);
})();

export const QuizAnswerMap: React.FC<QuizAnswerMapProps> = ({
  target,
  answered,
  pickedCode,
  onConfirm,
}) => {
  const [stagedCode, setStagedCode] = useState<string | null>(null);
  const [hoverLabel, setHoverLabel] = useState<string | null>(null);

  // Zoom / Pan state for World map
  const [zoom, setZoom] = useState<number>(1);
  const [pan, setPan] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const draggingRef = useRef(false);
  const dragMovedRef = useRef(false);
  const dragStartRef = useRef<{ x: number; y: number; panX: number; panY: number }>({
    x: 0,
    y: 0,
    panX: 0,
    panY: 0,
  });

  // Reset staged selection when a new question arrives
  useEffect(() => {
    setStagedCode(null);
    setHoverLabel(null);
  }, [target]);

  const clampPan = (nx: number, ny: number, z: number) => {
    const maxX = ((z - 1) * WORLD_W) / 2;
    const maxY = ((z - 1) * WORLD_H) / 2;
    return {
      x: Math.max(-maxX, Math.min(maxX, nx)),
      y: Math.max(-maxY, Math.min(maxY, ny)),
    };
  };

  const applyZoom = (nextZoom: number) => {
    const z = Math.max(MIN_ZOOM, Math.min(MAX_ZOOM, Number(nextZoom.toFixed(2))));
    setZoom(z);
    setPan((p) => clampPan(p.x, p.y, z));
  };

  const jumpToRegion = (z: number, coords: [number, number]) => {
    if (z <= 1) {
      setZoom(1);
      setPan({ x: 0, y: 0 });
      return;
    }
    const projected = projection(coords);
    if (!projected) return;
    const [px, py] = projected;
    const nx = (WORLD_W / 2 - px) * z;
    const ny = (WORLD_H / 2 - py) * z;
    setZoom(z);
    setPan(clampPan(nx, ny, z));
  };

  const acceptedSet = useMemo(() => new Set(target.acceptedCodes), [target.acceptedCodes]);

  const getLabelForCode = (code: string): string => {
    if (target.mode === 'brazil') {
      const st = BRAZIL_STATES_BY_ID[code.toLowerCase()];
      return st ? `${st.name} (${st.uf})` : code.toUpperCase();
    }
    const c = COUNTRIES_BY_CODE[code as CountryCode];
    return c ? c.name : code;
  };

  // Allow Enter / Space to confirm staged guess
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (answered || !stagedCode) return;
      if (
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement ||
        e.target instanceof HTMLSelectElement
      ) {
        return;
      }
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        onConfirm(stagedCode, getLabelForCode(stagedCode));
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [answered, stagedCode, onConfirm, target.mode]);

  const handleSelectCode = (code: string) => {
    if (answered || dragMovedRef.current) return;
    setStagedCode(code);
  };

  // ==================== BRAZIL MAP MODE (for DDD questions) ====================
  if (target.mode === 'brazil') {
    const activeCode = answered ? pickedCode : stagedCode;
    return (
      <div className="space-y-3">
        <div className="bg-[#EFE9DC] border-2 border-[#171513] p-3 relative">
          <div className="flex items-center justify-between gap-2 mb-2">
            <span className="font-mono text-[10px] font-bold uppercase text-[#0B5D3B] inline-flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5" />
              MODO NMPZ • CLIQUE NO ESTADO DO BRASIL
            </span>
            <span className="font-mono text-[11px] font-bold text-[#171513]">
              {hoverLabel || (activeCode ? getLabelForCode(activeCode) : 'Passe ou toque em um estado')}
            </span>
          </div>

          <div className="w-full max-w-[340px] mx-auto select-none">
            <svg
              viewBox={brazilMap.viewBox}
              className="w-full h-auto max-h-[300px]"
              aria-label="Mapa interativo do Brasil para responder DDD"
            >
              {brazilMap.locations.map((loc: { id: string; name: string; path: string }) => {
                const ufId = loc.id.toLowerCase();
                const isAccepted = acceptedSet.has(ufId);
                const isPicked = answered && pickedCode === ufId;
                const isStaged = !answered && stagedCode === ufId;

                let fill = '#D9D1C0';
                if (answered) {
                  if (isAccepted) fill = '#16A34A';
                  else if (isPicked) fill = '#DC2626';
                  else fill = '#E5DEC9';
                } else if (isStaged) {
                  fill = '#F4C430';
                }

                return (
                  <path
                    key={loc.id}
                    d={loc.path}
                    fill={fill}
                    stroke="#171513"
                    strokeWidth={isStaged || (answered && (isAccepted || isPicked)) ? 2.2 : 1.1}
                    className={`transition-colors ${answered ? '' : 'cursor-pointer hover:fill-[#F4C430]/75'}`}
                    onMouseEnter={() => setHoverLabel(getLabelForCode(ufId))}
                    onMouseLeave={() => setHoverLabel(null)}
                    onClick={() => handleSelectCode(ufId)}
                  />
                );
              })}
            </svg>
          </div>
        </div>

        {!answered && (
          <div className="flex flex-wrap items-center justify-between gap-2 bg-[#FAF7F0] border-2 border-[#171513] p-3">
            <div className="text-xs sm:text-sm font-display font-bold text-[#171513]">
              {stagedCode ? (
                <span>
                  Estado selecionado:{' '}
                  <span className="text-[#0B5D3B]">{getLabelForCode(stagedCode)}</span>
                </span>
              ) : (
                <span className="text-[#6E675B] font-mono text-xs">
                  Clique em um estado no mapa acima para dar seu palpite.
                </span>
              )}
            </div>

            <button
              type="button"
              disabled={!stagedCode}
              onClick={() => stagedCode && onConfirm(stagedCode, getLabelForCode(stagedCode))}
              className={`inline-flex items-center gap-1.5 px-4 py-2 border-2 border-[#171513] font-mono text-xs font-bold uppercase transition ${
                stagedCode
                  ? 'bg-[#0B5D3B] text-white hover:bg-[#171513] hover:text-[#F4C430] cursor-pointer shadow-[3px_3px_0px_#171513]'
                  : 'bg-[#E5DEC9] text-[#787166] cursor-not-allowed'
              }`}
            >
              <Check className="w-4 h-4" />
              Confirmar Palpite
            </button>
          </div>
        )}
      </div>
    );
  }

  // ==================== WORLD MAP MODE ====================
  const activeCode = answered ? pickedCode : stagedCode;
  const activeCountry = activeCode ? COUNTRIES_BY_CODE[activeCode as CountryCode] : null;

  return (
    <div className="space-y-2.5">
      {/* Quick Region Jump + Zoom Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 bg-[#EFE9DC] border-2 border-[#171513] px-2.5 py-2">
        <div className="flex flex-wrap items-center gap-1">
          {QUICK_REGIONS.map((r) => (
            <button
              key={r.id}
              type="button"
              onClick={() => jumpToRegion(r.zoom, r.coords)}
              className="px-2 py-1 bg-[#FAF7F0] border border-[#171513]/50 hover:bg-[#F4C430] font-mono text-[10px] font-bold uppercase text-[#171513] cursor-pointer transition"
            >
              {r.label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => applyZoom(zoom - 0.7)}
            disabled={zoom <= MIN_ZOOM}
            className="p-1 bg-[#FAF7F0] border border-[#171513] disabled:opacity-40 cursor-pointer"
            title="Diminuir zoom"
          >
            <Minus className="w-3.5 h-3.5" />
          </button>
          <span className="font-mono text-[10px] font-bold px-1.5 text-[#171513]">
            {zoom.toFixed(1)}×
          </span>
          <button
            type="button"
            onClick={() => applyZoom(zoom + 0.7)}
            disabled={zoom >= MAX_ZOOM}
            className="p-1 bg-[#FAF7F0] border border-[#171513] disabled:opacity-40 cursor-pointer"
            title="Aumentar zoom"
          >
            <Plus className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={() => {
              setZoom(1);
              setPan({ x: 0, y: 0 });
            }}
            className="p-1 bg-[#FAF7F0] border border-[#171513] cursor-pointer"
            title="Resetar mapa"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Interactive SVG World Map */}
      <div
        className="relative bg-[#CFE4F2] border-2 border-[#171513] overflow-hidden select-none touch-none"
        onWheel={(e) => {
          e.preventDefault();
          applyZoom(zoom + (e.deltaY < 0 ? 0.45 : -0.45));
        }}
        onPointerDown={(e) => {
          draggingRef.current = true;
          dragMovedRef.current = false;
          dragStartRef.current = { x: e.clientX, y: e.clientY, panX: pan.x, panY: pan.y };
        }}
        onPointerMove={(e) => {
          if (!draggingRef.current || zoom <= 1) return;
          const dx = e.clientX - dragStartRef.current.x;
          const dy = e.clientY - dragStartRef.current.y;
          if (Math.abs(dx) > 4 || Math.abs(dy) > 4) dragMovedRef.current = true;
          setPan(clampPan(dragStartRef.current.panX + dx, dragStartRef.current.panY + dy, zoom));
        }}
        onPointerUp={() => {
          draggingRef.current = false;
          window.setTimeout(() => {
            dragMovedRef.current = false;
          }, 0);
        }}
        onPointerLeave={() => {
          draggingRef.current = false;
        }}
      >
        {/* Top-left hover / instruction badge */}
        <div className="absolute top-2 left-2 z-10 pointer-events-none bg-[#171513]/90 text-[#FAF7F0] px-2.5 py-1 font-mono text-[10px] font-bold uppercase flex items-center gap-1.5">
          <Compass className="w-3 h-3 text-[#F4C430]" />
          <span>
            {hoverLabel ||
              (activeCountry
                ? activeCountry.name
                : 'Clique no país no mapa (role p/ dar zoom)')}
          </span>
        </div>

        <svg
          viewBox={`0 0 ${WORLD_W} ${WORLD_H}`}
          className={`w-full h-[250px] sm:h-[310px] block ${zoom > 1 ? 'cursor-grab active:cursor-grabbing' : ''}`}
          aria-label="Mapa-múndi interativo para responder o Quiz NMPZ"
        >
          <g
            transform={`translate(${WORLD_W / 2 + pan.x}, ${WORLD_H / 2 + pan.y}) scale(${zoom}) translate(${-WORLD_W / 2}, ${-WORLD_H / 2})`}
          >
            {WORLD_FEATURES.map((feat) => {
              const country = COUNTRIES_BY_ISO_NUMERIC[feat.id];
              const code = country?.code;
              const isAccepted = Boolean(code && acceptedSet.has(code));
              const isPicked = Boolean(answered && code && pickedCode === code);
              const isStaged = Boolean(!answered && code && stagedCode === code);

              let fill = country ? '#EAE3D2' : '#D5D0C3';
              if (answered) {
                if (isAccepted) fill = '#16A34A';
                else if (isPicked) fill = '#DC2626';
              } else if (isStaged) {
                fill = '#F4C430';
              }

              return (
                <path
                  key={feat.id}
                  d={feat.d}
                  fill={fill}
                  stroke="#171513"
                  strokeWidth={
                    (isStaged || (answered && (isAccepted || isPicked)) ? 1.4 : 0.45) / zoom
                  }
                  className={
                    country && !answered
                      ? 'cursor-pointer hover:fill-[#F4C430]/75 transition-colors'
                      : ''
                  }
                  onMouseEnter={() => country && setHoverLabel(country.name)}
                  onMouseLeave={() => setHoverLabel(null)}
                  onClick={() => code && handleSelectCode(code)}
                />
              );
            })}

            {/* Clickable pins for small islands & microstates */}
            {MICRO_PINS.map((pin) => {
              const pt = projection(pin.coords);
              if (!pt) return null;
              const country = COUNTRIES_BY_CODE[pin.code];
              if (!country) return null;
              const isAccepted = acceptedSet.has(pin.code);
              const isPicked = answered && pickedCode === pin.code;
              const isStaged = !answered && stagedCode === pin.code;

              let fill = '#FAF7F0';
              if (answered) {
                if (isAccepted) fill = '#16A34A';
                else if (isPicked) fill = '#DC2626';
              } else if (isStaged) {
                fill = '#F4C430';
              }

              return (
                <circle
                  key={pin.code}
                  cx={pt[0]}
                  cy={pt[1]}
                  r={(isStaged || (answered && (isAccepted || isPicked)) ? 6 : 4.2) / zoom}
                  fill={fill}
                  stroke="#171513"
                  strokeWidth={1.2 / zoom}
                  className={answered ? '' : 'cursor-pointer hover:fill-[#F4C430]'}
                  onMouseEnter={() => setHoverLabel(country.name)}
                  onMouseLeave={() => setHoverLabel(null)}
                  onClick={(e) => {
                    e.stopPropagation();
                    handleSelectCode(pin.code);
                  }}
                />
              );
            })}
          </g>
        </svg>
      </div>

      {/* Selection + Confirm Guess Bar */}
      {!answered && (
        <div className="flex flex-wrap items-center justify-between gap-2 bg-[#FAF7F0] border-2 border-[#171513] p-3">
          <div className="flex items-center gap-2 min-w-0">
            {activeCountry ? (
              <>
                <CountryFlag code={activeCountry.code} name={activeCountry.name} size="sm" />
                <div className="text-xs sm:text-sm font-display font-bold text-[#171513] truncate">
                  {activeCountry.name}
                  <span className="font-mono text-[10px] text-[#6E675B] ml-1.5">
                    ({activeCountry.continent})
                  </span>
                </div>
              </>
            ) : (
              <span className="font-mono text-xs text-[#6E675B]">
                Clique em um país no mapa acima e confirme seu palpite.
              </span>
            )}
          </div>

          <button
            type="button"
            disabled={!stagedCode}
            onClick={() => stagedCode && onConfirm(stagedCode, getLabelForCode(stagedCode))}
            className={`inline-flex items-center gap-1.5 px-4 py-2 border-2 border-[#171513] font-mono text-xs font-bold uppercase transition shrink-0 ${
              stagedCode
                ? 'bg-[#0B5D3B] text-white hover:bg-[#171513] hover:text-[#F4C430] cursor-pointer shadow-[3px_3px_0px_#171513]'
                : 'bg-[#E5DEC9] text-[#787166] cursor-not-allowed'
            }`}
          >
            <Check className="w-4 h-4" />
            Confirmar Palpite
          </button>
        </div>
      )}
    </div>
  );
};
