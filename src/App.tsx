import React, { useState, useEffect } from 'react';
import { SortingArena, PlayerProgress } from './components/SortingArena';
import { LifecycleLab } from './components/LifecycleLab';
import { FieldGuide } from './components/FieldGuide';
import { TeacherHub, ClassTeamScore } from './components/TeacherHub';
import { ShiftId } from './data/wasteItems';

type ActiveView = 'arena' | 'lab' | 'guide' | 'teacher';

const PROGRESS_STORAGE_KEY = 'cycleshift_progress_v1';
const TEAM_SCORES_STORAGE_KEY = 'cycleshift_team_scores_v1';

const DEFAULT_PROGRESS: PlayerProgress = {
  bestScore: 0,
  bestPurity: 0,
  totalCo2SavedKg: 0,
  shiftsCompleted: 0,
  masteredShifts: [],
};

function loadProgress(): PlayerProgress {
  try {
    const raw = localStorage.getItem(PROGRESS_STORAGE_KEY);
    if (!raw) return DEFAULT_PROGRESS;
    const parsed = JSON.parse(raw) as Partial<PlayerProgress>;
    return {
      bestScore: typeof parsed.bestScore === 'number' ? parsed.bestScore : 0,
      bestPurity: typeof parsed.bestPurity === 'number' ? parsed.bestPurity : 0,
      totalCo2SavedKg: typeof parsed.totalCo2SavedKg === 'number' ? parsed.totalCo2SavedKg : 0,
      shiftsCompleted: typeof parsed.shiftsCompleted === 'number' ? parsed.shiftsCompleted : 0,
      masteredShifts: Array.isArray(parsed.masteredShifts) ? parsed.masteredShifts : [],
    };
  } catch {
    return DEFAULT_PROGRESS;
  }
}

function loadTeamScores(): ClassTeamScore[] {
  try {
    const raw = localStorage.getItem(TEAM_SCORES_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export default function App() {
  const [activeView, setActiveView] = useState<ActiveView>('arena');
  const [progress, setProgress] = useState<PlayerProgress>(loadProgress);
  const [teamScores, setTeamScores] = useState<ClassTeamScore[]>(loadTeamScores);
  const [startSignal, setStartSignal] = useState<number>(0);

  useEffect(() => {
    try {
      localStorage.setItem(PROGRESS_STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // Ignore storage quota errors
    }
  }, [progress]);

  useEffect(() => {
    try {
      localStorage.setItem(TEAM_SCORES_STORAGE_KEY, JSON.stringify(teamScores));
    } catch {
      // Ignore storage quota errors
    }
  }, [teamScores]);

  const handleShiftComplete = (result: {
    shiftId: ShiftId;
    score: number;
    purity: number;
    co2SavedKg: number;
  }) => {
    setProgress((prev) => {
      const nextMastered =
        result.purity >= 80 && !prev.masteredShifts.includes(result.shiftId)
          ? [...prev.masteredShifts, result.shiftId]
          : prev.masteredShifts;
      return {
        bestScore: Math.max(prev.bestScore, result.score),
        bestPurity: Math.max(prev.bestPurity, result.purity),
        totalCo2SavedKg: Number((prev.totalCo2SavedKg + result.co2SavedKg).toFixed(2)),
        shiftsCompleted: prev.shiftsCompleted + 1,
        masteredShifts: nextMastered,
      };
    });
  };

  const handleAddTeamScore = (entry: Omit<ClassTeamScore, 'id'>) => {
    setTeamScores((prev) => [
      ...prev,
      {
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        ...entry,
      },
    ]);
  };

  const handleClearScores = () => {
    setTeamScores([]);
  };

  const handlePrimaryStart = () => {
    setActiveView('arena');
    setStartSignal((prev) => prev + 1);
  };

  const navItems: { id: ActiveView; label: string }[] = [
    { id: 'arena', label: 'Sorting Arena' },
    { id: 'lab', label: 'Lifecycle Lab' },
    { id: 'guide', label: 'Field Guide' },
    { id: 'teacher', label: 'Teacher Hub' },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-[#F4F6F5] text-[#16221D]">
      {/* Top Bar Contract: Zone 1 (Wordmark) — Zone 2 (4 nav links) — Zone 3 (1 primary CTA) */}
      <header className="bg-white border-b border-[#DCE3DF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
          <button
            type="button"
            onClick={() => setActiveView('arena')}
            className="text-xl font-bold font-display tracking-tight text-[#16221D] whitespace-nowrap shrink-0 cursor-pointer"
          >
            CycleShift
          </button>

          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-7 text-sm font-medium"
          >
            {navItems.map((item) => {
              const isActive = activeView === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveView(item.id)}
                  className={`py-1 border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'border-emerald-700 text-[#16221D] font-semibold'
                      : 'border-transparent text-[#4A5D54] hover:text-[#16221D] hover:border-[#C2CEC8]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={handlePrimaryStart}
              className="px-4 py-2 text-xs sm:text-sm font-semibold text-white bg-emerald-700 hover:bg-emerald-800 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:ring-offset-2"
            >
              Start Shift
            </button>
          </div>
        </div>

        {/* Mobile Secondary Navigation Row */}
        <nav
          aria-label="Mobile navigation"
          className="md:hidden border-t border-[#E6ECE8] px-4 py-2 flex items-center gap-4 overflow-x-auto text-xs font-medium"
        >
          {navItems.map((item) => {
            const isActive = activeView === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveView(item.id)}
                className={`py-1 border-b-2 whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive
                    ? 'border-emerald-700 text-[#16221D] font-semibold'
                    : 'border-transparent text-[#4A5D54]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>
      </header>

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {activeView === 'arena' && (
          <SortingArena
            progress={progress}
            onShiftComplete={handleShiftComplete}
            externalStartSignal={startSignal}
          />
        )}
        {activeView === 'lab' && <LifecycleLab />}
        {activeView === 'guide' && <FieldGuide />}
        {activeView === 'teacher' && (
          <TeacherHub
            teamScores={teamScores}
            onAddTeamScore={handleAddTeamScore}
            onClearScores={handleClearScores}
          />
        )}
      </main>

      <footer className="border-t border-[#DCE3DF] bg-white mt-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#4A5D54]">
          <span>CycleShift · Grade 10 Sustainability & Material Recovery Curriculum</span>
          <div className="flex items-center gap-5">
            <button
              type="button"
              onClick={() => setActiveView('guide')}
              className="hover:text-[#16221D] whitespace-nowrap cursor-pointer"
            >
              Field Guide
            </button>
            <button
              type="button"
              onClick={() => setActiveView('lab')}
              className="hover:text-[#16221D] whitespace-nowrap cursor-pointer"
            >
              Lifecycle Lab
            </button>
            <button
              type="button"
              onClick={() => setActiveView('teacher')}
              className="hover:text-[#16221D] whitespace-nowrap cursor-pointer"
            >
              Teacher Hub
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
