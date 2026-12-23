import React, { useState } from 'react';
import {
  ArrowRight,
  Camera,
  Compass,
  Globe2,
  Languages,
  Layers,
  Map,
  Maximize2,
  Sparkles,
  Swords,
  X,
} from 'lucide-react';
import { CAMERA_GENERATIONS } from '../data/cameraGenerations';
import { CameraGenerationId, CountryCode } from '../types/geo';
import { CountryFlag } from './CountryFlag';

interface HomeViewProps {
  onGoDuels: (duelId?: string, filter?: string) => void;
  onGoMaps: (subTab?: 'world' | 'brazil') => void;
  onGoGenerationMap: (gen?: CameraGenerationId | 'all') => void;
  onGoScripts: () => void;
  onGoCatalog: (subTab?: 'clues' | 'vegetation', category?: 'poles' | 'googleCar') => void;
  onGoCountries: () => void;
  onGoTraining: (subTab?: 'quiz' | 'eliminator') => void;
}

const FUNDAMENTALS = [
  {
    num: '01',
    title: 'Olhe para o Sol (Hemisfério)',
    badge: 'BÚSSOLA',
    badgeBg: 'bg-[#F4C430] text-[#171513]',
    summary:
      'Vire a câmera olhando diretamente para o Sol e confira para onde a bússola do jogo está apontando:',
    points: [
      'Mirando no Sol, bússola apontando para o SUL (S) → você está no Hemisfério Norte (Europa, EUA, Canadá, Japão, Rússia).',
      'Mirando no Sol, bússola apontando para o NORTE (N) → você está no Hemisfério Sul (Brasil, Argentina, África do Sul, Austrália, Nova Zelândia).',
      'Atenção: perto da Linha do Equador (Colômbia, Equador, Indonésia) o sol fica quase a pino e pode variar conforme o mês.',
    ],
    visual: 'sun',
  },
  {
    num: '02',
    title: 'Mão de Direção (Esquerda × Direita)',
    badge: 'ELIMINA 70%',
    badgeBg: 'bg-[#C82323] text-white',
    summary:
      'Veja de que lado os carros estão circulando, para onde apontam as placas de trânsito ou onde estão os carros estacionados.',
    points: [
      'Mão ESQUERDA reduz na hora para grupos específicos: Reino Unido, Irlanda, África do Sul, Austrália, Nova Zelândia, Japão, Tailândia, Indonésia e Malásia.',
      'Mão DIREITA cobre a maioria das Américas e da Europa continental.',
      'Dica rápida: se a rua estiver vazia, olhe para qual lado as placas de trânsito estão viradas.',
    ],
    visual: 'driving',
  },
  {
    num: '03',
    title: 'Linhas da Estrada no Asfalto',
    badge: 'ASFALTO',
    badgeBg: 'bg-[#0B5D3B] text-white',
    summary:
      'Antes mesmo de se mover, olhe para o chão: a combinação de cores entre o centro e as bordas da pista entrega a região.',
    points: [
      'Centro AMARELO + borda branca → padrão das Américas (BR, EUA, CA, MX, CO, AR) e também Noruega, Coreia e Tailândia.',
      'Tudo BRANCO → maioria da Europa continental e Chile.',
      'Borda AMARELA → África do Sul (contínua) e Irlanda (tracejada). Borda branca tracejada curta → Suécia.',
    ],
    visual: 'lines',
  },
  {
    num: '04',
    title: 'Placas de Carro (Mesmo Borradas)',
    badge: 'COR & FORMATO',
    badgeBg: 'bg-[#1D4ED8] text-white',
    summary:
      'O Google borra os números, mas a cor de fundo e as faixas laterais continuam totalmente visíveis.',
    points: [
      'Faixa AZUL à esquerda → União Europeia (e Noruega). Dupla faixa azul → Itália, França ou Albânia.',
      'Placa AMARELA → Colômbia, Holanda, Luxemburgo ou traseira do Reino Unido.',
      'Placa PRETA → Indonésia (3 blocos) e Malásia (2 blocos). Barra azul no topo → padrão Mercosul (Brasil, Argentina, Uruguai).',
    ],
    visual: 'plates',
  },
  {
    num: '05',
    title: 'Idiomas, Acentos e Domínios',
    badge: 'LEITURA RÁPIDA',
    badgeBg: 'bg-[#171513] text-[#FAF7F0]',
    summary:
      'Você não precisa saber ler o idioma — basta bater o olho em uma letra exclusiva ou no final de um site em uma fachada.',
    points: [
      'Domínios de internet em caminhões e lojas entregam o país direto: .br, .za, .pl, .cz, .se, .nz, .cl, .co.',
      'Uma única letra mata a rodada: ø (Noruega/Dinamarca), ř (Tchéquia), ł (Polônia), ї (Ucrânia), ő/ű (Hungria), þ/ð (Islândia).',
      'Nas escritas asiáticas: círculos (ㅇ) = Coreia; traços curvos simples (の, あ) = Japão; bolinhas nas pontas = Tailândia.',
    ],
    visual: 'scripts',
  },
  {
    num: '06',
    title: 'Postes, Bollards e Google Car ("Meta")',
    badge: 'META DE CAMPO',
    badgeBg: 'bg-[#0B5D3B] text-white',
    summary:
      'Quando não há placas nem texto, a infraestrutura da estrada e o próprio veículo do Google resolvem a rodada.',
    points: [
      'Postes e verso das placas: costas pretas e poste "escada" (Brasil), cruzeta atrás da placa (Colômbia), mastro listrado preto/branco (Peru), poste listrado diagonal (Taiwan).',
      'Bollards (balizadores nas margens): cada país europeu e da Oceania tem um formato e cor próprios.',
      'Google Car: caminhonete no Equador (Gen 4), carro vermelho na Ucrânia, câmera baixa (lowcam) no Japão e Suíça, rasgo no céu na Albânia e Montenegro.',
    ],
    visual: 'meta',
  },
] as const;

