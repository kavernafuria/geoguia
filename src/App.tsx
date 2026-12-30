import React, { Suspense, lazy, useEffect, useState } from 'react';
import { Search } from 'lucide-react';
import { CameraGenerationId, CLUE_CATEGORIES, ClueCategory, CountryCode } from './types/geo';
import { HomeView } from './components/HomeView';
import { trackPageView } from './utils/analytics';
import type { MapsSubTab } from './components/MapsView';
import type { CatalogSubTab } from './components/CatalogView';
import type { TrainingSubTab } from './components/TrainingView';

const DuelsView = lazy(() =>
  import('./components/DuelsView').then((mod) => ({ default: mod.DuelsView }))
);
const MapsView = lazy(() =>
  import('./components/MapsView').then((mod) => ({ default: mod.MapsView }))
);
const ScriptsView = lazy(() =>
  import('./components/ScriptsView').then((mod) => ({ default: mod.ScriptsView }))
);
const CatalogView = lazy(() =>
  import('./components/CatalogView').then((mod) => ({ default: mod.CatalogView }))
);
const CountriesView = lazy(() =>
  import('./components/CountriesView').then((mod) => ({ default: mod.CountriesView }))
);
const TrainingView = lazy(() =>
  import('./components/TrainingView').then((mod) => ({ default: mod.TrainingView }))
);
const GlobalSearchModal = lazy(() =>
  import('./components/GlobalSearchModal').then((mod) => ({ default: mod.GlobalSearchModal }))
);

type Tab = 'home' | 'duels' | 'maps' | 'scripts' | 'catalog' | 'countries' | 'training';

function readInitialUrlState() {
  const params = new URLSearchParams(window.location.search);
  const tabParam = params.get('tab') as Tab | null;
  const validTabs: Tab[] = ['home', 'duels', 'maps', 'scripts', 'catalog', 'countries', 'training'];
  const tab: Tab = tabParam && validTabs.includes(tabParam) ? tabParam : 'home';

  const duel = params.get('duel') || 'sul-mao-inglesa';
  const paisParam = params.get('pais')?.toUpperCase() as CountryCode | undefined;
  const countryCode = paisParam && /^[A-Z]{2}$/.test(paisParam) ? paisParam : null;
  const sub: MapsSubTab = params.get('sub') === 'brazil' ? 'brazil' : 'world';
  const catalogSub: CatalogSubTab =
    params.get('sub') === 'vegetation' ? 'vegetation' : 'clues';
  const trainingSub: TrainingSubTab =
    params.get('sub') === 'eliminator' ? 'eliminator' : 'quiz';
  const uf = params.get('uf') || null;
  const ddd = params.get('ddd') || null;
  const cat = (params.get('cat') as ClueCategory | null) || 'roadLines';
  const char = params.get('char') || null;
  const duelFilter = params.get('filtro') || null;

  return {
    tab,
    duel,
    duelFilter,
    countryCode,
    sub,
    catalogSub,
    trainingSub,
    uf,
    ddd,
    cat,
    char,
  };
}

