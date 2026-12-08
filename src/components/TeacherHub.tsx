import React, { useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Eye,
  Plus,
  Trash2,
  CheckCircle2,
  MessageSquare,
} from 'lucide-react';
import { CLASSROOM_POLLS, BINS } from '../data/wasteItems';

export interface ClassTeamScore {
  id: string;
  teamName: string;
  score: number;
  purity: number;
}

interface TeacherHubProps {
  teamScores: ClassTeamScore[];
  onAddTeamScore: (entry: Omit<ClassTeamScore, 'id'>) => void;
  onClearScores: () => void;
}

export const TeacherHub: React.FC<TeacherHubProps> = ({
  teamScores,
  onAddTeamScore,
  onClearScores,
}) => {
  const [pollIndex, setPollIndex] = useState<number>(0);
  const [revealed, setRevealed] = useState<boolean>(false);
  const [teamName, setTeamName] = useState<string>('');
  const [teamScoreInput, setTeamScoreInput] = useState<string>('');
  const [teamPurityInput, setTeamPurityInput] = useState<string>('90');

  const poll = CLASSROOM_POLLS[pollIndex];
  const correctBinObj = BINS.find((b) => b.id === poll.correctBin);

  const handleNextPoll = () => {
    setRevealed(false);
    setPollIndex((prev) => (prev + 1) % CLASSROOM_POLLS.length);
  };

  const handlePrevPoll = () => {
    setRevealed(false);
    setPollIndex((prev) => (prev - 1 + CLASSROOM_POLLS.length) % CLASSROOM_POLLS.length);
  };

  const handleSubmitTeam = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanName = teamName.trim();
    const parsedScore = Number(teamScoreInput);
    const parsedPurity = Math.max(0, Math.min(100, Number(teamPurityInput) || 0));
    if (!cleanName || Number.isNaN(parsedScore)) return;

    onAddTeamScore({
      teamName: cleanName,
      score: Math.max(0, Math.round(parsedScore)),
      purity: Math.round(parsedPurity),
    });
    setTeamName('');
    setTeamScoreInput('');
  };

  const sortedTeams = [...teamScores].sort((a, b) => b.score - a.score);

  return (
    <div className="space-y-8">
      {/* Projector Challenge Mode */}
      <section className="bg-white border border-[#DCE3DF] rounded-2xl p-6 sm:p-8 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-[#E6ECE8]">
          <div>
            <div className="text-xs font-medium text-emerald-800">
              Classroom Projector Mode · Question {pollIndex + 1} of {CLASSROOM_POLLS.length}
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold text-[#16221D] mt-1">
              Live Class Poll: Spot the Science
            </h1>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handlePrevPoll}
              aria-label="Previous classroom question"
              className="p-2.5 rounded-xl border border-[#DCE3DF] bg-[#F8FAF9] hover:bg-[#EFF3F1] text-[#16221D] transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={handleNextPoll}
              aria-label="Next classroom question"
              className="p-2.5 rounded-xl border border-[#DCE3DF] bg-[#F8FAF9] hover:bg-[#EFF3F1] text-[#16221D] transition-colors cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="space-y-4">
          <div className="text-xs font-mono text-[#4A5D54]">{poll.itemSubtitle}</div>
          <h2 className="text-xl sm:text-2xl font-bold text-[#16221D] leading-snug max-w-3xl">
            {poll.prompt}
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
            {poll.options.map((opt, idx) => {
              const isCorrect = opt.bin === poll.correctBin;
              return (
                <div
                  key={opt.label}
                  className={`p-4 rounded-xl border transition-colors ${
                    revealed && isCorrect
                      ? 'bg-emerald-50 border-emerald-600 text-emerald-950'
                      : revealed
                      ? 'bg-[#F8FAF9] border-[#E6ECE8] text-[#6E8077]'
                      : 'bg-[#F8FAF9] border-[#DCE3DF] text-[#16221D]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-mono font-semibold text-[#4A5D54]">
                      Option {String.fromCharCode(65 + idx)}
                    </span>
                    {revealed && isCorrect && (
                      <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-800">
                        <CheckCircle2 className="w-4 h-4" />
                        <span>Correct</span>
                      </span>
                    )}
                  </div>
                  <div className="text-sm sm:text-base font-semibold mt-1">{opt.label}</div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => setRevealed((prev) => !prev)}
            className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-emerald-700 hover:bg-emerald-800 rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Eye className="w-4 h-4" />
            <span>{revealed ? 'Hide Answer' : 'Reveal Answer & Science'}</span>
          </button>

          {revealed && correctBinObj && (
            <span className="text-xs font-mono font-semibold text-emerald-800">
              Destination Stream: {correctBinObj.label}
            </span>
          )}
        </div>

        {revealed && (
          <div className="p-5 rounded-xl bg-[#F8FAF9] border border-emerald-200 space-y-3">
            <div>
              <div className="text-xs font-bold text-emerald-800">Science Explanation</div>
              <p className="text-sm text-[#16221D] mt-1 leading-relaxed">{poll.scienceTakeaway}</p>
            </div>
            <div className="pt-2 border-t border-[#E6ECE8] flex items-start gap-2.5">
              <MessageSquare className="w-4 h-4 text-sky-700 shrink-0 mt-0.5" />
              <div>
                <div className="text-xs font-bold text-sky-900">Class Discussion Prompt</div>
                <p className="text-sm text-[#4A5D54] mt-0.5">{poll.discussionQuestion}</p>
              </div>
            </div>
          </div>
        )}
      </section>

      {/* Bottom Split: Classroom Team Scoreboard + Curriculum Talking Points */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Team Scoreboard */}
        <section className="lg:col-span-6 bg-white border border-[#DCE3DF] rounded-2xl p-6 sm:p-7 space-y-5">
          <div className="flex items-center justify-between gap-4">
            <div>
              <h3 className="text-lg font-bold text-[#16221D]">Class Team Scoreboard</h3>
              <p className="text-xs text-[#4A5D54] mt-0.5">
                Log student pair or table scores during Sorting Arena shifts.
              </p>
            </div>
            {teamScores.length > 0 && (
              <button
                type="button"
                onClick={onClearScores}
                className="inline-flex items-center gap-1 text-xs font-semibold text-red-700 hover:text-red-800 cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Clear</span>
              </button>
            )}
          </div>

          <form onSubmit={handleSubmitTeam} className="grid grid-cols-1 sm:grid-cols-12 gap-2.5">
            <input
              type="text"
              value={teamName}
              onChange={(e) => setTeamName(e.target.value)}
              placeholder="Team or student name"
              aria-label="Team or student name"
              className="sm:col-span-5 px-3 py-2 text-sm bg-[#F8FAF9] border border-[#DCE3DF] rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-600"
            />
            <input
              type="number"
              value={teamScoreInput}
              onChange={(e) => setTeamScoreInput(e.target.value)}
              placeholder="Score"
              aria-label="Team score"
              className="sm:col-span-3 px-3 py-2 text-sm bg-[#F8FAF9] border border-[#DCE3DF] rounded-lg font-mono tabular-nums focus:outline-none focus:ring-2 focus:ring-emerald-600"
            />
            <input
              type="number"
              min={0}
              max={100}
              value={teamPurityInput}
              onChange={(e) => setTeamPurityInput(e.target.value)}
              placeholder="Purity %"
              aria-label="Batch purity percentage"
              className="sm:col-span-2 px-3 py-2 text-sm bg-[#F8FAF9] border border-[#DCE3DF] rounded-lg font-mono tabular-nums focus:outline-none focus:ring-2 focus:ring-emerald-600"
            />
            <button
              type="submit"
              className="sm:col-span-2 inline-flex items-center justify-center gap-1 px-3 py-2 text-xs font-semibold text-white bg-[#16221D] hover:bg-emerald-800 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Log</span>
            </button>
          </form>

          {sortedTeams.length === 0 ? (
            <div className="p-6 rounded-xl bg-[#F8FAF9] border border-[#E6ECE8] text-center text-xs text-[#4A5D54]">
              No class scores logged yet. Have students run a Sorting Arena shift and record
              their Score and Batch Purity here.
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-[#E6ECE8] text-xs text-[#4A5D54]">
                    <th className="py-2 font-medium">Rank</th>
                    <th className="py-2 font-medium">Team</th>
                    <th className="py-2 font-medium text-right">Purity</th>
                    <th className="py-2 font-medium text-right">Score</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E6ECE8]">
                  {sortedTeams.map((entry, idx) => (
                    <tr key={entry.id}>
                      <td className="py-2.5 font-mono text-xs text-[#4A5D54] tabular-nums">
                        {idx + 1}
                      </td>
                      <td className="py-2.5 font-semibold text-[#16221D]">{entry.teamName}</td>
                      <td className="py-2.5 font-mono text-right tabular-nums text-emerald-700">
                        {entry.purity}%
                      </td>
                      <td className="py-2.5 font-mono font-bold text-right tabular-nums text-[#16221D]">
                        {entry.score.toLocaleString()}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>

        {/* Grade 10 Curriculum Lesson Flow */}
        <section className="lg:col-span-6 bg-white border border-[#DCE3DF] rounded-2xl p-6 sm:p-7 space-y-4">
          <h3 className="text-lg font-bold text-[#16221D]">45-Minute Lesson Plan Guide</h3>
          <div className="divide-y divide-[#E6ECE8] text-sm">
            <div className="py-3">
              <div className="text-xs font-mono text-emerald-800">01 · Warm-Up (10 min)</div>
              <div className="font-semibold text-[#16221D] mt-0.5">
                Projector Challenge: Expose Wishcycling Myths
              </div>
              <p className="text-xs text-[#4A5D54] mt-1 leading-relaxed">
                Run 3–4 polls above on the board. Ask students why black plastic, coffee cups, and
                thermal receipts fool consumers into contaminating blue bins.
              </p>
            </div>
            <div className="py-3">
              <div className="text-xs font-mono text-emerald-800">02 · Active Play (15 min)</div>
              <div className="font-semibold text-[#16221D] mt-0.5">
                Sorting Arena Shifts (Pairs or Individual)
              </div>
              <p className="text-xs text-[#4A5D54] mt-1 leading-relaxed">
                Have students complete Shift 01 & Shift 02, aiming for &ge;85% Batch Purity. Emphasize
                using the Prep step to rinse jars and empty cans before sorting.
              </p>
            </div>
            <div className="py-3">
              <div className="text-xs font-mono text-emerald-800">03 · Lab Analysis (12 min)</div>
              <div className="font-semibold text-[#16221D] mt-0.5">
                Lifecycle Lab: Closed-Loop vs. Downcycling
              </div>
              <p className="text-xs text-[#4A5D54] mt-1 leading-relaxed">
                Have students compare 1,000 kg of Aluminum vs. PET #1 Plastic in the Lifecycle Lab
                and observe what happens when Contamination crosses the 20% MRF rejection threshold.
              </p>
            </div>
            <div className="pt-3">
              <div className="text-xs font-mono text-emerald-800">04 · Exit Ticket (8 min)</div>
              <div className="font-semibold text-[#16221D] mt-0.5">
                Design a Campus Waste Audit Improvement
              </div>
              <p className="text-xs text-[#4A5D54] mt-1 leading-relaxed">
                Students inspect their own cafeteria waste and propose one signage or packaging change
                using evidence from the Field Guide.
              </p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};
