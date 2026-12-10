import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowUpRight, Globe, MapPin, Minus, Plus, RotateCcw, Search } from 'lucide-react';
import { geoNaturalEarth1, geoPath } from 'd3-geo';
import { feature } from 'topojson-client';
import worldTopology from 'world-atlas/countries-110m.json';
import brazilMap from '@svg-maps/brazil';
import { COUNTRIES, COUNTRIES_BY_CODE, COUNTRIES_BY_ISO_NUMERIC } from '../data/countries';
import {
  BRAZIL_STATES,
  BRAZIL_STATES_BY_ID,
  BrazilBiomeKey,
  BrazilRegion,
} from '../data/brazilStates';
import { Country, CountryCode } from '../types/geo';
import { CountryFlag } from './CountryFlag';
import { normalizeText } from '../utils/text';

export type MapsSubTab = 'world' | 'brazil';
type WorldLayer = 'catalog' | 'driving' | 'roadLines' | 'hemisphere' | 'script';
type BrazilColorMode = 'region' | 'biome';

interface MapsViewProps {
  subTab?: MapsSubTab;
  onSubTabChange?: (tab: MapsSubTab) => void;
  initialBrazilUf?: string | null;
  onOpenCountry: (code: CountryCode) => void;
}

const WORLD_W = 960;
const WORLD_H = 500;
const MIN_ZOOM = 1;
const MAX_ZOOM = 4;

// Países extras fora dos 93 para deixar a camada Mão de Direção fiel no globo inteiro
const EXTRA_LEFT_HAND_DRIVE = new Set([
  '344', // Hong Kong
  '524', // Nepal
  '834', // Tanzânia
  '894', // Zâmbia
  '716', // Zimbábue
  '454', // Malaui
  '508', // Moçambique
  '388', // Jamaica
  '044', // Bahamas
  '328', // Guiana
  '740', // Suriname
  '598', // Papua-Nova Guiné
]);

// Ilhas e microestados omitidos no world-atlas 110m, renderizados como marcadores cartográficos
const MICRO_TERRITORIES: { code: CountryCode; coords: [number, number] }[] = [
  { code: 'SG', coords: [103.8198, 1.3521] },
  { code: 'FO', coords: [-6.9118, 61.8926] },
  { code: 'CW', coords: [-68.99, 12.1696] },
  { code: 'RE', coords: [55.5364, -21.1151] },
  { code: 'GU', coords: [144.7937, 13.4443] },
];

const REGION_PRESETS: {
  id: string;
  label: string;
  zoom: number;
  coords: [number, number]; // [lon, lat] center
}[] = [
  { id: 'world', label: 'Mundo (1x)', zoom: 1, coords: [0, 12] },
  { id: 'europe', label: 'Europa', zoom: 3.1, coords: [15, 51] },
  { id: 'sa', label: 'América do Sul', zoom: 2.4, coords: [-60, -20] },
  { id: 'caribbean', label: 'Central / Caribe', zoom: 3.4, coords: [-78, 16] },
  { id: 'africa', label: 'África', zoom: 2.2, coords: [18, -2] },
  { id: 'asia', label: 'Ásia', zoom: 2.2, coords: [98, 28] },
];

const REGION_COLORS: Record<BrazilRegion, string> = {
  Norte: '#0B5D3B',
  Nordeste: '#D97706',
  'Centro-Oeste': '#F4C430',
  Sudeste: '#1D4ED8',
  Sul: '#C82323',
};

const BIOME_COLORS: Record<BrazilBiomeKey, string> = {
  amazonia: '#0B5D3B',
  caatinga: '#D97706',
  cerrado: '#F4C430',
  'mata-atlantica': '#1D4ED8',
  pampa: '#7C3AED',
};

function clampPan(pan: { x: number; y: number }, zoom: number, w: number, h: number) {
  const maxX = Math.max(0, (w * zoom - w) / 2);
  const maxY = Math.max(0, (h * zoom - h) / 2);
  return {
    x: Math.max(-maxX, Math.min(maxX, pan.x)),
    y: Math.max(-maxY, Math.min(maxY, pan.y)),
  };
}

