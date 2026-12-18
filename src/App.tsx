import React, { Suspense, lazy, useEffect, useState } from 'react';
import { Search } from 'lucide-react';
import { CLUE_CATEGORIES, ClueCategory, CountryCode } from './types/geo';
import { COUNTRIES_BY_CODE } from './data/countries';
import { DUELS } from './data/duels';
import { BRAZIL_STATES_BY_ID } from './data/brazilStates';
import { DuelsView } from './components/DuelsView';
import { CatalogSubTab, CatalogView } from './components/CatalogView';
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
  const catalogSub: CatalogSubTab =
    params.get('sub') === 'vegetation' ? 'vegetation' : 'clues';
  const uf = params.get('uf') || null;
  const ddd = params.get('ddd') || null;
  const cat = (params.get('cat') as ClueCategory | null) || 'roadLines';
  const char = params.get('char') || null;
  const duelFilter = params.get('filtro') || null;

  return { tab, duel, duelFilter, countryCode, sub, catalogSub, uf, ddd, cat, char };
}

export function App() {
  const initial = readInitialUrlState();
  const [activeTab, setActiveTab] = useState<Tab>(initial.tab);
  const [selectedDuelId, setSelectedDuelId] = useState<string>(initial.duel);
  const [duelFilter, setDuelFilter] = useState<string | null>(initial.duelFilter);
  const [selectedCountryCode, setSelectedCountryCode] = useState<CountryCode | null>(
    initial.countryCode
  );
  const [catalogCategory, setCatalogCategory] = useState<ClueCategory>(initial.cat);
  const [catalogSubTab, setCatalogSubTab] = useState<CatalogSubTab>(initial.catalogSub);
  const [mapsSubTab, setMapsSubTab] = useState<MapsSubTab>(initial.sub);
  const [selectedBrazilUf, setSelectedBrazilUf] = useState<string | null>(initial.uf);
  const [selectedBrazilDdd, setSelectedBrazilDdd] = useState<string | null>(initial.ddd);
  const [selectedScriptChar, setSelectedScriptChar] = useState<string | null>(initial.char);
  const [searchOpen, setSearchOpen] = useState(false);

  // Sync URL query params so any duel, country, or Brazil state link is shareable
  useEffect(() => {
    const params = new URLSearchParams();
    if (activeTab !== 'home') params.set('tab', activeTab);
    if (activeTab === 'duels') {
      if (selectedDuelId) params.set('duel', selectedDuelId);
      if (duelFilter && duelFilter !== 'Todos') params.set('filtro', duelFilter);
    }
    if (activeTab === 'countries' && selectedCountryCode) params.set('pais', selectedCountryCode);
    if (activeTab === 'maps') {
      params.set('sub', mapsSubTab);
      if (mapsSubTab === 'brazil' && selectedBrazilUf) params.set('uf', selectedBrazilUf);
      if (mapsSubTab === 'brazil' && selectedBrazilDdd) params.set('ddd', selectedBrazilDdd);
    }
    if (activeTab === 'catalog') {
      if (catalogSubTab === 'vegetation') params.set('sub', 'vegetation');
      else params.set('cat', catalogCategory);
    }
    if (activeTab === 'scripts' && selectedScriptChar) params.set('char', selectedScriptChar);

    const qs = params.toString();
    const nextUrl = qs ? `${window.location.pathname}?${qs}` : window.location.pathname;
    window.history.replaceState(null, '', nextUrl);

    // Dynamic SEO: unique <title>, meta description & canonical URL for every view
    const baseCanonical = 'https://geoguia.kaversgames.com.br';
    const canonicalHref = qs ? `${baseCanonical}/?${qs}` : `${baseCanonical}/`;

    let pageTitle =
      'GeoGuia BR — Guia de GeoGuessr em Português, Duelos, Mapas e DDDs | KaversGames';
    let pageDesc =
      'Guia completo de GeoGuessr em português: 30 duelos de países parecidos, 95 países com dicas e metas, mapa e quiz dos 67 DDDs do Brasil e duelos de vegetação.';

    if (activeTab === 'countries') {
      if (selectedCountryCode && COUNTRIES_BY_CODE[selectedCountryCode]) {
        const c = COUNTRIES_BY_CODE[selectedCountryCode];
        pageTitle = `Dicas de ${c.name} no GeoGuessr — Placas, Postes e Meta | GeoGuia BR`;
        pageDesc = `Como identificar ${c.name} (${c.domain}) no GeoGuessr: ${c.goldenTip}`;
      } else {
        pageTitle = 'Guias de 95 Países no GeoGuessr em Português | GeoGuia BR';
        pageDesc =
          'Fichas completas em português para 95 países do GeoGuessr: placas, linhas de estrada, bollards, postes, idiomas e Google Car.';
      }
    } else if (activeTab === 'duels') {
      const currentDuel = DUELS.find((d) => d.id === selectedDuelId);
      if (duelFilter === 'Ilhas' && !params.get('duel')) {
        pageTitle = 'Duelos nas Ilhas no GeoGuessr — Mediterrâneo, Atlântico e Índico | GeoGuia BR';
        pageDesc =
          'Aprenda a diferenciar ilhas e territórios no GeoGuessr em segundos usando mão de direção, Google Car, vegetação e placas.';
      } else if (currentDuel) {
        pageTitle = `${currentDuel.title} no GeoGuessr — Como Diferenciar | GeoGuia BR`;
        pageDesc = `${currentDuel.quickRule}`;
      }
    } else if (activeTab === 'maps') {
      if (mapsSubTab === 'brazil') {
        const st = selectedBrazilUf ? BRAZIL_STATES_BY_ID[selectedBrazilUf.toLowerCase()] : null;
        if (st) {
          pageTitle = `DDD ${st.ddds.join(', ')} — ${st.name} (${st.uf}) no GeoGuessr | GeoGuia BR`;
          pageDesc = `Dicas de Region Guessing para ${st.name} (${st.uf}): DDDs ${st.ddds.join(', ')}, bioma ${st.biome}, solo e pistas visuais.`;
        } else {
          pageTitle = 'Mapa dos 67 DDDs do Brasil & Quiz para GeoGuessr | GeoGuia BR';
          pageDesc =
            'Mapa interativo e quiz dos 67 códigos DDD do Brasil (famílias 1x a 9x), sub-regiões, cidades-polo, solos e biomas por estado.';
        }
      } else {
        pageTitle = 'Mapa-Múndi Interativo de Metas para GeoGuessr | GeoGuia BR';
        pageDesc =
          'Explore no mapa-múndi mão de direção, linhas de estrada, hemisférios e alfabetos dos países do GeoGuessr.';
      }
    } else if (activeTab === 'catalog') {
      if (catalogSubTab === 'vegetation') {
        pageTitle = 'Duelos de Vegetação e Biomas no GeoGuessr (Mundo e Brasil) | GeoGuia BR';
        pageDesc =
          'Compare florestas boreais (Canadá × Finlândia × Áustria), trópicos, savanas, Mediterrâneo e 16 espécies diagnósticas com fotos reais.';
      } else {
        const catMeta = CLUE_CATEGORIES.find((c) => c.id === catalogCategory);
        pageTitle = `${catMeta ? catMeta.label : 'Catálogo Visual'} no GeoGuessr | GeoGuia BR`;
        pageDesc = catMeta
          ? `${catMeta.description} Compare lado a lado os 95 países no GeoGuia BR.`
          : pageDesc;
      }
    } else if (activeTab === 'scripts') {
      pageTitle = 'Identificador de Idiomas, Letras e Alfabetos no GeoGuessr | GeoGuia BR';
      pageDesc =
        'Descubra o país em segundos por letras exclusivas (ø, ř, ł, ї, ħ), palavras de rua e alfabetos asiáticos, cirílico, árabe e grego.';
    }

    document.title = pageTitle;
    const descEl = document.querySelector('meta[name="description"]');
    if (descEl) descEl.setAttribute('content', pageDesc);
    const canonEl = document.querySelector('link[rel="canonical"]');
    if (canonEl) canonEl.setAttribute('href', canonicalHref);
  }, [
    activeTab,
    selectedDuelId,
    duelFilter,
    selectedCountryCode,
    mapsSubTab,
    selectedBrazilUf,
    selectedBrazilDdd,
    catalogCategory,
    catalogSubTab,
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

  const openDuel = (duelId: string, filter?: string) => {
    setSelectedDuelId(duelId);
    if (filter) setDuelFilter(filter);
    setActiveTab('duels');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openCategory = (cat: ClueCategory) => {
    setCatalogCategory(cat);
    setCatalogSubTab('clues');
    setActiveTab('catalog');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openVegetation = () => {
    setCatalogSubTab('vegetation');
    setActiveTab('catalog');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openBrazilState = (ufId: string, dddCode?: string) => {
    setSelectedBrazilUf(ufId);
    setSelectedBrazilDdd(dddCode || null);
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
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-8 flex items-center justify-between gap-2">
          <a
            href="https://kaversgames.com.br"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#F4C430] hover:underline font-bold inline-flex items-center gap-1 truncate"
          >
            UM PROJETO KAVERSGAMES.COM.BR ↗
          </a>
          <span className="hidden sm:inline text-[#C9C1B2]">
            ED. 07 — 30 DUELOS / 95 PAÍSES / 67 DDDs / VEGETAÇÃO
          </span>
        </div>
      </div>

      {/* Masthead & Navigation */}
      <header className="sticky top-0 z-40 bg-[#FAF7F0]/95 backdrop-blur-sm border-b-2 border-[#171513]">
        <div className="max-w-7xl mx-auto px-3 sm:px-6">
          <div className="h-14 sm:h-16 flex items-center justify-between gap-2 sm:gap-3">
            {/* Brand — Official Logo */}
            <button
              onClick={() => {
                setActiveTab('home');
                setSelectedCountryCode(null);
              }}
              className="flex items-center gap-2.5 text-left cursor-pointer group shrink-0"
              aria-label="GeoGuia BR — Início"
            >
              <img
                src="/logo.png"
                alt="GeoGuia BR"
                className="h-[52px] sm:h-[60px] w-auto object-contain transition-transform group-hover:scale-[1.03]"
              />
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
              className="flex items-center gap-2 px-3 py-1.5 bg-[#F3EFE6] border border-[#171513] hover:bg-[#F4C430] text-[#171513] text-xs font-mono transition-colors cursor-pointer shadow-[2px_2px_0px_#171513] active:translate-x-[1px] active:translate-y-[1px] active:shadow-none shrink-0"
            >
              <Search className="w-3.5 h-3.5" />
              <span>BUSCAR</span>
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
            onGoDuels={(duelId, filter) => {
              if (duelId) setSelectedDuelId(duelId);
              if (filter) setDuelFilter(filter);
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
            onGoCatalog={(subTab) => {
              setCatalogSubTab(subTab || 'clues');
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
            initialFilter={duelFilter}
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
              initialDdd={selectedBrazilDdd}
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
            subTab={catalogSubTab}
            onSubTabChange={setCatalogSubTab}
            onOpenCountry={openCountry}
            onOpenDuel={openDuel}
            onOpenBrazilMap={() => {
              setMapsSubTab('brazil');
              setActiveTab('maps');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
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
          <span>GEOGUIA BR • 30 DUELOS • 95 PAÍSES • 67 DDDs • VEGETAÇÃO</span>
          <a
            href="https://kaversgames.com.br"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#0B5D3B] font-bold hover:underline"
          >
            UM PROJETO KAVERSGAMES • VISITE KAVERSGAMES.COM.BR ↗
          </a>
        </div>
      </footer>

      <GlobalSearchModal
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        onSelectCountry={openCountry}
        onSelectDuel={openDuel}
        onSelectCategory={openCategory}
        onSelectVegetation={openVegetation}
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
