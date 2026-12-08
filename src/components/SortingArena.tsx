import React, { useState, useEffect, useRef, useCallback } from 'react';
import {
  Recycle,
  Leaf,
  Zap,
  Trash2,
  Droplets,
  Pause,
  Play,
  RotateCcw,
  Volume2,
  VolumeX,
  CheckCircle2,
  AlertTriangle,
  ArrowRight,
  Clock,
  Award,
} from 'lucide-react';
import {
  BINS,
  SHIFTS,
  WASTE_ITEMS,
  BinId,
  ShiftId,
  WasteItem,
} from '../data/wasteItems';
import { ItemIllustration } from './ItemIllustration';
import { soundFx } from '../utils/soundFx';

export type GameState = 'TITLE_MENU' | 'PLAYING' | 'PAUSED' | 'ROUND_SUMMARY';

export interface PlayerProgress {
  bestScore: number;
  bestPurity: number;
  totalCo2SavedKg: number;
  shiftsCompleted: number;
  masteredShifts: ShiftId[];
}

interface SortOutcome {
  item: WasteItem;
  chosenBin: BinId | 'missed';
  wasPrepped: boolean;
  isCorrect: boolean;
  reason: string;
}

interface SortingArenaProps {
  progress: PlayerProgress;
  onShiftComplete: (result: {
    shiftId: ShiftId;
    score: number;
    purity: number;
    co2SavedKg: number;
  }) => void;
  externalStartSignal: number;
}

const BIN_ICONS: Record<BinId, React.ReactNode> = {
  recycle: <Recycle className="w-5 h-5" />,
  compost: <Leaf className="w-5 h-5" />,
  ewaste: <Zap className="w-5 h-5" />,
  landfill: <Trash2 className="w-5 h-5" />,
};

function shuffleQueue(shiftId: ShiftId, count: number): WasteItem[] {
  const matching = WASTE_ITEMS.filter((item) => item.shifts.includes(shiftId));
  const extras = WASTE_ITEMS.filter((item) => !item.shifts.includes(shiftId));
  const pool = [...matching];

  const shuffle = <T,>(arr: T[]): T[] => {
    const copy = [...arr];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  };

  let ordered = shuffle(pool);
  if (ordered.length < count) {
    ordered = [...ordered, ...shuffle(extras)];
  }
  return ordered.slice(0, count);
}