export const HomeView: React.FC<HomeViewProps> = ({
  onGoDuels,
  onGoMaps,
  onGoGenerationMap,
  onGoScripts,
  onGoCatalog,
  onGoCountries,
  onGoTraining,
}) => {
  const [zoomImage, setZoomImage] = useState<{ src: string; title: string; caption: string } | null>(
    null
  );

  return (
    <div className="space-y-10">
      {/* HERO EDITORIAL — CAPA DO ATLAS */}
      <section className="bg-[#FAF7F0] border-2 border-[#171513] shadow-[6px_6px_0px_#171513]">
        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* Left: About GeoGuessr & GeoGuia BR */}
          <div className="lg:col-span-7 p-6 sm:p-8 border-b-2 lg:border-b-0 lg:border-r-2 border-[#171513] flex flex-col justify-between gap-6">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-widest px-2.5 py-1 bg-[#F4C430] border border-[#171513] text-[#171513]">
                <Compass className="w-3.5 h-3.5" />
                MANUAL DE CAMPO • GEOGUESSR EM PORTUGUÊS
              </div>

              <h1 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-tight text-[#171513] leading-[1.08]">
                Descubra onde você está no planeta em segundos.
              </h1>

              <p className="text-sm sm:text-base text-[#433E36] leading-relaxed">
                O <strong className="text-[#171513]">GeoGuessr</strong> é um jogo de exploração geográfica
                que coloca você em um ponto aleatório do Google Street View. Seu objetivo é ler pistas
                do ambiente — <strong className="text-[#171513]">sol, direção do trânsito, linhas do asfalto, placas, postes e idiomas</strong> — para
                cravar sua localização no mapa com a maior precisão possível.
              </p>

              <p className="text-sm text-[#5D574C] leading-relaxed">
                O <strong className="text-[#171513]">GeoGuia BR</strong> reúne em um único lugar, em
                português, o que antes ficava espalhado entre vários sites em inglês: confrontos de países
                parecidos, mapa-múndi de camadas, DDDs do Brasil, decifrador de alfabetos e catálogo visual.
              </p>
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              <button
                onClick={() => onGoDuels('sul-mao-inglesa')}
                className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#0B5D3B] text-white border-2 border-[#171513] font-mono text-xs font-bold uppercase shadow-[3px_3px_0px_#171513] hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-none transition-all cursor-pointer"
              >
                Começar pelos Duelos
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                onClick={() => onGoTraining('quiz')}
                className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#F4C430] text-[#171513] border-2 border-[#171513] font-mono text-xs font-bold uppercase shadow-[3px_3px_0px_#171513] hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-none transition-all cursor-pointer"
              >
                <Sparkles className="w-4 h-4" />
                Arena de Quizzes
              </button>
              <button
                onClick={() => onGoTraining('eliminator')}
                className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#F3EFE6] text-[#171513] border-2 border-[#171513] font-mono text-xs font-bold uppercase hover:bg-[#EAE3D2] transition-colors cursor-pointer"
              >
                Eliminador (95 Países)
              </button>
            </div>
          </div>

          {/* Right: Atlas Index / Quick Modules */}
          <div className="lg:col-span-5 bg-[#F3EFE6] p-6 sm:p-7 flex flex-col justify-between gap-4">
            <div className="border-b-2 border-[#171513] pb-2 flex items-center justify-between">
              <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#171513]">
                ÍNDICE DO ATLAS
              </span>
              <span className="font-mono text-[11px] text-[#0B5D3B] font-bold">
                ACESSO DIRETO
              </span>
            </div>

            <div className="space-y-2.5">
              <QuickModuleRow
                icon={<Swords className="w-4 h-4" />}
                num="01"
                title="Duelos de Países Confundíveis"
                meta="30 grupos (inclui Ilhas) + eliminador"
                onClick={() => onGoDuels()}
              />
              <QuickModuleRow
                icon={<Map className="w-4 h-4" />}
                num="02"
                title="Mapas, Gerações & 67 DDDs"
                meta="6 camadas (inclui Gen 1–4/Shitcam) + DDDs"
                onClick={() => onGoGenerationMap('all')}
              />
              <QuickModuleRow
                icon={<Languages className="w-4 h-4" />}
                num="03"
                title="Identificador de Idiomas"
                meta="Letras especiais + 7 alfabetos"
                onClick={onGoScripts}
              />
              <QuickModuleRow
                icon={<Layers className="w-4 h-4" />}
                num="04"
                title="Catálogo Visual & Vegetação"
                meta="Bollards, postes, Google Car e biomas"
                onClick={() => onGoCatalog('clues')}
              />
              <QuickModuleRow
                icon={<Globe2 className="w-4 h-4" />}
                num="05"
                title="Guias Completos por País"
                meta="95 países catalogados"
                onClick={onGoCountries}
              />
              <QuickModuleRow
                icon={<Sparkles className="w-4 h-4" />}
                num="06"
                title="Arena de Quizzes & Eliminador"
                meta="Treino com fotos + filtro de 95 países"
                onClick={() => onGoTraining('quiz')}
              />
            </div>

            <div className="text-[11px] font-mono text-[#5D574C] pt-2 border-t border-[#171513]/20">
              Dica: pressione <kbd className="px-1.5 py-0.5 bg-[#FAF7F0] border border-[#171513] text-[#171513] font-bold">Ctrl K</kbd> em qualquer tela para buscar DDDs, letras ou pistas.
            </div>
          </div>
        </div>
      </section>

      {/* SECTION: 6 FUNDAMENTOS BÁSICOS */}
      <section className="space-y-5">
        <div className="border-b-2 border-[#171513] pb-3 flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <span className="font-mono text-[11px] font-bold uppercase tracking-widest text-[#0B5D3B]">
              PRIMEIROS PASSOS NO JOGO
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#171513] tracking-tight">
              6 Fundamentos para Nunca Mais Chutar no Escuro
            </h2>
          </div>
          <span className="font-mono text-xs text-[#6E675B]">
            ORDEM DE LEITURA EM CADA RODADA
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {FUNDAMENTALS.map((item) => (
            <article
              key={item.num}
              className="bg-[#FAF7F0] border-2 border-[#171513] flex flex-col justify-between hover:shadow-[4px_4px_0px_#171513] transition-all"
            >
              <div className="p-5 space-y-3.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs font-bold text-[#6E675B]">
                    REGRA {item.num}
                  </span>
                  <span
                    className={`font-mono text-[10px] font-bold uppercase px-2 py-0.5 border border-[#171513] ${item.badgeBg}`}
                  >
                    {item.badge}
                  </span>
                </div>

                <h3 className="font-display text-lg font-bold text-[#171513] leading-snug">
                  {item.title}
                </h3>

                {/* Mini Diagram */}
                <FundamentalDiagram kind={item.visual} />

                <p className="text-xs text-[#433E36] leading-relaxed">{item.summary}</p>

                <ul className="space-y-1.5 pt-2 border-t border-[#171513]/15">
                  {item.points.map((pt, idx) => (
                    <li key={idx} className="text-xs text-[#2E2A25] leading-snug flex items-start gap-1.5">
                      <span className="font-mono font-bold text-[#0B5D3B]">▸</span>
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* SECTION: GERAÇÕES DE CÂMERA DO GOOGLE STREET VIEW */}
      <section className="space-y-5">
        <div className="border-b-2 border-[#171513] pb-3 flex flex-col md:flex-row md:items-end justify-between gap-3">
          <div>
            <span className="font-mono text-[11px] font-bold uppercase tracking-widest text-[#0B5D3B] inline-flex items-center gap-1.5">
              <Camera className="w-3.5 h-3.5" />
              LEITURA DE CÂMERA • FILTRO DE 1 SEGUNDO
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#171513] tracking-tight">
              Como Diferenciar as Gerações de Imagem (Gen 1 a Gen 4 + Shitcam)
            </h2>
          </div>
          <button
            onClick={() => onGoGenerationMap('all')}
            className="inline-flex items-center gap-2 px-3.5 py-2 bg-[#171513] text-[#F4C430] hover:bg-[#0B5D3B] hover:text-white border-2 border-[#171513] font-mono text-xs font-bold uppercase cursor-pointer transition-colors self-start md:self-auto"
          >
            Filtrar Gerações no Mapa-Múndi
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Intro + 4-in-1 Same Street Comparison Banner */}
        <div className="bg-[#FAF7F0] border-2 border-[#171513] shadow-[5px_5px_0px_#171513] grid grid-cols-1 lg:grid-cols-12 overflow-hidden">
          <div className="lg:col-span-5 p-5 sm:p-6 border-b-2 lg:border-b-0 lg:border-r-2 border-[#171513] flex flex-col justify-between gap-4">
            <div className="space-y-3">
              <span className="font-mono text-[10px] font-bold uppercase px-2 py-0.5 bg-[#F4C430] border border-[#171513] text-[#171513]">
                POR QUE ISSO IMPORTA?
              </span>
              <h3 className="font-display text-xl font-bold text-[#171513] leading-snug">
                Nem todo país recebeu todas as câmeras do Google.
              </h3>
              <p className="text-xs sm:text-sm text-[#433E36] leading-relaxed">
                Desde 2007, o Google atualizou suas câmeras quatro vezes (<strong>Gen 1 a Gen 4</strong>), além de
                usar uma câmera compacta terceirizada em alguns países (apelidada de <strong>Shitcam</strong>).
              </p>
              <p className="text-xs sm:text-sm text-[#433E36] leading-relaxed">
                Reconhecer a geração pela <strong>nitidez, cor do céu e formato do borrão embaixo do carro</strong> permite
                descartar dezenas de países instantaneamente: por exemplo, <strong>Bolívia, Ucrânia, Gana e Quirguistão não têm Gen 4</strong>, enquanto
                <strong> Gen 2 na África só existe na África do Sul</strong> e <strong>Gen 2 na América do Sul só existe no Brasil</strong>!
              </p>
            </div>

            <div className="flex flex-wrap gap-2 pt-1">
              <button
                onClick={() =>
                  setZoomImage({
                    src: '/images/generations/gen-compare-4.jpg',
                    title: 'A Mesma Rua em Gen 1, Gen 2, Gen 3 e Gen 4',
                    caption:
                      'Compare na mesma paisagem como mudam a resolução, o contraste das sombras e o azul do céu da Gen 1 (2007) até a Gen 4 (atual).',
                  })
                }
                className="inline-flex items-center gap-1.5 px-3 py-2 bg-[#F3EFE6] hover:bg-[#F4C430] border border-[#171513] font-mono text-[11px] font-bold uppercase text-[#171513] cursor-pointer transition"
              >
                <Maximize2 className="w-3.5 h-3.5" />
                Ampliar Comparativo 4 em 1
              </button>
              <button
                onClick={() => onGoCatalog('clues', 'poles')}
                className="inline-flex items-center gap-1.5 px-3 py-2 bg-[#0B5D3B] text-white hover:bg-[#171513] hover:text-[#F4C430] border border-[#171513] font-mono text-[11px] font-bold uppercase cursor-pointer transition"
              >
                Ver Fotos Reais de Postes →
              </button>
            </div>
          </div>

          <div
            onClick={() =>
              setZoomImage({
                src: '/images/generations/gen-compare-4.jpg',
                title: 'A Mesma Rua em Gen 1, Gen 2, Gen 3 e Gen 4',
                caption:
                  'Compare na mesma paisagem como mudam a resolução, o contraste das sombras e o azul do céu da Gen 1 (2007) até a Gen 4 (atual).',
              })
            }
            className="lg:col-span-7 relative bg-[#171513] group cursor-zoom-in overflow-hidden min-h-[220px]"
          >
            <img
              src="/images/generations/gen-compare-4.jpg"
              alt="Comparativo Gen 1, Gen 2, Gen 3 e Gen 4 na mesma rua"
              loading="lazy"
              className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
            />
            <div className="absolute top-2.5 right-2.5 px-2 py-1 bg-[#171513]/85 text-[#F4C430] border border-[#FAF7F0]/30 font-mono text-[10px] font-bold uppercase inline-flex items-center gap-1">
              <Maximize2 className="w-3 h-3" />
              Clique para ampliar
            </div>
          </div>
        </div>

        {/* 5 Individual Generation Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {CAMERA_GENERATIONS.map((gen) => (
            <article
              key={gen.id}
              className="bg-[#FAF7F0] border-2 border-[#171513] flex flex-col justify-between hover:shadow-[4px_4px_0px_#171513] transition-all"
            >
              <div className="p-4 sm:p-5 space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`font-mono text-xs font-bold uppercase px-2.5 py-0.5 border border-[#171513] ${gen.badgeBg}`}
                  >
                    {gen.shortLabel}
                  </span>
                  <span className="font-mono text-[11px] font-semibold text-[#6E675B]">
                    {gen.years}
                  </span>
                </div>

                <h3 className="font-display text-lg font-bold text-[#171513] leading-snug">
                  {gen.title}
                </h3>

                {/* Clickable Generation Photo */}
                <div
                  onClick={() =>
                    setZoomImage({
                      src: gen.imageUrl,
                      title: gen.title,
                      caption: gen.imageCaption,
                    })
                  }
                  className="relative h-36 bg-[#171513] border border-[#171513]/30 overflow-hidden group cursor-zoom-in"
                >
                  <img
                    src={gen.imageUrl}
                    alt={gen.title}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                  <span className="absolute bottom-1.5 right-1.5 p-1 bg-[#171513]/85 text-[#F4C430] border border-[#FAF7F0]/30">
                    <Maximize2 className="w-3 h-3" />
                  </span>
                </div>

                <p className="text-xs text-[#433E36] leading-relaxed">{gen.summary}</p>

                <ul className="space-y-1.5 pt-2 border-t border-[#171513]/15">
                  {gen.cues.map((cue, idx) => (
                    <li
                      key={idx}
                      className="text-xs text-[#2E2A25] leading-snug flex items-start gap-1.5"
                    >
                      <span className="font-mono font-bold text-[#0B5D3B]">▸</span>
                      <span>{cue}</span>
                    </li>
                  ))}
                </ul>

                <div className="p-2.5 bg-[#F4C430]/35 border border-[#171513]/40 text-xs text-[#171513] leading-snug">
                  <strong className="font-mono text-[10px] uppercase block text-[#171513]">
                    REGRA ELIMINATÓRIA:
                  </strong>
                  {gen.killerRule}
                </div>
              </div>

              <div className="px-4 py-3 bg-[#F3EFE6] border-t border-[#171513]/20 flex items-center justify-between gap-2">
                <div className="flex items-center gap-1 overflow-hidden">
                  {gen.highlightCountries.slice(0, 6).map((c) => (
                    <CountryFlag key={c} code={c} size="xs" />
                  ))}
                </div>
                <button
                  onClick={() => onGoGenerationMap(gen.id)}
                  className="font-mono text-[11px] font-bold uppercase text-[#0B5D3B] hover:text-[#171513] inline-flex items-center gap-1 shrink-0 cursor-pointer"
                >
                  Ver no Mapa <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      {zoomImage && (
        <div
          className="fixed inset-0 z-50 bg-[#171513]/85 backdrop-blur-[2px] flex items-center justify-center p-4"
          onClick={() => setZoomImage(null)}
        >
          <div
            className="w-full max-w-4xl bg-[#FAF7F0] border-2 border-[#171513] shadow-[8px_8px_0px_#0B5D3B] overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-4 py-3 bg-[#171513] text-[#FAF7F0] flex items-center justify-between gap-3">
              <span className="font-mono text-xs font-bold uppercase text-[#F4C430] truncate">
                {zoomImage.title}
              </span>
              <button
                type="button"
                onClick={() => setZoomImage(null)}
                className="p-1 bg-[#FAF7F0] text-[#171513] hover:bg-[#F4C430] cursor-pointer"
                aria-label="Fechar ampliação"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="bg-[#0F0E0D] flex items-center justify-center max-h-[72vh]">
              <img
                src={zoomImage.src}
                alt={zoomImage.title}
                className="max-h-[72vh] w-auto max-w-full object-contain"
              />
            </div>
            <div className="p-3.5 bg-[#F3EFE6] border-t-2 border-[#171513] flex items-center justify-between gap-2 text-xs">
              <p className="text-[#171513] font-medium">{zoomImage.caption}</p>
              <span className="font-mono text-[10px] text-[#6E675B] shrink-0">
                Fonte: Plonk It / Google Street View
              </span>
            </div>
          </div>
        </div>
      )}

      {/* SECTION: ATALHOS POPULARES PARA COMEÇAR A ESTUDAR */}
      <section className="bg-[#FAF7F0] border-2 border-[#171513] p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#171513]/20 pb-3">
          <div>
            <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-[#0B5D3B]">
              ROTEIRO SUGERIDO
            </span>
            <h2 className="font-display text-xl font-bold text-[#171513]">
              Por onde começar a estudar hoje?
            </h2>
          </div>
          <span className="font-mono text-[11px] text-[#6E675B]">CLIQUE PARA IR DIRETO</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <StarterCard
            step="PASSO 1"
            flags={['ZA', 'AU', 'NZ']}
            title="Duelo clássico: ZA × AU × NZ"
            desc="Aprenda a separar os 3 países mais confundidos do Hemisfério Sul em 3 segundos."
            cta="Abrir Duelo"
            onClick={() => onGoDuels('sul-mao-inglesa')}
          />
          <StarterCard
            step="PASSO 2"
            flags={['BR']}
            title="67 DDDs do Brasil + Quiz"
            desc="Domine as famílias 1x–9x, sub-regiões por DDD, cidades-polo e treine no Quiz Relâmpago."
            cta="Abrir Mapa & Quiz de DDDs"
            onClick={() => onGoMaps('brazil')}
          />
          <StarterCard
            step="PASSO 3"
            flags={['MT', 'CY', 'IS', 'FO']}
            title="Especial: Duelos nas Ilhas"
            desc="Domine Mediterrâneo, Atlântico Norte, Caribe e Índico separando mão, carro e musgo."
            cta="Abrir Duelos de Ilhas"
            onClick={() => onGoDuels('ilhas-mediterraneo', 'Ilhas')}
          />
          <StarterCard
            step="PASSO 4"
            flags={['CA', 'FI', 'AT', 'BR']}
            title="Duelos de Vegetação"
            desc="CA/EUA × Finlândia/Suécia × Áustria, Trópicos, Savanas, Mediterrâneo e 16 espécies com fotos."
            cta="Abrir Duelos de Vegetação"
            onClick={() => onGoCatalog('vegetation')}
          />
        </div>
      </section>

      {/* SECTION: KAVERSGAMES PORTAL BANNER */}
      <section className="bg-[#171513] text-[#FAF7F0] border-2 border-[#171513] shadow-[5px_5px_0px_#0B5D3B] p-6 sm:p-7 flex flex-col md:flex-row md:items-center justify-between gap-5">
        <div className="space-y-1.5 max-w-2xl">
          <span className="font-mono text-[11px] font-bold uppercase tracking-widest text-[#F4C430]">
            ECOSSISTEMA KAVERSGAMES
          </span>
          <h2 className="font-display text-xl sm:text-2xl font-bold text-white">
            Conheça o portal principal da KaversGames
          </h2>
          <p className="text-xs sm:text-sm text-[#C9C1B2] leading-relaxed">
            O GeoGuia BR é uma ferramenta criada pela KaversGames. Acesse nosso site principal para
            conferir conteúdos, projetos e novidades do universo gamer.
          </p>
        </div>
        <a
          href="https://kaversgames.com.br"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 px-5 py-3 bg-[#F4C430] text-[#171513] border-2 border-[#FAF7F0] font-mono text-xs font-bold uppercase hover:bg-white transition-colors shrink-0"
        >
          Acessar KaversGames.com.br
          <ArrowRight className="w-4 h-4" />
        </a>
      </section>
    </div>
  );
};

const QuickModuleRow: React.FC<{
  icon: React.ReactNode;
  num: string;
  title: string;
  meta: string;
  onClick: () => void;
}> = ({ icon, num, title, meta, onClick }) => (
  <button
    onClick={onClick}
    className="w-full text-left p-3 bg-[#FAF7F0] border border-[#171513] hover:bg-[#F4C430] transition-colors flex items-center justify-between gap-3 cursor-pointer group"
  >
    <div className="flex items-center gap-3 min-w-0">
      <span className="font-mono text-xs font-bold text-[#0B5D3B] group-hover:text-[#171513]">
        {num}
      </span>
      <span className="text-[#171513] shrink-0">{icon}</span>
      <div className="min-w-0">
        <div className="font-display text-sm font-bold text-[#171513] leading-tight truncate">
          {title}
        </div>
        <div className="font-mono text-[10px] text-[#5D574C] group-hover:text-[#171513]/80 truncate">
          {meta}
        </div>
      </div>
    </div>
    <ArrowRight className="w-4 h-4 text-[#171513] shrink-0 opacity-60 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all" />
  </button>
);

const StarterCard: React.FC<{
  step: string;
  flags: CountryCode[];
  title: string;
  desc: string;
  cta: string;
  onClick: () => void;
}> = ({ step, flags, title, desc, cta, onClick }) => (
  <button
    onClick={onClick}
    className="text-left p-4 bg-[#F3EFE6] border-2 border-[#171513] hover:bg-[#F4C430]/40 transition flex flex-col justify-between gap-3 cursor-pointer group"
  >
    <div className="space-y-2">
      <div className="flex items-center justify-between gap-2">
        <span className="font-mono text-[10px] font-bold uppercase px-1.5 py-0.5 bg-[#171513] text-[#F4C430]">
          {step}
        </span>
        <span className="flex items-center gap-1">
          {flags.map((code) => (
            <CountryFlag key={code} code={code} size="xs" />
          ))}
        </span>
      </div>
      <h3 className="font-display text-base font-bold text-[#171513] pt-0.5">{title}</h3>
      <p className="text-xs text-[#433E36] leading-relaxed">{desc}</p>
    </div>
    <span className="font-mono text-xs font-bold uppercase text-[#0B5D3B] group-hover:text-[#171513] inline-flex items-center gap-1">
      {cta} <ArrowRight className="w-3.5 h-3.5" />
    </span>
  </button>
);

const FundamentalDiagram: React.FC<{
  kind: 'sun' | 'driving' | 'lines' | 'plates' | 'scripts' | 'meta';
}> = ({ kind }) => {
  return (
    <div className="bg-[#E9E3D5] border border-[#171513]/25 h-24 flex items-center justify-center p-2 overflow-hidden">
      <svg viewBox="0 0 220 84" className="w-full h-full">
        {kind === 'sun' && (
          <g>
            {/* Left: Hemisfério Norte -> Sol ao Sul */}
            <rect x="6" y="6" width="98" height="72" fill="#FAF7F0" stroke="#171513" strokeWidth="1.2" />
            <text x="55" y="20" textAnchor="middle" fontSize="8" fontWeight="800" fill="#171513" fontFamily="monospace">
              OLHANDO P/ SOL
            </text>
            <circle cx="55" cy="40" r="9" fill="#F4C430" stroke="#171513" strokeWidth="1.2" />
            <text x="55" y="59" textAnchor="middle" fontSize="8" fontWeight="800" fill="#C82323" fontFamily="monospace">
              BÚSSOLA = SUL (S)
            </text>
            <text x="55" y="72" textAnchor="middle" fontSize="8" fontWeight="800" fill="#171513" fontFamily="monospace">
              HEMISFÉRIO NORTE
            </text>
            {/* Right: Hemisfério Sul -> Sol ao Norte */}
            <rect x="116" y="6" width="98" height="72" fill="#FAF7F0" stroke="#171513" strokeWidth="1.2" />
            <text x="165" y="20" textAnchor="middle" fontSize="8" fontWeight="800" fill="#171513" fontFamily="monospace">
              OLHANDO P/ SOL
            </text>
            <circle cx="165" cy="40" r="9" fill="#F4C430" stroke="#171513" strokeWidth="1.2" />
            <text x="165" y="59" textAnchor="middle" fontSize="8" fontWeight="800" fill="#1D4ED8" fontFamily="monospace">
              BÚSSOLA = NORTE (N)
            </text>
            <text x="165" y="72" textAnchor="middle" fontSize="8" fontWeight="800" fill="#171513" fontFamily="monospace">
              HEMISFÉRIO SUL
            </text>
          </g>
        )}

        {kind === 'driving' && (
          <g>
            <rect x="12" y="10" width="88" height="64" fill="#334155" stroke="#171513" strokeWidth="1.2" />
            <line x1="56" y1="10" x2="56" y2="74" stroke="#ffffff" strokeWidth="2" strokeDasharray="6 5" />
            <path d="M34,58 L34,26 M28,33 L34,25 L40,33" stroke="#F4C430" strokeWidth="2.5" fill="none" />
            <text x="56" y="82" textAnchor="middle" fontSize="7.5" fontWeight="800" fill="#C82323" fontFamily="monospace">
              ESQUERDA (UK/AU/JP)
            </text>

            <rect x="120" y="10" width="88" height="64" fill="#334155" stroke="#171513" strokeWidth="1.2" />
            <line x1="164" y1="10" x2="164" y2="74" stroke="#ffffff" strokeWidth="2" strokeDasharray="6 5" />
            <path d="M186,58 L186,26 M180,33 L186,25 L192,33" stroke="#4ade80" strokeWidth="2.5" fill="none" />
            <text x="164" y="82" textAnchor="middle" fontSize="7.5" fontWeight="800" fill="#0B5D3B" fontFamily="monospace">
              DIREITA (BR/EU/US)
            </text>
          </g>
        )}

        {kind === 'lines' && (
          <g>
            {/* Américas */}
            <rect x="8" y="8" width="60" height="58" fill="#334155" />
            <line x1="14" y1="8" x2="14" y2="66" stroke="#ffffff" strokeWidth="2.5" />
            <line x1="62" y1="8" x2="62" y2="66" stroke="#ffffff" strokeWidth="2.5" />
            <line x1="36" y1="8" x2="36" y2="66" stroke="#F4C430" strokeWidth="2" />
            <line x1="40" y1="8" x2="40" y2="66" stroke="#F4C430" strokeWidth="2" />
            <text x="38" y="79" textAnchor="middle" fontSize="7.5" fontWeight="800" fill="#171513" fontFamily="monospace">
              AMÉRICAS
            </text>

            {/* Europa */}
            <rect x="80" y="8" width="60" height="58" fill="#334155" />
            <line x1="86" y1="8" x2="86" y2="66" stroke="#ffffff" strokeWidth="2.5" />
            <line x1="134" y1="8" x2="134" y2="66" stroke="#ffffff" strokeWidth="2.5" />
            <line x1="110" y1="8" x2="110" y2="66" stroke="#ffffff" strokeWidth="2.5" strokeDasharray="8 6" />
            <text x="110" y="79" textAnchor="middle" fontSize="7.5" fontWeight="800" fill="#171513" fontFamily="monospace">
              EUROPA
            </text>

            {/* ZA */}
            <rect x="152" y="8" width="60" height="58" fill="#334155" />
            <line x1="158" y1="8" x2="158" y2="66" stroke="#F4C430" strokeWidth="2.5" />
            <line x1="206" y1="8" x2="206" y2="66" stroke="#F4C430" strokeWidth="2.5" />
            <line x1="182" y1="8" x2="182" y2="66" stroke="#ffffff" strokeWidth="2.5" strokeDasharray="8 6" />
            <text x="182" y="79" textAnchor="middle" fontSize="7.5" fontWeight="800" fill="#171513" fontFamily="monospace">
              ÁFR. SUL
            </text>
          </g>
        )}

        {kind === 'plates' && (
          <g>
            {/* EU */}
            <rect x="10" y="12" width="92" height="24" rx="2" fill="#ffffff" stroke="#171513" strokeWidth="1.5" />
            <rect x="10" y="12" width="14" height="24" fill="#1D4ED8" />
            <text x="62" y="28" textAnchor="middle" fontSize="10" fontWeight="800" fill="#171513" fontFamily="monospace">
              UE (AZUL)
            </text>
            {/* Yellow */}
            <rect x="118" y="12" width="92" height="24" rx="2" fill="#F4C430" stroke="#171513" strokeWidth="1.5" />
            <text x="164" y="28" textAnchor="middle" fontSize="10" fontWeight="800" fill="#171513" fontFamily="monospace">
              CO / NL / UK
            </text>
            {/* Mercosul */}
            <rect x="10" y="46" width="92" height="26" rx="2" fill="#ffffff" stroke="#171513" strokeWidth="1.5" />
            <rect x="10" y="46" width="92" height="7" fill="#1D4ED8" />
            <text x="56" y="66" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#171513" fontFamily="monospace">
              MERCOSUL
            </text>
            {/* Black */}
            <rect x="118" y="46" width="92" height="26" rx="2" fill="#171513" stroke="#475569" strokeWidth="1.5" />
            <text x="164" y="63" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#ffffff" fontFamily="monospace">
              ID / MY
            </text>
          </g>
        )}

        {kind === 'scripts' && (
          <g>
            {[
              { x: 10, ch: 'ø', lb: 'NO/DK' },
              { x: 52, ch: 'ř', lb: 'CZ' },
              { x: 94, ch: 'ї', lb: 'UA' },
              { x: 136, ch: 'ㅇ', lb: 'KR' },
              { x: 178, ch: 'の', lb: 'JP' },
            ].map((b) => (
              <g key={b.ch}>
                <rect x={b.x} y="10" width="34" height="44" fill="#FAF7F0" stroke="#171513" strokeWidth="1.5" />
                <text x={b.x + 17} y="39" textAnchor="middle" fontSize="20" fontWeight="800" fill="#171513">
                  {b.ch}
                </text>
                <text x={b.x + 17} y="69" textAnchor="middle" fontSize="8" fontWeight="800" fill="#0B5D3B" fontFamily="monospace">
                  {b.lb}
                </text>
              </g>
            ))}
          </g>
        )}

        {kind === 'meta' && (
          <g>
            {/* Ladder pole BR */}
            <rect x="26" y="10" width="16" height="54" fill="#cbd5e1" stroke="#171513" strokeWidth="1.2" />
            {[16, 28, 40, 52].map((y) => (
              <rect key={y} x="30" y={y} width="8" height="6" fill="#171513" />
            ))}
            <text x="34" y="76" textAnchor="middle" fontSize="7.5" fontWeight="800" fill="#171513" fontFamily="monospace">
              POSTE BR
            </text>

            {/* NZ bollard */}
            <rect x="100" y="14" width="20" height="50" rx="3" fill="#ffffff" stroke="#171513" strokeWidth="1.2" />
            <rect x="100" y="22" width="20" height="14" fill="#dc2626" />
            <text x="110" y="76" textAnchor="middle" fontSize="7.5" fontWeight="800" fill="#171513" fontFamily="monospace">
              BOLLARD NZ
            </text>

            {/* Taiwan striped pole */}
            <rect x="176" y="10" width="18" height="54" fill="#F4C430" stroke="#171513" strokeWidth="1.2" />
            {[16, 28, 40, 52].map((y) => (
              <polygon key={y} points={`176,${y} 194,${y - 5} 194,${y} 176,${y + 5}`} fill="#171513" />
            ))}
            <text x="185" y="76" textAnchor="middle" fontSize="7.5" fontWeight="800" fill="#171513" fontFamily="monospace">
              POSTE TW
            </text>
          </g>
        )}
      </svg>
    </div>
  );
};