export const MapsView: React.FC<MapsViewProps> = ({
  subTab = 'world',
  onSubTabChange,
  initialBrazilUf,
  onOpenCountry,
}) => {
  const [internalSubTab, setInternalSubTab] = useState<MapsSubTab>(subTab);
  const [layer, setLayer] = useState<WorldLayer>('catalog');
  const [hoveredCountry, setHoveredCountry] = useState<Country | null>(null);
  const [hoveredName, setHoveredName] = useState<string | null>(null);

  // World zoom & pan
  const [worldZoom, setWorldZoom] = useState<number>(1);
  const [worldPan, setWorldPan] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const worldSvgRef = useRef<SVGSVGElement | null>(null);
  const worldDragRef = useRef<{
    dragging: boolean;
    startX: number;
    startY: number;
    originX: number;
    originY: number;
    moved: boolean;
  }>({ dragging: false, startX: 0, startY: 0, originX: 0, originY: 0, moved: false });

  // Brazil map state + zoom & pan
  const [selectedUf, setSelectedUf] = useState<string>(initialBrazilUf || 'sp');
  const [dddSearch, setDddSearch] = useState<string>('');
  const [brazilMode, setBrazilMode] = useState<BrazilColorMode>('region');
  const [brZoom, setBrZoom] = useState<number>(1);
  const [brPan, setBrPan] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const brSvgRef = useRef<SVGSVGElement | null>(null);
  const brDragRef = useRef<{
    dragging: boolean;
    startX: number;
    startY: number;
    originX: number;
    originY: number;
    moved: boolean;
  }>({ dragging: false, startX: 0, startY: 0, originX: 0, originY: 0, moved: false });

  useEffect(() => {
    setInternalSubTab(subTab);
  }, [subTab]);

  useEffect(() => {
    if (initialBrazilUf) {
      setSelectedUf(initialBrazilUf.toLowerCase());
      setInternalSubTab('brazil');
    }
  }, [initialBrazilUf]);

  const setActiveSubTab = (tab: MapsSubTab) => {
    setInternalSubTab(tab);
    onSubTabChange?.(tab);
  };

  // ==================== WORLD MAP GEOMETRY ====================
  const worldGeo = useMemo(() => {
    const fc = feature(
      worldTopology as unknown as Parameters<typeof feature>[0],
      worldTopology.objects.countries as unknown as Parameters<typeof feature>[1]
    ) as unknown as GeoJSON.FeatureCollection;

    const projection = geoNaturalEarth1().fitExtent(
      [
        [12, 12],
        [948, 488],
      ],
      fc
    );
    const pathGen = geoPath(projection);

    const equatorPath = pathGen({
      type: 'LineString',
      coordinates: [
        [-180, 0],
        [0, 0],
        [180, 0],
      ],
    });

    const features = fc.features.map((feat, idx) => {
      const isoNum = String(feat.id ?? '').padStart(3, '0');
      const propsName =
        (feat.properties as { name?: string } | null)?.name ?? 'Território';
      return {
        key: `${isoNum}-${idx}`,
        isoNum,
        name: propsName,
        d: pathGen(feat) ?? '',
        country: COUNTRIES_BY_ISO_NUMERIC[isoNum],
      };
    });

    const microMarkers = MICRO_TERRITORIES.map((m) => {
      const pt = projection(m.coords);
      return {
        code: m.code,
        country: COUNTRIES_BY_CODE[m.code],
        x: pt?.[0] ?? 0,
        y: pt?.[1] ?? 0,
      };
    }).filter((m) => Boolean(m.country));

    return { features, equatorPath, microMarkers, projection };
  }, []);

  const applyWorldZoom = (nextZoom: number) => {
    const clamped = Math.max(MIN_ZOOM, Math.min(MAX_ZOOM, Number(nextZoom.toFixed(2))));
    setWorldZoom(clamped);
    setWorldPan((prev) => clampPan(prev, clamped, WORLD_W, WORLD_H));
  };

  const focusRegion = (preset: (typeof REGION_PRESETS)[number]) => {
    if (preset.zoom <= 1) {
      setWorldZoom(1);
      setWorldPan({ x: 0, y: 0 });
      return;
    }
    const pt = worldGeo.projection(preset.coords);
    if (!pt) return;
    const rawPan = {
      x: (WORLD_W / 2 - pt[0]) * preset.zoom,
      y: (WORLD_H / 2 - pt[1]) * preset.zoom,
    };
    setWorldZoom(preset.zoom);
    setWorldPan(clampPan(rawPan, preset.zoom, WORLD_W, WORLD_H));
  };

  const handleWorldWheel = (e: React.WheelEvent<SVGSVGElement>) => {
    e.preventDefault();
    const factor = e.deltaY < 0 ? 1.25 : 0.8;
    applyWorldZoom(worldZoom * factor);
  };

  const getWorldViewBox = () => {
    const w = WORLD_W / worldZoom;
    const h = WORLD_H / worldZoom;
    const cx = WORLD_W / 2 - worldPan.x / worldZoom;
    const cy = WORLD_H / 2 - worldPan.y / worldZoom;
    return `${cx - w / 2} ${cy - h / 2} ${w} ${h}`;
  };

  // ==================== BRAZIL VIEWBOX ZOOM & PAN ====================
  const brBase = useMemo(() => {
    const parts = brazilMap.viewBox.split(/\s+/).map(Number);
    return { w: parts[2] || 613, h: parts[3] || 639 };
  }, []);

  const applyBrZoom = (nextZoom: number) => {
    const clamped = Math.max(MIN_ZOOM, Math.min(MAX_ZOOM, Number(nextZoom.toFixed(2))));
    setBrZoom(clamped);
    setBrPan((prev) => clampPan(prev, clamped, brBase.w, brBase.h));
  };

  const getBrViewBox = () => {
    const w = brBase.w / brZoom;
    const h = brBase.h / brZoom;
    const cx = brBase.w / 2 - brPan.x / brZoom;
    const cy = brBase.h / 2 - brPan.y / brZoom;
    return `${cx - w / 2} ${cy - h / 2} ${w} ${h}`;
  };

  const getCountryFill = (isoNum: string, country?: Country) => {
    switch (layer) {
      case 'catalog':
        return country ? '#0B5D3B' : '#E5DEC9';
      case 'driving': {
        if (country) {
          return country.drivingSide === 'Esquerda' ? '#C82323' : '#0B5D3B';
        }
        if (EXTRA_LEFT_HAND_DRIVE.has(isoNum)) return '#E28787';
        return '#D8D1C0';
      }
      case 'roadLines': {
        if (!country) return '#E5DEC9';
        if (country.roadLineType === 'borda-amarela') return '#F4C430';
        if (country.roadLineType === 'centro-amarelo') return '#D97706';
        if (country.roadLineType === 'tracejada-curta') return '#0B5D3B';
        return '#1D4ED8';
      }
      case 'hemisphere': {
        if (!country) return '#E5DEC9';
        return country.hemisphere === 'Sul' ? '#1D4ED8' : '#C82323';
      }
      case 'script': {
        if (!country) return '#E5DEC9';
        if (country.script === 'Latino') return '#0B5D3B';
        if (country.script === 'Cirílico') return '#C82323';
        if (country.script === 'Grego') return '#7C3AED';
        if (country.script === 'Árabe' || country.script === 'Hebraico') return '#0D9488';
        if (
          country.script === 'Devanagari' ||
          country.script === 'Bengali' ||
          country.script === 'Cingalês' ||
          country.script === 'Tibetano'
        ) {
          return '#EA580C';
        }
        if (
          country.script === 'Japonês' ||
          country.script === 'Hangul' ||
          country.script === 'Chinês'
        ) {
          return '#1D4ED8';
        }
        return '#D97706';
      }
    }
  };

  // ==================== BRAZIL DDD SEARCH ====================
  const matchingBrazilIds = useMemo(() => {
    const q = normalizeText(dddSearch.trim());
    if (!q) return null;
    const digitsOnly = q.replace(/\D/g, '');
    return new Set(
      BRAZIL_STATES.filter((st) => {
        if (digitsOnly && st.ddds.some((d) => d.startsWith(digitsOnly))) return true;
        return (
          normalizeText(st.name).includes(q) ||
          st.uf.toLowerCase() === q ||
          normalizeText(st.biome).includes(q)
        );
      }).map((st) => st.id)
    );
  }, [dddSearch]);

  useEffect(() => {
    if (matchingBrazilIds && matchingBrazilIds.size >= 1) {
      const first = Array.from(matchingBrazilIds)[0];
      if (!matchingBrazilIds.has(selectedUf)) {
        setSelectedUf(first);
      }
    }
  }, [matchingBrazilIds, selectedUf]);

  const activeBrazilState = BRAZIL_STATES_BY_ID[selectedUf] ?? BRAZIL_STATES_BY_ID['sp'];

  return (
    <div className="space-y-6">
      {/* Header + Sub-tabs */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b-2 border-[#171513] pb-4">
        <div>
          <span className="font-mono text-[11px] font-bold uppercase tracking-widest text-[#0B5D3B]">
            MÓDULO CARTOGRÁFICO INTERATIVO
          </span>
          <h1 className="font-display text-3xl font-bold text-[#171513] tracking-tight">
            Mapas de Meta &amp; Region Guessing
          </h1>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setActiveSubTab('world')}
            className={`inline-flex items-center gap-2 px-3.5 py-2 border-2 border-[#171513] text-xs font-mono font-bold uppercase cursor-pointer transition-all ${
              internalSubTab === 'world'
                ? 'bg-[#171513] text-[#FAF7F0] shadow-[3px_3px_0px_#0B5D3B]'
                : 'bg-[#FAF7F0] text-[#171513] hover:bg-[#EAE3D2]'
            }`}
          >
            <Globe className="w-3.5 h-3.5" />
            01 Mapa-Múndi (Camadas)
          </button>
          <button
            onClick={() => setActiveSubTab('brazil')}
            className={`inline-flex items-center gap-2 px-3.5 py-2 border-2 border-[#171513] text-xs font-mono font-bold uppercase cursor-pointer transition-all ${
              internalSubTab === 'brazil'
                ? 'bg-[#171513] text-[#FAF7F0] shadow-[3px_3px_0px_#0B5D3B]'
                : 'bg-[#FAF7F0] text-[#171513] hover:bg-[#EAE3D2]'
            }`}
          >
            <MapPin className="w-3.5 h-3.5" />
            02 Brasil — DDDs &amp; Regiões
          </button>
        </div>
      </div>

      {/* ==================== SUB-ABA 1: WORLD MAP ==================== */}
      {internalSubTab === 'world' && (
        <div className="space-y-4">
          {/* Layer selector */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1 sm:pb-0 sm:flex-wrap">
            {(
              [
                { id: 'catalog', label: `Catalogados (${COUNTRIES.length})` },
                { id: 'driving', label: 'Mão de Direção' },
                { id: 'roadLines', label: 'Linhas de Estrada' },
                { id: 'hemisphere', label: 'Hemisfério / Sol' },
                { id: 'script', label: 'Alfabeto / Escrita' },
              ] as const
            ).map((item) => (
              <button
                key={item.id}
                onClick={() => setLayer(item.id)}
                className={`px-3 py-1.5 border border-[#171513] font-mono text-xs font-bold uppercase whitespace-nowrap shrink-0 transition cursor-pointer ${
                  layer === item.id
                    ? 'bg-[#0B5D3B] text-white shadow-[2px_2px_0px_#171513]'
                    : 'bg-[#FAF7F0] text-[#171513] hover:bg-[#EAE3D2]'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          {/* Regional Quick-Focus & Zoom Toolbar */}
          <div className="bg-[#FAF7F0] border-2 border-[#171513] px-3 sm:px-3.5 py-2.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0 sm:flex-wrap">
              <span className="font-mono text-[10px] font-bold uppercase text-[#6E675B] mr-1 shrink-0">
                FOCO:
              </span>
              {REGION_PRESETS.map((preset) => (
                <button
                  key={preset.id}
                  onClick={() => focusRegion(preset)}
                  className="px-2 py-1 border border-[#171513]/60 bg-[#F3EFE6] hover:bg-[#F4C430] font-mono text-[11px] font-semibold text-[#171513] whitespace-nowrap shrink-0 transition cursor-pointer"
                >
                  {preset.label}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-1.5 font-mono text-xs">
              <span className="text-[10px] font-bold uppercase text-[#6E675B] mr-1">ZOOM:</span>
              <button
                onClick={() => applyWorldZoom(worldZoom - 0.5)}
                disabled={worldZoom <= MIN_ZOOM}
                className="p-1.5 border border-[#171513] bg-[#F3EFE6] hover:bg-[#EAE3D2] disabled:opacity-40 cursor-pointer"
                title="Diminuir zoom"
              >
                <Minus className="w-3.5 h-3.5" />
              </button>
              <span className="px-2.5 py-1 bg-[#171513] text-[#F4C430] font-bold min-w-[54px] text-center">
                {worldZoom.toFixed(1)}x
              </span>
              <button
                onClick={() => applyWorldZoom(worldZoom + 0.5)}
                disabled={worldZoom >= MAX_ZOOM}
                className="p-1.5 border border-[#171513] bg-[#F3EFE6] hover:bg-[#EAE3D2] disabled:opacity-40 cursor-pointer"
                title="Aumentar zoom (até 4x)"
              >
                <Plus className="w-3.5 h-3.5" />
              </button>
              {worldZoom > 1 && (
                <button
                  onClick={() => {
                    setWorldZoom(1);
                    setWorldPan({ x: 0, y: 0 });
                  }}
                  className="p-1.5 border border-[#171513] bg-[#FAF7F0] hover:bg-[#F4C430] cursor-pointer ml-1"
                  title="Resetar zoom 1x"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>

          {/* Map Sheet */}
          <div className="bg-[#FAF7F0] border-2 border-[#171513] shadow-[5px_5px_0px_#171513]">
            {/* Fixed Inspection Bar */}
            <div className="px-4 py-3 bg-[#EAE3D2] border-b-2 border-[#171513] min-h-[56px] flex flex-wrap items-center justify-between gap-3">
              {hoveredCountry ? (
                <div className="flex flex-wrap items-center gap-3 w-full justify-between">
                  <div className="flex items-center gap-3 min-w-0">
                    <CountryFlag code={hoveredCountry.code} name={hoveredCountry.name} size="md" />
                    <div className="min-w-0">
                      <div className="font-display font-bold text-sm text-[#171513] flex items-center gap-2">
                        <span>{hoveredCountry.name}</span>
                        <span className="font-mono text-[11px] px-1.5 py-0.5 bg-[#171513] text-[#FAF7F0]">
                          {hoveredCountry.domain} • {hoveredCountry.phoneCode}
                        </span>
                        <span className="font-mono text-[11px] text-[#0B5D3B] font-bold">
                          Mão {hoveredCountry.drivingSide}
                        </span>
                      </div>
                      <p className="text-xs text-[#433E36] truncate max-w-2xl">
                        {hoveredCountry.goldenTip}
                      </p>
                    </div>
                  </div>
                  <span className="font-mono text-[11px] font-bold uppercase text-[#0B5D3B] shrink-0">
                    CLIQUE PARA ABRIR GUIA →
                  </span>
                </div>
              ) : (
                <div className="flex items-center justify-between w-full text-xs font-mono text-[#5D574C]">
                  <span>
                    {hoveredName
                      ? `${hoveredName.toUpperCase()} — AINDA NÃO CATALOGADO NO GUIA`
                      : 'USE SCROLL OU BOTÕES PARA ZOOM ATÉ 4x • ARRASTE PARA NAVEGAR • CLIQUE PARA ABRIR O GUIA'}
                  </span>
                  <span className="hidden sm:inline font-bold text-[#171513]">
                    {COUNTRIES.length} PAÍSES ATIVOS
                  </span>
                </div>
              )}
            </div>

            {/* SVG World Map with Pan & Zoom */}
            <div className="bg-[#E6EEF2] p-2 sm:p-3 overflow-hidden">
              <svg
                ref={worldSvgRef}
                viewBox={getWorldViewBox()}
                onWheel={handleWorldWheel}
                onPointerDown={(e) => {
                  if (worldZoom <= 1) return;
                  worldDragRef.current = {
                    dragging: true,
                    startX: e.clientX,
                    startY: e.clientY,
                    originX: worldPan.x,
                    originY: worldPan.y,
                    moved: false,
                  };
                }}
                onPointerMove={(e) => {
                  if (!worldDragRef.current.dragging || !worldSvgRef.current) return;
                  const rect = worldSvgRef.current.getBoundingClientRect();
                  const scaleX = WORLD_W / rect.width;
                  const scaleY = WORLD_H / rect.height;
                  const dx = e.clientX - worldDragRef.current.startX;
                  const dy = e.clientY - worldDragRef.current.startY;
                  if (Math.abs(dx) > 4 || Math.abs(dy) > 4) {
                    worldDragRef.current.moved = true;
                  }
                  setWorldPan(
                    clampPan(
                      {
                        x: worldDragRef.current.originX + dx * scaleX,
                        y: worldDragRef.current.originY + dy * scaleY,
                      },
                      worldZoom,
                      WORLD_W,
                      WORLD_H
                    )
                  );
                }}
                onPointerUp={() => {
                  worldDragRef.current.dragging = false;
                }}
                onPointerLeave={() => {
                  worldDragRef.current.dragging = false;
                }}
                className={`w-full h-auto block select-none ${
                  worldZoom > 1 ? 'cursor-grab active:cursor-grabbing touch-none' : 'touch-pan-y'
                }`}
              >
                {layer === 'hemisphere' && worldGeo.equatorPath && (
                  <path
                    d={worldGeo.equatorPath}
                    fill="none"
                    stroke="#171513"
                    strokeWidth={1.5 / worldZoom}
                    strokeDasharray={`${6 / worldZoom} ${4 / worldZoom}`}
                  />
                )}

                {worldGeo.features.map((feat) => {
                  const isCataloged = Boolean(feat.country);
                  const isHovered =
                    hoveredCountry && feat.country?.code === hoveredCountry.code;
                  return (
                    <path
                      key={feat.key}
                      d={feat.d}
                      fill={getCountryFill(feat.isoNum, feat.country)}
                      stroke="#171513"
                      strokeWidth={(isHovered ? 1.6 : isCataloged ? 0.85 : 0.4) / worldZoom}
                      opacity={isHovered ? 0.88 : 1}
                      className={isCataloged ? 'cursor-pointer transition-opacity' : ''}
                      onMouseEnter={() => {
                        setHoveredCountry(feat.country ?? null);
                        setHoveredName(feat.name);
                      }}
                      onMouseLeave={() => {
                        setHoveredCountry(null);
                        setHoveredName(null);
                      }}
                      onClick={() => {
                        if (worldDragRef.current.moved) return;
                        if (feat.country) {
                          onOpenCountry(feat.country.code);
                        } else {
                          setHoveredCountry(null);
                          setHoveredName(feat.name);
                        }
                      }}
                    />
                  );
                })}

                {/* Microstates & small islands markers (SG, FO, CW, RE, GU) */}
                {worldGeo.microMarkers.map((m) => {
                  const isHovered = hoveredCountry?.code === m.code;
                  const r = (isHovered ? 6 : 4.5) / worldZoom;
                  return (
                    <g
                      key={m.code}
                      className="cursor-pointer"
                      onMouseEnter={() => {
                        setHoveredCountry(m.country);
                        setHoveredName(m.country.name);
                      }}
                      onMouseLeave={() => {
                        setHoveredCountry(null);
                        setHoveredName(null);
                      }}
                      onClick={() => {
                        if (worldDragRef.current.moved) return;
                        onOpenCountry(m.code);
                      }}
                    >
                      <circle
                        cx={m.x}
                        cy={m.y}
                        r={r}
                        fill={getCountryFill(m.country.isoNumeric, m.country)}
                        stroke="#171513"
                        strokeWidth={1.3 / worldZoom}
                      />
                    </g>
                  );
                })}
              </svg>
            </div>

            {/* Dynamic Legend */}
            <div className="px-4 py-3 bg-[#FAF7F0] border-t-2 border-[#171513] flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-mono">
              <span className="font-bold uppercase text-[#6E675B]">LEGENDA:</span>
              {layer === 'catalog' && (
                <>
                  <LegendItem color="#0B5D3B" label="Catalogado no GeoGuia (clique abre guia)" />
                  <LegendItem color="#E5DEC9" label="Ainda não catalogado" />
                </>
              )}
              {layer === 'driving' && (
                <>
                  <LegendItem color="#C82323" label="Mão Esquerda (Catalogados)" />
                  <LegendItem color="#E28787" label="Mão Esquerda (Outros países)" />
                  <LegendItem color="#0B5D3B" label="Mão Direita (Catalogados)" />
                </>
              )}
              {layer === 'roadLines' && (
                <>
                  <LegendItem color="#F4C430" label="Borda Amarela (África Austral, IE, IL, OM, QA, AE)" />
                  <LegendItem color="#D97706" label="Centro Amarelo (Américas, Caribe, NO, KR, TW, TH, KH, PH, VN, KE)" />
                  <LegendItem color="#1D4ED8" label="Borda Branca Padrão" />
                  <LegendItem color="#0B5D3B" label="Borda Branca Tracejada (SE, FR, NL, DK)" />
                </>
              )}
              {layer === 'hemisphere' && (
                <>
                  <LegendItem color="#C82323" label="Hemisfério Norte (Sol ao Sul)" />
                  <LegendItem color="#1D4ED8" label="Hemisfério Sul (Sol ao Norte)" />
                  <span className="text-[#171513]">--- Linha do Equador</span>
                </>
              )}
              {layer === 'script' && (
                <>
                  <LegendItem color="#0B5D3B" label="Latino" />
                  <LegendItem color="#C82323" label="Cirílico (RU, UA, BG, RS, MK, MN, KZ, KG)" />
                  <LegendItem color="#0D9488" label="Árabe / Hebraico (TN, IL, JO, AE, OM, QA)" />
                  <LegendItem color="#EA580C" label="Índico / Tibetano (IN, BD, LK, BT)" />
                  <LegendItem color="#7C3AED" label="Grego (GR)" />
                  <LegendItem color="#1D4ED8" label="Leste Asiático (JP, KR, TW)" />
                  <LegendItem color="#D97706" label="Tailandês / Khmer (TH, KH)" />
                </>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ==================== SUB-ABA 2: BRAZIL DDD & REGION GUESSING ==================== */}
      {internalSubTab === 'brazil' && (
        <div className="space-y-5">
          {/* Toolbar */}
          <div className="bg-[#FAF7F0] border-2 border-[#171513] p-3.5 flex flex-col lg:flex-row gap-3 lg:items-center justify-between">
            <div className="relative flex-1 max-w-md">
              <Search className="w-4 h-4 text-[#6E675B] absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={dddSearch}
                onChange={(e) => setDddSearch(e.target.value)}
                placeholder="Digite um DDD (ex.: 47, 85, 31) ou Estado (ex.: Para, Bahia, PR)..."
                className="w-full pl-9 pr-3 py-2 bg-[#F3EFE6] border border-[#171513]/40 text-sm text-[#171513] placeholder:text-[#787166] focus:outline-none focus:border-[#171513]"
              />
            </div>

            <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
              <span className="text-[#6E675B] font-bold uppercase">COLORAÇÃO:</span>
              <button
                onClick={() => setBrazilMode('region')}
                className={`px-3 py-1.5 border border-[#171513] font-bold uppercase cursor-pointer ${
                  brazilMode === 'region'
                    ? 'bg-[#171513] text-[#FAF7F0]'
                    : 'bg-[#F3EFE6] text-[#171513]'
                }`}
              >
                Por Região
              </button>
              <button
                onClick={() => setBrazilMode('biome')}
                className={`px-3 py-1.5 border border-[#171513] font-bold uppercase cursor-pointer ${
                  brazilMode === 'biome'
                    ? 'bg-[#171513] text-[#FAF7F0]'
                    : 'bg-[#F3EFE6] text-[#171513]'
                }`}
              >
                Por Bioma / Solo
              </button>
            </div>
          </div>

          {/* 2-Column Brazil Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Left: Interactive Brazil SVG Map with Zoom & Pan */}
            <div className="lg:col-span-7 bg-[#FAF7F0] border-2 border-[#171513] shadow-[5px_5px_0px_#171513] p-4">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#171513]/20 pb-2.5 mb-3">
                <span className="font-mono text-xs font-bold uppercase text-[#171513]">
                  CLIQUE EM UMA UF (ZOOM ATÉ 4x PARA DF/SE/AL/RJ)
                </span>
                <div className="flex items-center gap-1 font-mono text-xs">
                  <button
                    onClick={() => applyBrZoom(brZoom - 0.5)}
                    disabled={brZoom <= MIN_ZOOM}
                    className="p-1 border border-[#171513] bg-[#F3EFE6] hover:bg-[#EAE3D2] disabled:opacity-40 cursor-pointer"
                    title="Diminuir zoom"
                  >
                    <Minus className="w-3 h-3" />
                  </button>
                  <span className="px-2 py-0.5 bg-[#171513] text-[#F4C430] font-bold min-w-[46px] text-center">
                    {brZoom.toFixed(1)}x
                  </span>
                  <button
                    onClick={() => applyBrZoom(brZoom + 0.5)}
                    disabled={brZoom >= MAX_ZOOM}
                    className="p-1 border border-[#171513] bg-[#F3EFE6] hover:bg-[#EAE3D2] disabled:opacity-40 cursor-pointer"
                    title="Aumentar zoom"
                  >
                    <Plus className="w-3 h-3" />
                  </button>
                  {brZoom > 1 && (
                    <button
                      onClick={() => {
                        setBrZoom(1);
                        setBrPan({ x: 0, y: 0 });
                      }}
                      className="p-1 border border-[#171513] bg-[#FAF7F0] hover:bg-[#F4C430] cursor-pointer"
                      title="Resetar zoom"
                    >
                      <RotateCcw className="w-3 h-3" />
                    </button>
                  )}
                </div>
              </div>

              <svg
                ref={brSvgRef}
                viewBox={getBrViewBox()}
                onWheel={(e) => {
                  e.preventDefault();
                  const factor = e.deltaY < 0 ? 1.25 : 0.8;
                  applyBrZoom(brZoom * factor);
                }}
                onPointerDown={(e) => {
                  if (brZoom <= 1) return;
                  brDragRef.current = {
                    dragging: true,
                    startX: e.clientX,
                    startY: e.clientY,
                    originX: brPan.x,
                    originY: brPan.y,
                    moved: false,
                  };
                }}
                onPointerMove={(e) => {
                  if (!brDragRef.current.dragging || !brSvgRef.current) return;
                  const rect = brSvgRef.current.getBoundingClientRect();
                  const scaleX = brBase.w / rect.width;
                  const scaleY = brBase.h / rect.height;
                  const dx = e.clientX - brDragRef.current.startX;
                  const dy = e.clientY - brDragRef.current.startY;
                  if (Math.abs(dx) > 4 || Math.abs(dy) > 4) {
                    brDragRef.current.moved = true;
                  }
                  setBrPan(
                    clampPan(
                      {
                        x: brDragRef.current.originX + dx * scaleX,
                        y: brDragRef.current.originY + dy * scaleY,
                      },
                      brZoom,
                      brBase.w,
                      brBase.h
                    )
                  );
                }}
                onPointerUp={() => {
                  brDragRef.current.dragging = false;
                }}
                onPointerLeave={() => {
                  brDragRef.current.dragging = false;
                }}
                className={`w-full max-h-[420px] sm:max-h-[500px] mx-auto block select-none ${
                  brZoom > 1 ? 'cursor-grab active:cursor-grabbing touch-none' : 'touch-pan-y'
                }`}
              >
                {brazilMap.locations.map((loc) => {
                  const info = BRAZIL_STATES_BY_ID[loc.id];
                  const isSelected = loc.id === activeBrazilState.id;
                  const isDimmed =
                    matchingBrazilIds !== null && !matchingBrazilIds.has(loc.id);

                  const baseFill = info
                    ? brazilMode === 'region'
                      ? REGION_COLORS[info.region]
                      : BIOME_COLORS[info.biomeKey]
                    : '#E5DEC9';

                  return (
                    <path
                      key={loc.id}
                      d={loc.path}
                      fill={isSelected ? '#171513' : baseFill}
                      fillOpacity={isDimmed ? 0.2 : isSelected ? 1 : 0.82}
                      stroke={isSelected ? '#F4C430' : '#FAF7F0'}
                      strokeWidth={(isSelected ? 2.2 : 1.1) / brZoom}
                      className="cursor-pointer transition-all hover:fill-opacity-100"
                      onClick={() => {
                        if (brDragRef.current.moved) return;
                        setSelectedUf(loc.id);
                      }}
                    >
                      <title>
                        {info ? `${info.name} (${info.uf}) — DDD ${info.ddds.join(', ')}` : loc.name}
                      </title>
                    </path>
                  );
                })}
              </svg>

              {/* Legend */}
              <div className="mt-3 pt-3 border-t border-[#171513]/20 flex flex-wrap gap-3 text-[11px] font-mono">
                {brazilMode === 'region'
                  ? (Object.keys(REGION_COLORS) as BrazilRegion[]).map((reg) => (
                      <LegendItem key={reg} color={REGION_COLORS[reg]} label={reg} />
                    ))
                  : [
                      { key: 'amazonia', label: 'Amazônia' },
                      { key: 'caatinga', label: 'Caatinga' },
                      { key: 'cerrado', label: 'Cerrado' },
                      { key: 'mata-atlantica', label: 'Mata Atlântica' },
                      { key: 'pampa', label: 'Pampa' },
                    ].map((b) => (
                      <LegendItem
                        key={b.key}
                        color={BIOME_COLORS[b.key as BrazilBiomeKey]}
                        label={b.label}
                      />
                    ))}
              </div>
            </div>

            {/* Right: State Technical Dossier */}
            <div className="lg:col-span-5 space-y-4">
              <div className="bg-[#FAF7F0] border-2 border-[#171513] shadow-[5px_5px_0px_#171513]">
                <div className="p-5 bg-[#171513] text-[#FAF7F0] flex items-center justify-between">
                  <div>
                    <div className="font-mono text-[11px] uppercase tracking-wider text-[#F4C430]">
                      REGIÃO {activeBrazilState.region.toUpperCase()}
                    </div>
                    <h2 className="font-display text-2xl font-bold mt-0.5">
                      {activeBrazilState.name} ({activeBrazilState.uf})
                    </h2>
                  </div>
                  <span className="font-mono text-2xl font-bold px-3 py-1 bg-[#F4C430] text-[#171513]">
                    {activeBrazilState.uf}
                  </span>
                </div>

                <div className="p-5 space-y-4">
                  {/* DDD Badges */}
                  <div>
                    <span className="font-mono text-[11px] font-bold uppercase text-[#6E675B] block mb-2">
                      CÓDIGOS DDD DO ESTADO
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {activeBrazilState.ddds.map((ddd) => (
                        <span
                          key={ddd}
                          className="font-mono text-base font-bold px-3 py-1 bg-[#0B5D3B] text-white border border-[#171513]"
                        >
                          ({ddd})
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Biome & Soil */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t border-[#171513]/20">
                    <div className="bg-[#F3EFE6] border border-[#171513]/30 p-3">
                      <span className="font-mono text-[10px] uppercase text-[#6E675B] block">
                        Bioma predominante
                      </span>
                      <span className="text-sm font-bold text-[#171513]">
                        {activeBrazilState.biome}
                      </span>
                    </div>
                    <div className="bg-[#F3EFE6] border border-[#171513]/30 p-3">
                      <span className="font-mono text-[10px] uppercase text-[#6E675B] block">
                        Cor típica do solo
                      </span>
                      <span className="text-sm font-bold text-[#171513]">
                        {activeBrazilState.soilColor}
                      </span>
                    </div>
                  </div>

                  {/* Region Guessing Tips */}
                  <div className="space-y-2 pt-2 border-t border-[#171513]/20">
                    <span className="font-mono text-[11px] font-bold uppercase text-[#0B5D3B] block">
                      PISTAS DE REGION GUESSING
                    </span>
                    <ul className="space-y-2">
                      {activeBrazilState.tips.map((tip, i) => (
                        <li
                          key={i}
                          className="text-sm text-[#2E2A25] bg-[#F4C430]/25 border-l-3 border-[#171513] px-3 py-2 leading-snug"
                        >
                          {tip}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    onClick={() => onOpenCountry('BR')}
                    className="w-full py-2.5 bg-[#F3EFE6] border-2 border-[#171513] hover:bg-[#F4C430] font-mono text-xs font-bold uppercase flex items-center justify-center gap-2 transition cursor-pointer"
                  >
                    Abrir Guia Geral do Brasil
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Quick UF chips */}
              <div className="bg-[#FAF7F0] border-2 border-[#171513] p-4">
                <span className="font-mono text-[10px] font-bold uppercase text-[#6E675B] block mb-2">
                  ACESSO RÁPIDO POR UF
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {BRAZIL_STATES.map((st) => {
                    const active = st.id === activeBrazilState.id;
                    const match =
                      matchingBrazilIds === null || matchingBrazilIds.has(st.id);
                    return (
                      <button
                        key={st.id}
                        onClick={() => setSelectedUf(st.id)}
                        className={`font-mono text-[11px] font-bold px-2 py-1 border border-[#171513] cursor-pointer transition ${
                          active
                            ? 'bg-[#171513] text-[#F4C430]'
                            : match
                              ? 'bg-[#F3EFE6] text-[#171513] hover:bg-[#EAE3D2]'
                              : 'bg-[#F3EFE6] text-[#8C8372] opacity-35'
                        }`}
                      >
                        {st.uf}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

const LegendItem: React.FC<{ color: string; label: string }> = ({ color, label }) => (
  <span className="inline-flex items-center gap-1.5 text-[#171513]">
    <span
      className="w-3 h-3 border border-[#171513] inline-block shrink-0"
      style={{ backgroundColor: color }}
    />
    <span>{label}</span>
  </span>
);
