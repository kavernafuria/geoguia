import React, { Suspense, lazy, useEffect, useState } from 'react';
import { Search } from 'lucide-react';
import { ClueCategory, CountryCode } from './types/geo';
import { COUNTRIES_BY_CODE } from './data/countries';
import { DuelsView } from './components/DuelsView';
import { CatalogView } from './components/CatalogView';
import { CountriesView } from './components/CountriesView';
import { ScriptsView } from './components/ScriptsView';
import { HomeView } from './components/HomeView';
import { GlobalSearchModal } from './components/GlobalSearchModal';
import type { MapsSubTab } from './components/MapsView';

const MapsView = lazy(() =>
  import('./components/MapsView').then((mod) => ({ default: mod.MapsView }))
);

type Tab = 'home' | 'duels' | 'maps' | 'scripts' | 'catalog' | 'countries';

function readInitialUrlState() {
  const params = new URLSearchParams(window.location.search);
  const tabParam = params.get('tab') as Tab | null;
  const validTabs: Tab[] = ['home', 'duels', 'maps', 'scripts', 'catalog', 'countries'];
  const tab: Tab = tabParam && validTabs.includes(tabParam) ? tabParam : 'home';

  const duel = params.get('duel') || 'sul-mao-inglesa';
  const paisParam = params.get('pais')?.toUpperCase() as CountryCode | undefined;
  const countryCode = paisParam && COUNTRIES_BY_CODE[paisParam] ? paisParam : null;
  const sub: MapsSubTab = params.get('sub') === 'brazil' ? 'brazil' : 'world';
  const uf = params.get('uf') || null;
  const cat = (params.get('cat') as ClueCategory | null) || 'roadLines';
  const char = params.get('char') || null;

  return { tab, duel, countryCode, sub, uf, cat, char };
}

