import React, { useEffect, useState } from 'react';
import { Filter, Sparkles } from 'lucide-react';
import { CountryCode } from '../types/geo';
import { TrainingQuizArena } from './TrainingQuizArena';
import { GlobalEliminator } from './GlobalEliminator';

export type TrainingSubTab = 'quiz' | 'eliminator';

interface TrainingViewProps {
  subTab?: TrainingSubTab;
  onSubTabChange?: (tab: TrainingSubTab) => void;
  onOpenCountry: (code: CountryCode) => void;
  onOpenDuel: (duelId: string) => void;
  onOpenStudyTopic?: (topic: 'googleCar' | 'vegetation' | 'clues' | 'scripts' | 'ddds') => void;
}

export const TrainingView: React.FC<TrainingViewProps> = ({
  subTab = 'quiz',
  onSubTabChange,
  onOpenCountry,
  onOpenDuel,
  onOpenStudyTopic,
}) => {
  const [internalSubTab, setInternalSubTab] = useState<TrainingSubTab>(subTab);

  useEffect(() => {
    setInternalSubTab(subTab);
  }, [subTab]);

  const setActiveSubTab = (next: TrainingSubTab) => {
    setInternalSubTab(next);
    onSubTabChange?.(next);
  };

  return (
    <div className="space-y-6">
      {/* Header + Sub-tabs */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b-2 border-[#171513] pb-4">
        <div>
          <span className="font-mono text-[11px] font-bold uppercase tracking-widest text-[#0B5D3B]">
            CENTRAL DE PRÁTICA &amp; NO-MOVE
          </span>
          <h1 className="font-display text-3xl font-bold text-[#171513] tracking-tight">
            {internalSubTab === 'quiz'
              ? 'Arena de Quizzes & Metas'
              : 'Eliminador Global de 95 Países'}
          </h1>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setActiveSubTab('quiz')}
            className={`inline-flex items-center gap-2 px-3.5 py-2 border-2 border-[#171513] text-xs font-mono font-bold uppercase cursor-pointer transition-all ${
              internalSubTab === 'quiz'
                ? 'bg-[#171513] text-[#F4C430] shadow-[3px_3px_0px_#0B5D3B]'
                : 'bg-[#FAF7F0] text-[#171513] hover:bg-[#EAE3D2]'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5" />
            01 Arena de Quizzes
          </button>
          <button
            onClick={() => setActiveSubTab('eliminator')}
            className={`inline-flex items-center gap-2 px-3.5 py-2 border-2 border-[#171513] text-xs font-mono font-bold uppercase cursor-pointer transition-all ${
              internalSubTab === 'eliminator'
                ? 'bg-[#171513] text-[#F4C430] shadow-[3px_3px_0px_#0B5D3B]'
                : 'bg-[#FAF7F0] text-[#171513] hover:bg-[#EAE3D2]'
            }`}
          >
            <Filter className="w-3.5 h-3.5" />
            02 Eliminador (95 Países)
          </button>
        </div>
      </div>

      {internalSubTab === 'quiz' ? (
        <TrainingQuizArena
          onOpenCountry={onOpenCountry}
          onOpenStudyTopic={onOpenStudyTopic}
        />
      ) : (
        <GlobalEliminator onOpenCountry={onOpenCountry} onOpenDuel={onOpenDuel} />
      )}
    </div>
  );
};