const ModuleLoader: React.FC<{ label: string }> = ({ label }) => (
  <div className="bg-[#FAF7F0] border-2 border-[#171513] p-10 text-center font-mono text-xs text-[#5D574C]">
    CARREGANDO {label}...
  </div>
);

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
  const [trainingSubTab, setTrainingSubTab] = useState<TrainingSubTab>(initial.trainingSub);
  const [mapsSubTab, setMapsSubTab] = useState<MapsSubTab>(initial.sub);
  const [selectedMapGen, setSelectedMapGen] = useState<CameraGenerationId | 'all' | null>(null);
  const [selectedBrazilUf, setSelectedBrazilUf] = useState<string | null>(initial.uf);
  const [selectedBrazilDdd, setSelectedBrazilDdd] = useState<string | null>(initial.ddd);
  const [selectedScriptChar, setSelectedScriptChar] = useState<string | null>(initial.char);
  const [searchOpen, setSearchOpen] = useState(false);

  // Sync URL query params + Dynamic SEO without bloating the initial Home bundle
  useEffect(() => {
    let cancelled = false;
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
    if (activeTab === 'training') {
      params.set('sub', trainingSubTab);
    }
    if (activeTab === 'scripts' && selectedScriptChar) params.set('char', selectedScriptChar);

    const qs = params.toString();
    const nextUrl = qs ? `${window.location.pathname}?${qs}` : window.location.pathname;
    window.history.replaceState(null, '', nextUrl);

    const baseCanonical = 'https://geoguia.kaversgames.com.br';
    const canonicalHref = qs ? `${baseCanonical}/?${qs}` : `${baseCanonical}/`;

    const applySeo = (title: string, desc: string) => {
      if (cancelled) return;
      document.title = title;
      const descEl = document.querySelector('meta[name="description"]');
      if (descEl) descEl.setAttribute('content', desc);
      const canonEl = document.querySelector('link[rel="canonical"]');
      if (canonEl) canonEl.setAttribute('href', canonicalHref);
      trackPageView(nextUrl, title);
    };

    const defaultTitle =
      'GeoGuia BR — Guia de GeoGuessr em Português, Duelos, Mapas e DDDs | KaversGames';
    const defaultDesc =
      'Guia completo de GeoGuessr em português: 31 duelos de países parecidos, 98 países com dicas e metas, mapa e quiz dos 67 DDDs do Brasil e duelos de vegetação.';

    if (activeTab === 'home') {
      applySeo(defaultTitle, defaultDesc);
    } else if (activeTab === 'countries') {
      if (selectedCountryCode) {
        import('./data/countries').then(({ COUNTRIES_BY_CODE }) => {
          const c = COUNTRIES_BY_CODE[selectedCountryCode];
          if (c) {
            applySeo(
              `Dicas de ${c.name} no GeoGuessr — Placas, Postes e Meta | GeoGuia BR`,
              `Como identificar ${c.name} (${c.domain}) no GeoGuessr: ${c.goldenTip}`
            );
          }
        });
      } else {
        applySeo(
          'Guias de 98 Países no GeoGuessr em Português | GeoGuia BR',
          'Fichas completas em português para 98 países do GeoGuessr: placas, linhas de estrada, bollards, postes, idiomas e Google Car.'
        );
      }
    } else if (activeTab === 'duels') {
      import('./data/duels').then(({ DUELS }) => {
        const currentDuel = DUELS.find((d) => d.id === selectedDuelId);
        if (duelFilter === 'Ilhas' && !params.get('duel')) {
          applySeo(
            'Duelos nas Ilhas no GeoGuessr — Mediterrâneo, Atlântico e Índico | GeoGuia BR',
            'Aprenda a diferenciar ilhas e territórios no GeoGuessr em segundos usando mão de direção, Google Car, vegetação e placas.'
          );
        } else if (currentDuel) {
          applySeo(
            `${currentDuel.title} no GeoGuessr — Como Diferenciar | GeoGuia BR`,
            currentDuel.quickRule
          );
        }
      });
    } else if (activeTab === 'maps') {
      if (mapsSubTab === 'brazil') {
        if (selectedBrazilUf) {
          import('./data/brazilStates').then(({ BRAZIL_STATES_BY_ID }) => {
            const st = BRAZIL_STATES_BY_ID[selectedBrazilUf.toLowerCase()];
            if (st) {
              applySeo(
                `DDD ${st.ddds.join(', ')} — ${st.name} (${st.uf}) no GeoGuessr | GeoGuia BR`,
                `Dicas de Region Guessing para ${st.name} (${st.uf}): DDDs ${st.ddds.join(', ')}, bioma ${st.biome}, solo e pistas visuais.`
              );
            }
          });
        } else {
          applySeo(
            'Mapa dos 67 DDDs do Brasil & Quiz para GeoGuessr | GeoGuia BR',
            'Mapa interativo e quiz dos 67 códigos DDD do Brasil (famílias 1x a 9x), sub-regiões, cidades-polo, solos e biomas por estado.'
          );
        }
      } else {
        applySeo(
          'Mapa-Múndi Interativo de Metas para GeoGuessr | GeoGuia BR',
          'Explore no mapa-múndi mão de direção, linhas de estrada, hemisférios e alfabetos dos países do GeoGuessr.'
        );
      }
    } else if (activeTab === 'catalog') {
      if (catalogSubTab === 'vegetation') {
        applySeo(
          'Duelos de Vegetação e Biomas no GeoGuessr (Mundo e Brasil) | GeoGuia BR',
          'Compare florestas boreais (Canadá × Finlândia × Áustria), trópicos, savanas, Mediterrâneo e 16 espécies diagnósticas com fotos reais.'
        );
      } else {
        const catMeta = CLUE_CATEGORIES.find((c) => c.id === catalogCategory);
        applySeo(
          `${catMeta ? catMeta.label : 'Catálogo Visual'} no GeoGuessr | GeoGuia BR`,
          catMeta
            ? `${catMeta.description} Compare lado a lado os 98 países no GeoGuia BR.`
            : defaultDesc
        );
      }
    } else if (activeTab === 'training') {
      if (trainingSubTab === 'eliminator') {
        applySeo(
          'Eliminador Global de 98 Países no GeoGuessr (Treino No-Move) | GeoGuia BR',
          'Filtre os 98 países do GeoGuessr por sol, mão de direção, linhas de estrada, alfabeto e pistas para acertar rodadas No-Move.'
        );
      } else {
        applySeo(
          'Arena de Quizzes de GeoGuessr — Carros, Vegetação, Placas e DDDs | GeoGuia BR',
          'Treine metas de GeoGuessr com fotos reais de Google Car, vegetações, bollards, letras exclusivas, domínios e os 67 DDDs do Brasil.'
        );
      }
    } else if (activeTab === 'scripts') {
      applySeo(
        'Identificador de Idiomas, Letras e Alfabetos no GeoGuessr | GeoGuia BR',
        'Descubra o país em segundos por letras exclusivas (ø, ř, ł, ї, ħ), palavras de rua e alfabetos asiáticos, cirílico, árabe e grego.'
      );
    }

    return () => {
      cancelled = true;
    };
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
    trainingSubTab,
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

  const openTraining = (subTab: TrainingSubTab = 'quiz') => {
    setTrainingSubTab(subTab);
    setActiveTab('training');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openBrazilState = (ufId: string, dddCode?: string) => {
    setSelectedBrazilUf(ufId);
    setSelectedBrazilDdd(dddCode || null);
    setMapsSubTab('brazil');
    setActiveTab('maps');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openWorldGenerationMap = (gen: CameraGenerationId | 'all' = 'all') => {
    setMapsSubTab('world');
    setSelectedMapGen(gen);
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
            ED. 09 — 30 DUELOS / 98 PAÍSES / 67 DDDs / ARENA QUIZ &amp; ELIMINADOR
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
              <IndexTab
                num="06"
                label="Treino"
                active={activeTab === 'training'}
                onClick={() => setActiveTab('training')}
                highlight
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

          {/* Mobile 4x2 Index Grid — Zero hidden/cut-off tabs */}
          <nav className="grid grid-cols-4 md:hidden border-t border-[#171513]/25 -mx-3 bg-[#F3EFE6]">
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
            <MobileTab
              num="06"
              label="Treino & Quiz"
              active={activeTab === 'training'}
              onClick={() => setActiveTab('training')}
              className="col-span-2"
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
              setSelectedMapGen(null);
              if (subTab) setMapsSubTab(subTab);
              setActiveTab('maps');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onGoGenerationMap={(gen) => openWorldGenerationMap(gen || 'all')}
            onGoScripts={() => {
              setActiveTab('scripts');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onGoCatalog={(subTab, cat) => {
              if (cat) setCatalogCategory(cat);
              setCatalogSubTab(subTab || 'clues');
              setActiveTab('catalog');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onGoCountries={() => {
              setSelectedCountryCode(null);
              setActiveTab('countries');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onGoTraining={(subTab) => openTraining(subTab || 'quiz')}
          />
        )}

        {activeTab === 'duels' && (
          <Suspense fallback={<ModuleLoader label="DUELOS COMPARATIVOS" />}>
            <DuelsView
              selectedDuelId={selectedDuelId}
              initialFilter={duelFilter}
              onSelectDuel={setSelectedDuelId}
              onOpenCountry={openCountry}
            />
          </Suspense>
        )}

        {activeTab === 'maps' && (
          <Suspense fallback={<ModuleLoader label="MÓDULO CARTOGRÁFICO" />}>
            <MapsView
              subTab={mapsSubTab}
              onSubTabChange={setMapsSubTab}
              initialGeneration={selectedMapGen}
              initialBrazilUf={selectedBrazilUf}
              initialDdd={selectedBrazilDdd}
              onOpenCountry={openCountry}
            />
          </Suspense>
        )}

        {activeTab === 'scripts' && (
          <Suspense fallback={<ModuleLoader label="IDENTIFICADOR DE IDIOMAS" />}>
            <ScriptsView
              initialChar={selectedScriptChar}
              onOpenCountry={openCountry}
              onOpenDuel={openDuel}
            />
          </Suspense>
        )}

        {activeTab === 'catalog' && (
          <Suspense fallback={<ModuleLoader label="CATÁLOGO & VEGETAÇÕES" />}>
            <CatalogView
              key={catalogCategory}
              initialCategory={catalogCategory}
              subTab={catalogSubTab}
              onSubTabChange={setCatalogSubTab}
              onOpenCountry={openCountry}
              onOpenDuel={openDuel}
              onOpenGenerationMap={openWorldGenerationMap}
              onOpenBrazilMap={() => {
                setMapsSubTab('brazil');
                setActiveTab('maps');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            />
          </Suspense>
        )}

        {activeTab === 'countries' && (
          <Suspense fallback={<ModuleLoader label="GUIAS DE 98 PAÍSES" />}>
            <CountriesView
              selectedCountryCode={selectedCountryCode}
              onSelectCountry={setSelectedCountryCode}
              onOpenDuel={openDuel}
              onOpenGenerationMap={openWorldGenerationMap}
            />
          </Suspense>
        )}

        {activeTab === 'training' && (
          <Suspense fallback={<ModuleLoader label="ARENA DE TREINO & ELIMINADOR" />}>
            <TrainingView
              subTab={trainingSubTab}
              onSubTabChange={setTrainingSubTab}
              onOpenCountry={openCountry}
              onOpenDuel={openDuel}
              onOpenStudyTopic={(topic) => {
                if (topic === 'googleCar') openCategory('googleCar');
                else if (topic === 'vegetation') openVegetation();
                else if (topic === 'clues') openCategory('bollards');
                else if (topic === 'scripts') {
                  setActiveTab('scripts');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                } else if (topic === 'ddds') {
                  setMapsSubTab('brazil');
                  setActiveTab('maps');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }
              }}
            />
          </Suspense>
        )}
      </main>

      {/* Editorial Footer */}
      <footer className="border-t-2 border-[#171513] bg-[#FAF7F0] py-5 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-xs font-mono text-[#5D574C]">
          <span>GEOGUIA BR • 30 DUELOS • 98 PAÍSES • 67 DDDs • ARENA QUIZ &amp; ELIMINADOR</span>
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

      {searchOpen && (
        <Suspense fallback={null}>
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
        </Suspense>
      )}
    </div>
  );
}

const IndexTab: React.FC<{
  num: string;
  label: string;
  active: boolean;
  highlight?: boolean;
  onClick: () => void;
}> = ({ num, label, active, highlight, onClick }) => (
  <button
    onClick={onClick}
    className={`h-full px-3 flex items-center gap-1.5 text-sm font-semibold border-b-4 whitespace-nowrap transition-colors cursor-pointer ${
      active
        ? 'border-[#0B5D3B] text-[#0B5D3B] bg-[#0B5D3B]/[0.06]'
        : highlight
          ? 'border-transparent text-[#0B5D3B] hover:bg-[#F4C430]/35'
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
  className?: string;
  onClick: () => void;
}> = ({ num, label, active, className = '', onClick }) => (
  <button
    onClick={onClick}
    className={`py-2 px-1.5 flex items-center justify-center gap-1 text-[11px] font-semibold border-r border-b border-[#171513]/15 transition-colors cursor-pointer ${
      active ? 'bg-[#0B5D3B] text-white' : 'text-[#171513] hover:bg-[#EAE3D2]'
    } ${className}`}
  >
    <span className={`font-mono text-[9px] ${active ? 'text-[#F4C430]' : 'text-[#6E675B]'}`}>
      {num}
    </span>
    <span className="truncate">{label}</span>
  </button>
);

export default App;