export const SortingArena: React.FC<SortingArenaProps> = ({
  progress,
  onShiftComplete,
  externalStartSignal,
}) => {
  const [gameState, setGameState] = useState<GameState>('TITLE_MENU');
  const [selectedShift, setSelectedShift] = useState<ShiftId>('campus');
  const [timedMode, setTimedMode] = useState<boolean>(true);
  const [soundEnabled, setSoundEnabled] = useState<boolean>(true);

  const [queue, setQueue] = useState<WasteItem[]>([]);
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [isPrepped, setIsPrepped] = useState<boolean>(false);

  const [score, setScore] = useState<number>(0);
  const [streak, setStreak] = useState<number>(0);
  const [purity, setPurity] = useState<number>(100);
  const [co2Saved, setCo2Saved] = useState<number>(0);
  const [timeLeft, setTimeLeft] = useState<number>(75);
  const [beltProgress, setBeltProgress] = useState<number>(0); // 0 -> 100 across conveyor

  const [lastFeedback, setLastFeedback] = useState<{
    status: 'correct' | 'error' | 'prep';
    headline: string;
    detail: string;
  } | null>(null);

  const [outcomes, setOutcomes] = useState<SortOutcome[]>([]);
  const [dragOverBin, setDragOverBin] = useState<BinId | null>(null);
  const [heroImgFailed, setHeroImgFailed] = useState<boolean>(false);

  const shiftSpec = SHIFTS.find((s) => s.id === selectedShift) || SHIFTS[0];
  const activeItem = queue[currentIndex] || null;
  const upcomingItems = queue.slice(currentIndex + 1, currentIndex + 3);

  const completionRecordedRef = useRef<boolean>(false);

  const toggleSound = () => {
    const next = !soundEnabled;
    setSoundEnabled(next);
    soundFx.enabled = next;
  };

  const startShift = useCallback(
    (shiftId: ShiftId = selectedShift) => {
      const spec = SHIFTS.find((s) => s.id === shiftId) || SHIFTS[0];
      const nextQueue = shuffleQueue(shiftId, spec.itemCount);
      completionRecordedRef.current = false;
      setQueue(nextQueue);
      setCurrentIndex(0);
      setIsPrepped(false);
      setScore(0);
      setStreak(0);
      setPurity(100);
      setCo2Saved(0);
      setTimeLeft(spec.durationSec);
      setBeltProgress(0);
      setOutcomes([]);
      setLastFeedback(null);
      setGameState('PLAYING');
    },
    [selectedShift]
  );

  // Trigger start from top bar CTA if clicked while on menu or summary
  useEffect(() => {
    if (externalStartSignal > 0) {
      startShift(selectedShift);
    }
  }, [externalStartSignal, selectedShift, startShift]);

  const finishShift = useCallback(
    (finalScore: number, finalPurity: number, finalCo2: number) => {
      if (!completionRecordedRef.current) {
        completionRecordedRef.current = true;
        soundFx.playComplete();
        onShiftComplete({
          shiftId: selectedShift,
          score: finalScore,
          purity: finalPurity,
          co2SavedKg: finalCo2,
        });
      }
      setGameState('ROUND_SUMMARY');
    },
    [onShiftComplete, selectedShift]
  );

  const handlePrepItem = useCallback(() => {
    if (gameState !== 'PLAYING' || !activeItem || !activeItem.prep || isPrepped) {
      return;
    }
    soundFx.playPrep();
    setIsPrepped(true);
    setBeltProgress((prev) => Math.max(0, prev - 18)); // Slight extra buffer when prepping
    setLastFeedback({
      status: 'prep',
      headline: `Prepared: ${activeItem.prep.preppedName}`,
      detail: activeItem.prep.explanation,
    });
  }, [activeItem, gameState, isPrepped]);

  const handleSort = useCallback(
    (chosenBin: BinId | 'missed') => {
      if (gameState !== 'PLAYING' || !activeItem) return;

      const needsPrepFirst = Boolean(activeItem.prep && !isPrepped);
      const isRightDestination = chosenBin === activeItem.correctBin;

      let isCorrect = false;
      let headline = '';
      let detail = activeItem.scienceFact;
      let pointsDelta = 0;
      let purityDelta = 0;
      let co2Delta = 0;
      let nextStreak = streak;

      if (chosenBin === 'missed') {
        isCorrect = false;
        nextStreak = 0;
        purityDelta = -6;
        headline = `Missed on belt: ${activeItem.name}`;
        detail = `Correct stream: ${BINS.find((b) => b.id === activeItem.correctBin)?.label}. ${activeItem.scienceFact}`;
        soundFx.playWrong();
      } else if (isRightDestination && needsPrepFirst && chosenBin === 'recycle') {
        // Contamination error: tossed dirty/full container directly into Recycle
        isCorrect = false;
        nextStreak = 0;
        purityDelta = -8;
        headline = `Contamination Alert: ${activeItem.name}`;
        detail = `You chose the right bin, but forgot to "${activeItem.prep?.actionLabel}" first! ${activeItem.scienceFact}`;
        soundFx.playWrong();
      } else if (isRightDestination) {
        isCorrect = true;
        nextStreak = streak + 1;
        const multiplier = Math.min(4, 1 + Math.floor((nextStreak - 1) / 3));
        const prepBonus = isPrepped && activeItem.prep ? activeItem.prep.bonusPoints : 0;
        pointsDelta = (activeItem.points + prepBonus) * multiplier;
        purityDelta = purity < 100 ? 2 : 0;
        co2Delta = activeItem.co2eSavedKg;
        headline = `Sorted cleanly (+${pointsDelta} pts${multiplier > 1 ? ` · ${multiplier}x streak` : ''})`;
        soundFx.playCorrect(nextStreak);
      } else {
        isCorrect = false;
        nextStreak = 0;
        // Extra penalty for "wishcycling" into Recycle or tossing E-waste in regular bins
        const isWishcycling = chosenBin === 'recycle' && activeItem.correctBin !== 'recycle';
        const isHazardMiss = activeItem.correctBin === 'ewaste';
        purityDelta = isWishcycling || isHazardMiss ? -10 : -5;
        headline = isWishcycling
          ? `Wishcycling Trap: ${activeItem.name}`
          : isHazardMiss
          ? `Safety Hazard: ${activeItem.name}`
          : `Misrouted: ${activeItem.name}`;
        detail = `Belongs in ${BINS.find((b) => b.id === activeItem.correctBin)?.shortLabel}. ${activeItem.scienceFact}`;
        soundFx.playWrong();
      }

      const nextScore = Math.max(0, score + pointsDelta);
      const nextPurity = Math.max(0, Math.min(100, purity + purityDelta));
      const nextCo2 = Number((co2Saved + co2Delta).toFixed(2));

      setScore(nextScore);
      setStreak(nextStreak);
      setPurity(nextPurity);
      setCo2Saved(nextCo2);
      setLastFeedback({
        status: isCorrect ? 'correct' : 'error',
        headline,
        detail,
      });

      setOutcomes((prev) => [
        ...prev,
        {
          item: activeItem,
          chosenBin,
          wasPrepped: isPrepped,
          isCorrect,
          reason: detail,
        },
      ]);

      const nextIdx = currentIndex + 1;
      if (nextIdx >= queue.length) {
        finishShift(nextScore, nextPurity, nextCo2);
      } else {
        setCurrentIndex(nextIdx);
        setIsPrepped(false);
        setBeltProgress(0);
      }
    },
    [
      activeItem,
      co2Saved,
      currentIndex,
      finishShift,
      gameState,
      isPrepped,
      purity,
      queue.length,
      score,
      streak,
    ]
  );

  // Shift countdown timer + conveyor movement when in timed mode
  useEffect(() => {
    if (gameState !== 'PLAYING' || !timedMode) return;

    const tickMs = 100;
    const beltStepPerTick = selectedShift === 'circular' ? 1.15 : selectedShift === 'wishcycling' ? 0.95 : 0.78;

    const timer = window.setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 0.1) {
          finishShift(score, purity, co2Saved);
          return 0;
        }
        return Number((prev - 0.1).toFixed(1));
      });

      setBeltProgress((prev) => {
        const next = prev + beltStepPerTick;
        if (next >= 100) {
          return 100;
        }
        return next;
      });
    }, tickMs);

    return () => window.clearInterval(timer);
  }, [gameState, timedMode, selectedShift, finishShift, score, purity, co2Saved]);

  // Trigger missed item when beltProgress reaches 100
  useEffect(() => {
    if (gameState === 'PLAYING' && timedMode && beltProgress >= 100) {
      handleSort('missed');
    }
  }, [beltProgress, gameState, timedMode, handleSort]);

  // Keyboard shortcuts: 1-4 for bins, Space for prep, P for pause
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      if (gameState === 'PLAYING') {
        if (e.key === '1') handleSort('recycle');
        else if (e.key === '2') handleSort('compost');
        else if (e.key === '3') handleSort('ewaste');
        else if (e.key === '4') handleSort('landfill');
        else if (e.code === 'Space') {
          e.preventDefault();
          handlePrepItem();
        } else if (e.key.toLowerCase() === 'p') {
          setGameState('PAUSED');
        }
      } else if (gameState === 'PAUSED' && e.key.toLowerCase() === 'p') {
        setGameState('PLAYING');
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [gameState, handlePrepItem, handleSort]);

  const getRankLabel = (shiftsCount: number) => {
    if (shiftsCount >= 6) return 'Circular Systems Lead';
    if (shiftsCount >= 3) return 'Senior MRF Specialist';
    if (shiftsCount >= 1) return 'Certified Sorter';
    return 'Apprentice Operator';
  };

  if (gameState === 'TITLE_MENU') {
    return (
      <div className="space-y-8">
        {/* Hero Split */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-7 bg-white border border-[#DCE3DF] rounded-2xl p-8 flex flex-col justify-between">
            <div className="space-y-5">
              <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-emerald-800">
                <span>Grade 10 Environmental Science</span>
                <span aria-hidden="true">·</span>
                <span>Materials Recovery Simulation</span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-tight leading-[1.12] text-[#16221D] text-balance">
                Sort the stream. Keep the loop clean.
              </h1>

              <p className="text-[15px] sm:text-base text-[#4A5D54] leading-relaxed max-w-2xl">
                Step onto the conveyor line at a modern Materials Recovery Facility. Spot hidden
                wishcycling traps, prep contaminated containers before they ruin paper bales, and
                keep lithium hazards out of compaction trucks.
              </p>

              {/* Shift Selector */}
              <div className="pt-2 space-y-3">
                <div className="text-xs font-semibold text-[#4A5D54]">Select Shift Difficulty</div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {SHIFTS.map((shift) => {
                    const active = selectedShift === shift.id;
                    return (
                      <button
                        key={shift.id}
                        type="button"
                        onClick={() => setSelectedShift(shift.id)}
                        className={`text-left p-4 rounded-xl border transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 ${
                          active
                            ? 'bg-emerald-50/70 border-emerald-600 shadow-xs'
                            : 'bg-[#F8FAF9] border-[#DCE3DF] hover:border-[#9EB3A8]'
                        }`}
                      >
                        <div className="text-[11px] font-mono text-[#4A5D54]">{shift.levelLabel}</div>
                        <div className="text-sm font-bold text-[#16221D] mt-1">{shift.title}</div>
                        <div className="text-xs text-[#4A5D54] mt-1.5 leading-snug">
                          {shift.itemCount} items · {shift.durationSec}s
                        </div>
                      </button>
                    );
                  })}
                </div>
                <p className="text-xs text-[#4A5D54]">{shiftSpec.summary}</p>
              </div>
            </div>

            {/* Controls Row */}
            <div className="pt-6 mt-6 border-t border-[#E6ECE8] flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-3">
                <div className="inline-flex items-center p-1 bg-[#EFF3F1] rounded-lg">
                  <button
                    type="button"
                    onClick={() => setTimedMode(true)}
                    className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      timedMode
                        ? 'bg-white text-[#16221D] shadow-xs'
                        : 'text-[#4A5D54] hover:text-[#16221D]'
                    }`}
                  >
                    Timed Shift
                  </button>
                  <button
                    type="button"
                    onClick={() => setTimedMode(false)}
                    className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      !timedMode
                        ? 'bg-white text-[#16221D] shadow-xs'
                        : 'text-[#4A5D54] hover:text-[#16221D]'
                    }`}
                  >
                    Classroom Untimed
                  </button>
                </div>

                <button
                  type="button"
                  onClick={toggleSound}
                  className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-[#4A5D54] bg-[#F8FAF9] border border-[#DCE3DF] rounded-lg hover:text-[#16221D] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
                  <span>{soundEnabled ? 'Audio On' : 'Muted'}</span>
                </button>
              </div>

              <button
                type="button"
                onClick={() => startShift(selectedShift)}
                className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-emerald-700 hover:bg-emerald-800 rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:ring-offset-2"
              >
                <span>Start Shift</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 bg-white border border-[#DCE3DF] rounded-2xl overflow-hidden flex flex-col">
            {!heroImgFailed ? (
              <img
                src="/src/assets/images/hero_recycling_lab_1796708634332.jpg"
                alt="Bright modern materials recovery sorting facility with inspection conveyor and color-coded sorting bays"
                referrerPolicy="no-referrer"
                onError={() => setHeroImgFailed(true)}
                className="w-full h-64 lg:h-full object-cover"
              />
            ) : (
              <div className="w-full h-64 lg:h-full bg-gradient-to-br from-emerald-50 via-sky-50 to-slate-100 flex flex-col items-center justify-center p-8 text-center">
                <Recycle className="w-12 h-12 text-emerald-700 mb-3" />
                <div className="text-base font-bold text-[#16221D]">Materials Recovery Bay</div>
                <p className="text-xs text-[#4A5D54] mt-1 max-w-xs">
                  Interactive 4-stream sorting line with prep & contamination detection
                </p>
              </div>
            )}
          </div>
        </section>

        {/* 4-Column Personal Progress KPI Strip */}
        <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white border border-[#DCE3DF] rounded-xl p-5">
            <div className="text-xs font-medium text-[#4A5D54]">Personal Best Score</div>
            <div className="text-2xl font-bold font-mono tabular-nums text-[#16221D] mt-1">
              {progress.bestScore.toLocaleString()}
            </div>
          </div>
          <div className="bg-white border border-[#DCE3DF] rounded-xl p-5">
            <div className="text-xs font-medium text-[#4A5D54]">Peak Batch Purity</div>
            <div className="text-2xl font-bold font-mono tabular-nums text-[#16221D] mt-1">
              {progress.bestPurity}%
            </div>
          </div>
          <div className="bg-white border border-[#DCE3DF] rounded-xl p-5">
            <div className="text-xs font-medium text-[#4A5D54]">Total CO2e Avoided</div>
            <div className="text-2xl font-bold font-mono tabular-nums text-emerald-700 mt-1">
              {progress.totalCo2SavedKg.toFixed(2)} kg
            </div>
          </div>
          <div className="bg-white border border-[#DCE3DF] rounded-xl p-5">
            <div className="text-xs font-medium text-[#4A5D54]">Operator Rank</div>
            <div className="text-lg font-bold text-[#16221D] mt-1.5 truncate">
              {getRankLabel(progress.shiftsCompleted)}
            </div>
          </div>
        </section>
      </div>
    );
  }

  if (gameState === 'ROUND_SUMMARY') {
    const correctCount = outcomes.filter((o) => o.isCorrect).length;
    const accuracy = outcomes.length > 0 ? Math.round((correctCount / outcomes.length) * 100) : 0;
    const grade =
      purity >= 92 && accuracy >= 90
        ? 'S'
        : purity >= 80 && accuracy >= 75
        ? 'A'
        : purity >= 65
        ? 'B'
        : 'C';
    const phoneCharges = Math.round(co2Saved * 122);
    const mistakes = outcomes.filter((o) => !o.isCorrect);

    return (
      <div className="space-y-6">
        <div className="bg-white border border-[#DCE3DF] rounded-2xl p-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-6 border-b border-[#E6ECE8]">
            <div>
              <div className="text-xs font-medium text-emerald-800">
                {shiftSpec.title} · Shift Complete
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#16221D] mt-1">
                Shift Debrief & Impact Report
              </h2>
            </div>

            <div className="flex items-center gap-4">
              <div className="text-right">
                <div className="text-xs text-[#4A5D54]">Facility Grade</div>
                <div className="text-4xl font-bold font-display text-emerald-700 tabular-nums">
                  {grade}
                </div>
              </div>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => startShift(selectedShift)}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-emerald-700 hover:bg-emerald-800 rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>Play Again</span>
                </button>
                <button
                  type="button"
                  onClick={() => setGameState('TITLE_MENU')}
                  className="px-4 py-2.5 text-sm font-semibold text-[#16221D] bg-[#F4F6F5] hover:bg-[#E7ECEA] border border-[#DCE3DF] rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Change Shift
                </button>
              </div>
            </div>
          </div>

          {/* 4 Summary Metrics */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 pt-6">
            <div className="p-4 rounded-xl bg-[#F8FAF9] border border-[#E6ECE8]">
              <div className="text-xs text-[#4A5D54]">Final Score</div>
              <div className="text-2xl font-bold font-mono tabular-nums text-[#16221D] mt-1">
                {score.toLocaleString()}
              </div>
            </div>
            <div className="p-4 rounded-xl bg-[#F8FAF9] border border-[#E6ECE8]">
              <div className="text-xs text-[#4A5D54]">Batch Purity</div>
              <div className="text-2xl font-bold font-mono tabular-nums text-sky-700 mt-1">
                {purity}%
              </div>
              <div className="text-xs text-[#4A5D54] mt-0.5">
                {correctCount} of {outcomes.length} sorted cleanly
              </div>
            </div>
            <div className="p-4 rounded-xl bg-[#F8FAF9] border border-[#E6ECE8]">
              <div className="text-xs text-[#4A5D54]">Emissions Avoided</div>
              <div className="text-2xl font-bold font-mono tabular-nums text-emerald-700 mt-1">
                {co2Saved.toFixed(2)} kg CO2e
              </div>
            </div>
            <div className="p-4 rounded-xl bg-[#F8FAF9] border border-[#E6ECE8]">
              <div className="text-xs text-[#4A5D54]">Energy Equivalent</div>
              <div className="text-2xl font-bold font-mono tabular-nums text-[#16221D] mt-1">
                {phoneCharges} phones
              </div>
              <div className="text-xs text-[#4A5D54] mt-0.5">charged from energy saved</div>
            </div>
          </div>
        </div>

        {/* Mistake Review for Classroom Discussion */}
        <div className="bg-white border border-[#DCE3DF] rounded-2xl p-6 sm:p-8">
          <div className="flex items-center justify-between gap-4 mb-5">
            <div>
              <h3 className="text-lg font-bold text-[#16221D]">
                {mistakes.length === 0
                  ? 'Zero-Contamination Shift!'
                  : `Contamination & Misroute Review (${mistakes.length})`}
              </h3>
              <p className="text-sm text-[#4A5D54]">
                {mistakes.length === 0
                  ? 'Every item reached its correct destination without fouling the recovery stream.'
                  : 'Review these tricky items with your class to eliminate wishcycling.'}
              </p>
            </div>
            <Award className="w-6 h-6 text-emerald-700 shrink-0" />
          </div>

          {mistakes.length > 0 && (
            <div className="divide-y divide-[#E6ECE8]">
              {mistakes.map((m, i) => {
                const correctLabel = BINS.find((b) => b.id === m.item.correctBin)?.shortLabel;
                const chosenLabel =
                  m.chosenBin === 'missed'
                    ? 'Missed on belt'
                    : BINS.find((b) => b.id === m.chosenBin)?.shortLabel;

                return (
                  <div key={`${m.item.id}-${i}`} className="py-4 flex flex-col sm:flex-row sm:items-center gap-4">
                    <div className="w-14 h-14 rounded-xl bg-[#F8FAF9] border border-[#DCE3DF] flex items-center justify-center shrink-0">
                      <ItemIllustration kind={m.item.illustrationKey} className="w-11 h-11" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-bold text-sm text-[#16221D]">{m.item.name}</span>
                        <span className="text-xs text-[#4A5D54]">·</span>
                        <span className="text-xs font-mono text-red-700">Your choice: {chosenLabel}</span>
                        <span className="text-xs text-[#4A5D54]">→</span>
                        <span className="text-xs font-mono font-semibold text-emerald-800">
                          Correct: {correctLabel}
                          {m.item.prep && !m.wasPrepped ? ` (after ${m.item.prep.actionLabel})` : ''}
                        </span>
                      </div>
                      <p className="text-sm text-[#4A5D54] mt-1 leading-relaxed">{m.reason}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    );
  }

  // PLAYING or PAUSED
  return (
    <div className="space-y-5 relative">
      {/* Unobtrusive Top Game HUD */}
      <div className="bg-white border border-[#DCE3DF] rounded-xl px-5 py-3.5 flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-6">
          <div>
            <div className="text-[11px] font-medium text-[#4A5D54]">Score</div>
            <div className="text-lg font-bold font-mono tabular-nums text-[#16221D]">
              {score.toLocaleString()}
              {streak >= 3 && (
                <span className="ml-2 text-xs font-semibold text-emerald-700">
                  {Math.min(4, 1 + Math.floor((streak - 1) / 3))}x streak
                </span>
              )}
            </div>
          </div>

          <div>
            <div className="text-[11px] font-medium text-[#4A5D54]">Batch Purity</div>
            <div className="flex items-center gap-2 mt-0.5">
              <span
                className={`text-lg font-bold font-mono tabular-nums ${
                  purity >= 80 ? 'text-emerald-700' : purity >= 60 ? 'text-amber-700' : 'text-red-700'
                }`}
              >
                {purity}%
              </span>
              <span className="text-xs text-[#4A5D54]">
                {purity >= 85 ? 'CLEAN' : purity >= 65 ? 'AT RISK' : 'REJECTED'}
              </span>
            </div>
          </div>

          <div>
            <div className="text-[11px] font-medium text-[#4A5D54]">CO2e Saved</div>
            <div className="text-lg font-bold font-mono tabular-nums text-sky-700">
              {co2Saved.toFixed(2)} kg
            </div>
          </div>

          <div>
            <div className="text-[11px] font-medium text-[#4A5D54]">Progress</div>
            <div className="text-lg font-bold font-mono tabular-nums text-[#16221D]">
              {currentIndex + 1} / {queue.length}
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3">
          {timedMode ? (
            <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#F4F6F5] border border-[#DCE3DF] text-sm font-mono font-semibold tabular-nums text-[#16221D]">
              <Clock className="w-4 h-4 text-[#4A5D54]" />
              <span>{Math.ceil(timeLeft)}s</span>
            </div>
          ) : (
            <span className="text-xs font-medium text-[#4A5D54]">Untimed Classroom Pace</span>
          )}

          <button
            type="button"
            onClick={toggleSound}
            aria-label={soundEnabled ? 'Mute sound effects' : 'Enable sound effects'}
            className="p-2 rounded-lg border border-[#DCE3DF] text-[#4A5D54] hover:text-[#16221D] hover:bg-[#F8FAF9] transition-colors cursor-pointer"
          >
            {soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
          </button>

          <button
            type="button"
            onClick={() => setGameState(gameState === 'PAUSED' ? 'PLAYING' : 'PAUSED')}
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-[#16221D] bg-[#F8FAF9] border border-[#DCE3DF] rounded-lg hover:bg-[#EFF3F1] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {gameState === 'PAUSED' ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
            <span>{gameState === 'PAUSED' ? 'Resume' : 'Pause'}</span>
          </button>
        </div>
      </div>

      {/* Main Conveyor Stage */}
      <div className="bg-white border border-[#DCE3DF] rounded-2xl p-6 sm:p-8 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="text-xs font-medium text-[#4A5D54]">
              Active Inspection Station · Drag item to a bin, click a bin, or press keys 1–4
            </div>
            <h2 className="text-xl font-bold text-[#16221D] mt-0.5">{shiftSpec.title}</h2>
          </div>

          {upcomingItems.length > 0 && (
            <div className="flex items-center gap-2 text-xs text-[#4A5D54]">
              <span>Next on belt:</span>
              <span className="font-medium text-[#16221D]">
                {upcomingItems.map((u) => u.name).join(' · ')}
              </span>
            </div>
          )}
        </div>

        {/* Conveyor Track */}
        <div className="relative rounded-2xl border border-[#CBD5D0] bg-[#E8EEEC] p-5 sm:p-7 overflow-hidden">
          <div
            className={`absolute inset-0 conveyor-track pointer-events-none ${
              gameState === 'PAUSED' || !timedMode ? 'conveyor-track-paused' : ''
            }`}
          />

          {/* Belt Progress Bar (only in timed mode) */}
          {timedMode && (
            <div className="relative z-10 w-full h-1.5 bg-[#D3DDD8] rounded-full overflow-hidden mb-5">
              <div
                className={`h-full transition-all duration-100 ${
                  beltProgress > 75 ? 'bg-red-600' : beltProgress > 50 ? 'bg-amber-500' : 'bg-emerald-600'
                }`}
                style={{ width: `${Math.min(100, beltProgress)}%` }}
              />
            </div>
          )}

          {activeItem && (
            <div className="relative z-10 flex flex-col md:flex-row items-center justify-center gap-6">
              <div
                draggable={gameState === 'PLAYING'}
                onDragStart={(e) => {
                  e.dataTransfer.setData('text/plain', activeItem.id);
                  e.dataTransfer.effectAllowed = 'move';
                }}
                className="bg-white border-2 border-[#16221D]/15 rounded-2xl p-6 shadow-sm flex flex-col sm:flex-row items-center gap-5 max-w-xl w-full cursor-grab active:cursor-grabbing transition-transform duration-150 hover:-translate-y-0.5"
              >
                <div className="w-24 h-24 rounded-xl bg-[#F4F6F5] border border-[#DCE3DF] flex items-center justify-center shrink-0">
                  <ItemIllustration
                    kind={activeItem.illustrationKey}
                    prepped={isPrepped}
                    className="w-20 h-20"
                  />
                </div>

                <div className="flex-1 text-center sm:text-left">
                  <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 text-xs font-mono text-[#4A5D54]">
                    <span>{activeItem.resinOrCode}</span>
                    <span aria-hidden="true">·</span>
                    <span>{activeItem.material}</span>
                  </div>

                  <h3 className="text-xl sm:text-2xl font-bold text-[#16221D] mt-1">
                    {isPrepped && activeItem.prep ? activeItem.prep.preppedName : activeItem.name}
                  </h3>

                  {activeItem.prep && (
                    <div className="mt-3">
                      {!isPrepped ? (
                        <button
                          type="button"
                          onClick={handlePrepItem}
                          className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-amber-950 bg-amber-100 hover:bg-amber-200 border border-amber-300 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          <Droplets className="w-4 h-4 text-amber-800" />
                          <span>
                            {activeItem.prep.actionLabel} [Space] (+{activeItem.prep.bonusPoints} pts)
                          </span>
                        </button>
                      ) : (
                        <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700">
                          <CheckCircle2 className="w-4 h-4" />
                          <span>Prepped & clean for recovery</span>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* 4 Destination Sorting Bins */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {BINS.map((bin) => {
            const isHovered = dragOverBin === bin.id;
            return (
              <button
                key={bin.id}
                type="button"
                onClick={() => handleSort(bin.id)}
                onDragOver={(e) => {
                  e.preventDefault();
                  setDragOverBin(bin.id);
                }}
                onDragLeave={() => setDragOverBin(null)}
                onDrop={(e) => {
                  e.preventDefault();
                  setDragOverBin(null);
                  handleSort(bin.id);
                }}
                className={`group text-left p-5 rounded-xl border-2 transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 ${bin.bgClass} ${bin.borderClass} ${bin.textClass} ${bin.ringClass} ${
                  isHovered ? 'scale-[1.02] shadow-md' : 'hover:-translate-y-0.5'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-2 font-bold text-base">
                    {BIN_ICONS[bin.id]}
                    <span>{bin.shortLabel}</span>
                  </span>
                  <span className="text-xs font-mono font-semibold opacity-75">
                    Key {bin.keyShortcut}
                  </span>
                </div>
                <p className="text-xs mt-2 opacity-85 leading-snug">{bin.subtitle}</p>
              </button>
            );
          })}
        </div>

        {/* Immediate Science Feedback Strip */}
        <div className="min-h-[68px] rounded-xl border border-[#E6ECE8] bg-[#F8FAF9] px-5 py-3.5 flex items-start gap-3">
          {!lastFeedback ? (
            <p className="text-sm text-[#4A5D54]">
              Watch for containers with food or liquid inside—prep them with{' '}
              <span className="font-mono font-semibold text-[#16221D]">Space</span> before tossing
              into Recycle so you do not contaminate paper bales.
            </p>
          ) : (
            <>
              {lastFeedback.status === 'correct' && (
                <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" />
              )}
              {lastFeedback.status === 'prep' && (
                <Droplets className="w-5 h-5 text-sky-700 shrink-0 mt-0.5" />
              )}
              {lastFeedback.status === 'error' && (
                <AlertTriangle className="w-5 h-5 text-red-700 shrink-0 mt-0.5" />
              )}
              <div>
                <div
                  className={`text-sm font-bold ${
                    lastFeedback.status === 'correct'
                      ? 'text-emerald-800'
                      : lastFeedback.status === 'prep'
                      ? 'text-sky-900'
                      : 'text-red-800'
                  }`}
                >
                  {lastFeedback.headline}
                </div>
                <p className="text-sm text-[#4A5D54] mt-0.5 leading-snug">{lastFeedback.detail}</p>
              </div>
            </>
          )}
        </div>
      </div>

      {/* Pause Modal Overlay */}
      {gameState === 'PAUSED' && (
        <div className="fixed inset-0 z-40 bg-[#16221D]/45 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white border border-[#DCE3DF] rounded-2xl p-8 max-w-md w-full text-center space-y-5 shadow-xl">
            <h3 className="text-2xl font-bold text-[#16221D]">Conveyor Paused</h3>
            <p className="text-sm text-[#4A5D54]">
              Take a moment to discuss the current item with the class or inspect its material code.
            </p>
            <div className="flex items-center justify-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => setGameState('PLAYING')}
                className="px-5 py-2.5 text-sm font-semibold text-white bg-emerald-700 hover:bg-emerald-800 rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Resume Shift
              </button>
              <button
                type="button"
                onClick={() => setGameState('TITLE_MENU')}
                className="px-4 py-2.5 text-sm font-semibold text-[#16221D] bg-[#F4F6F5] hover:bg-[#E7ECEA] border border-[#DCE3DF] rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Exit to Menu
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