export function App() {
  const initial = readInitialUrlState();
  const [activeTab, setActiveTab] = useState<Tab>(initial.tab);
  const [selectedDuelId, setSelectedDuelId] = useState<string>(initial.duel);
  const [selectedCountryCode, setSelectedCountryCode] = useState<CountryCode | null>(
    initial.countryCode
  );
  const [catalogCategory, setCatalogCategory] = useState<ClueCategory>(initial.cat);
  const [mapsSubTab, setMapsSubTab] = useState<MapsSubTab>(initial.sub);
  const [selectedBrazilUf, setSelectedBrazilUf] = useState<string | null>(initial.uf);
  const [selectedScriptChar, setSelectedScriptChar] = useState<string | null>(initial.char);
  const [searchOpen, setSearchOpen] = useState(false);

  // Sync URL query params so any duel, country, or Brazil state link is shareable
  useEffect(() => {
    const params = new URLSearchParams();
    if (activeTab !== 'home') params.set('tab', activeTab);
    if (activeTab === 'duels' && selectedDuelId) params.set('duel', selectedDuelId);
    if (activeTab === 'countries' && selectedCountryCode) params.set('pais', selectedCountryCode);
    if (activeTab === 'maps') {
      params.set('sub', mapsSubTab);
      if (mapsSubTab === 'brazil' && selectedBrazilUf) params.set('uf', selectedBrazilUf);
    }
    if (activeTab === 'catalog') params.set('cat', catalogCategory);
    if (activeTab === 'scripts' && selectedScriptChar) params.set('char', selectedScriptChar);

    const qs = params.toString();
    const nextUrl = qs ? `${window.location.pathname}?${qs}` : window.location.pathname;
    window.history.replaceState(null, '', nextUrl);
  }, [
    activeTab,
    selectedDuelId,
    selectedCountryCode,
    mapsSubTab,
    selectedBrazilUf,
    catalogCategory,
    selectedScriptChar,
  ]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const openCountry = (code: CountryCode) => {
    setSelectedCountryCode(code);
    setActiveTab('countries');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openDuel = (duelId: string) => {
    setSelectedDuelId(duelId);
    setActiveTab('duels');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openCategory = (cat: ClueCategory) => {
    setCatalogCategory(cat);
    setActiveTab('catalog');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openBrazilState = (ufId: string) => {
    setSelectedBrazilUf(ufId);
    setMapsSubTab('brazil');
    setActiveTab('maps');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openScriptChar = (charId: string) => {
    setSelectedScriptChar(charId);
    setActiveTab('scripts');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col text-[#171513]">
      {/* Editorial Top Strip */}
      <div className="bg-[#171513] text-[#F3EFE6] text-[11px] font-mono tracking-wider uppercase">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-8 flex items-center justify-between">
          <span>ATLAS DE CAMPO • GEOGUESSR PT-BR</span>
          <span className="hidden sm:inline text-[#C9C1B2]">
            ED. 05 — 27 DUELOS / 93 PAÍSES / 27 UFs DO BRASIL
          </span>
        </div>
      </div>

      {/* Masthead & Navigation */}
      <header className="sticky top-0 z-40 bg-[#FAF7F0]/95 backdrop-blur-sm border-b-2 border-[#171513]">
        <div className="max-w-7xl mx-auto px-3 sm:px-6">
          <div className="h-14 sm:h-16 flex items-center justify-between gap-2 sm:gap-3">
            {/* Brand — Highway Shield Style */}
            <button
              onClick={() => {
                setActiveTab('home');
                setSelectedCountryCode(null);
              }}
              className="flex items-center gap-2.5 sm:gap-3 text-left cursor-pointer group shrink-0"
            >
              <div className="px-2 py-1 bg-[#0B5D3B] text-white border-2 border-[#171513] font-mono font-bold text-xs leading-none tracking-tight shadow-[2px_2px_0px_#171513] group-hover:translate-x-[1px] group-hover:translate-y-[1px] group-hover:shadow-none transition-all">
                GEO
              </div>
              <div>
                <div className="font-display font-bold text-lg sm:text-xl tracking-tight leading-none text-[#171513]">
                  GeoGuia<span className="text-[#0B5D3B]">.br</span>
                </div>
                <div className="text-[11px] font-mono text-[#6E675B] hidden lg:block mt-0.5">
                  MANUAL RODOVIÁRIO DE REFERÊNCIA RÁPIDA
                </div>
              </div>
            </button>

            {/* Desktop Index Tabs */}
            <nav className="hidden md:flex items-center h-full">
              <IndexTab
                num="00"
                label="Início"
                active={activeTab === 'home'}
                onClick={() => setActiveTab('home')}
              />
              <IndexTab
                num="01"
                label="Duelos"
                active={activeTab === 'duels'}
                onClick={() => setActiveTab('duels')}
              />
              <IndexTab
                num="02"
                label="Mapas"
                active={activeTab === 'maps'}
                onClick={() => setActiveTab('maps')}
              />
              <IndexTab
                num="03"
                label="Idiomas"
                active={activeTab === 'scripts'}
                onClick={() => setActiveTab('scripts')}
              />
              <IndexTab
                num="04"
                label="Catálogo"
                active={activeTab === 'catalog'}
                onClick={() => setActiveTab('catalog')}
              />
              <IndexTab
                num="05"
                label="Guias"
                active={activeTab === 'countries'}
                onClick={() => {
                  setActiveTab('countries');
                  setSelectedCountryCode(null);
                }}
              />
            </nav>

            {/* Search Button */}
            <button
              onClick={() => setSearchOpen(true)}
              className="flex items-center gap-2 px-2.5 sm:px-3 py-1.5 bg-[#F3EFE6] border border-[#171513] hover:bg-[#F4C430] text-[#171513] text-xs font-mono transition-colors cursor-pointer shadow-[2px_2px_0px_#171513] active:translate-x-[1px] active:translate-y-[1px] active:shadow-none shrink-0"
            >
              <Search className="w-3.5 h-3.5" />
              <span>BUSCAR</span>
              <kbd className="hidden sm:inline-block text-[10px] px-1 bg-[#FAF7F0] border border-[#171513]/40">
                ⌘K
              </kbd>
            </button>
          </div>

          {/* Mobile 3x2 Index Grid — Zero hidden/cut-off tabs */}
          <nav className="grid grid-cols-3 md:hidden border-t border-[#171513]/25 -mx-3 bg-[#F3EFE6]">
            <MobileTab
              num="00"
              label="Início"
              active={activeTab === 'home'}
              onClick={() => setActiveTab('home')}
            />
            <MobileTab
              num="01"
              label="Duelos"
              active={activeTab === 'duels'}
              onClick={() => setActiveTab('duels')}
            />
            <MobileTab
              num="02"
              label="Mapas"
              active={activeTab === 'maps'}
              onClick={() => setActiveTab('maps')}
            />
            <MobileTab
              num="03"
              label="Idiomas"
              active={activeTab === 'scripts'}
              onClick={() => setActiveTab('scripts')}
            />
            <MobileTab
              num="04"
              label="Catálogo"
              active={activeTab === 'catalog'}
              onClick={() => setActiveTab('catalog')}
            />
            <MobileTab
              num="05"
              label="Guias"
              active={activeTab === 'countries'}
              onClick={() => {
                setActiveTab('countries');
                setSelectedCountryCode(null);
              }}
            />
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-3 sm:px-6 py-5 md:py-9">
        {activeTab === 'home' && (
          <HomeView
            onGoDuels={(duelId) => {
              if (duelId) setSelectedDuelId(duelId);
              setActiveTab('duels');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onGoMaps={(subTab) => {
              if (subTab) setMapsSubTab(subTab);
              setActiveTab('maps');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onGoScripts={() => {
              setActiveTab('scripts');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onGoCatalog={() => {
              setActiveTab('catalog');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onGoCountries={() => {
              setSelectedCountryCode(null);
              setActiveTab('countries');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        )}

        {activeTab === 'duels' && (
          <DuelsView
            selectedDuelId={selectedDuelId}
            onSelectDuel={setSelectedDuelId}
            onOpenCountry={openCountry}
          />
        )}

        {activeTab === 'maps' && (
          <Suspense
            fallback={
              <div className="bg-[#FAF7F0] border-2 border-[#171513] p-10 text-center font-mono text-xs text-[#5D574C]">
                CARREGANDO MÓDULO CARTOGRÁFICO...
              </div>
            }
          >
            <MapsView
              subTab={mapsSubTab}
              onSubTabChange={setMapsSubTab}
              initialBrazilUf={selectedBrazilUf}
              onOpenCountry={openCountry}
            />
          </Suspense>
        )}

        {activeTab === 'scripts' && (
          <ScriptsView
            initialChar={selectedScriptChar}
            onOpenCountry={openCountry}
            onOpenDuel={openDuel}
          />
        )}

        {activeTab === 'catalog' && (
          <CatalogView
            key={catalogCategory}
            initialCategory={catalogCategory}
            onOpenCountry={openCountry}
          />
        )}

        {activeTab === 'countries' && (
          <CountriesView
            selectedCountryCode={selectedCountryCode}
            onSelectCountry={setSelectedCountryCode}
            onOpenDuel={openDuel}
          />
        )}
      </main>

      {/* Editorial Footer */}
      <footer className="border-t-2 border-[#171513] bg-[#FAF7F0] py-5 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-xs font-mono text-[#5D574C]">
          <span>GEOGUIA BR • 27 DUELOS • 93 PAÍSES • 27 UFs DO BRASIL</span>
          <span>
            DADOS EM <code className="text-[#171513] font-semibold">src/data/countries.ts</code> &amp;{' '}
            <code className="text-[#171513] font-semibold">src/data/brazilStates.ts</code>
          </span>
        </div>
      </footer>

      <GlobalSearchModal
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        onSelectCountry={openCountry}
        onSelectDuel={openDuel}
        onSelectCategory={openCategory}
        onSelectBrazilState={openBrazilState}
        onSelectScriptChar={openScriptChar}
      />
    </div>
  );
}

const IndexTab: React.FC<{
  num: string;
  label: string;
  active: boolean;
  onClick: () => void;
}> = ({ num, label, active, onClick }) => (
  <button
    onClick={onClick}
    className={`h-full px-3.5 flex items-center gap-1.5 text-sm font-semibold border-b-4 whitespace-nowrap transition-colors cursor-pointer ${
      active
        ? 'border-[#0B5D3B] text-[#0B5D3B] bg-[#0B5D3B]/[0.05]'
        : 'border-transparent text-[#5D574C] hover:text-[#171513]'
    }`}
  >
    <span className="font-mono text-[10px] opacity-60">{num}</span>
    <span>{label}</span>
  </button>
);

const MobileTab: React.FC<{
  num: string;
  label: string;
  active: boolean;
  onClick: () => void;
}> = ({ num, label, active, onClick }) => (
  <button
    onClick={onClick}
    className={`py-2 px-2 flex items-center justify-center gap-1 text-xs font-semibold border-r border-b border-[#171513]/15 transition-colors cursor-pointer ${
      active
        ? 'bg-[#0B5D3B] text-white'
        : 'text-[#171513] hover:bg-[#EAE3D2]'
    }`}
  >
    <span className={`font-mono text-[9px] ${active ? 'text-[#F4C430]' : 'text-[#6E675B]'}`}>
      {num}
    </span>
    <span>{label}</span>
  </button>
);

export default App;
