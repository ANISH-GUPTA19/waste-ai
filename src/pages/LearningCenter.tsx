import React, { useState } from 'react';
import {
  BookOpen,
  CheckCircle2,
  Cpu,
  GraduationCap,
  Leaf,
  Lightbulb,
  Recycle,
  RefreshCw,
  ShieldAlert,
  XCircle,
} from 'lucide-react';
import { DAILY_ECO_TIPS, QUIZ_QUESTIONS } from '../data/quizQuestions';
import { useWasteWiseStore } from '../hooks/useWasteWiseStore';

const LEARNING_MODULES = [
  {
    title: 'Waste Segregation Basics',
    badge: 'Foundation',
    icon: Recycle,
    summary:
      'Keep wet organic waste separate from dry recyclables (clean paper, cardboard, metal, rigid plastics, glass) and isolate hazardous items like batteries.',
    keyPoint: 'Mixing wet food into dry bins ruins paper and cardboard batches.',
  },
  {
    title: 'Recycling Facts & Myths',
    badge: 'Material Science',
    icon: BookOpen,
    summary:
      'Not every item with a triangle logo is accepted locally. Cleanliness, moisture, and resin type determine whether a facility can recover the material.',
    keyPoint: 'Aluminum can be recycled repeatedly with ~95% energy savings compared to raw ore.',
  },
  {
    title: 'Home & Campus Composting',
    badge: 'Organics',
    icon: Leaf,
    summary:
      'Composting balances nitrogen-rich "greens" (vegetable peels, coffee grounds) with carbon-rich "browns" (dry leaves, shredded plain paper) plus air and moisture.',
    keyPoint: 'Diverting organics prevents landfill methane emissions and enriches soil.',
  },
  {
    title: 'E-Waste Awareness & Safety',
    badge: 'Hazardous Care',
    icon: Cpu,
    summary:
      'Old phones, chargers, power banks, and lithium batteries contain toxic metals and fire risks. Always route them to authorized e-waste collection centers.',
    keyPoint: 'Tape battery terminals and factory-reset devices before drop-off.',
  },
  {
    title: 'Plastic Pollution Awareness',
    badge: 'Reduction',
    icon: ShieldAlert,
    summary:
      'Single-use sachets and films rarely get recycled and fragment into persistent microplastics in soil and rivers.',
    keyPoint: 'Reducing single-use packaging has a bigger impact than recycling alone.',
  },
  {
    title: 'Sustainable Daily Habits',
    badge: 'Action',
    icon: Lightbulb,
    summary:
      'Follow the hierarchy: Refuse unnecessary disposables, Reduce consumption, Reuse durable containers, and Recycle or Compost what remains.',
    keyPoint: 'Small daily habits compound across classrooms, dorms, and households.',
  },
];

export const LearningCenter: React.FC = () => {
  const { data, recordQuizResult } = useWasteWiseStore();

  const [tipIndex, setTipIndex] = useState(0);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [quizFinished, setQuizFinished] = useState(false);

  const currentQuestion = QUIZ_QUESTIONS[currentIdx];
  const hasAnswered = selectedOption !== null;

  const handleSelectOption = (optionIndex: number) => {
    if (hasAnswered) return;
    setSelectedOption(optionIndex);
    if (optionIndex === currentQuestion.correctIndex) {
      setScore((prev) => prev + 1);
    }
  };

  const handleNextQuestion = () => {
    if (currentIdx + 1 < QUIZ_QUESTIONS.length) {
      setCurrentIdx((prev) => prev + 1);
      setSelectedOption(null);
    } else {
      setQuizFinished(true);
      recordQuizResult(score, QUIZ_QUESTIONS.length);
    }
  };

  const handleRetryQuiz = () => {
    setCurrentIdx(0);
    setSelectedOption(null);
    setScore(0);
    setQuizFinished(false);
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h2 className="text-2xl font-bold text-[#14532D]">Learning Center</h2>
          <p className="mt-1 text-sm text-[#64748B]">
            Build practical environmental literacy with bite-sized lessons and an interactive quiz.
          </p>
        </div>

        {data.quizProgress.attempts > 0 && (
          <div className="rounded-xl border border-[#E2E8F0] bg-white px-4 py-2 text-xs text-[#172B22] shadow-card">
            Best Quiz Score:{' '}
            <strong className="text-[#166534]">
              {data.quizProgress.bestScore} / {data.quizProgress.totalQuestions}
            </strong>{' '}
            ({data.quizProgress.attempts} {data.quizProgress.attempts === 1 ? 'attempt' : 'attempts'})
          </div>
        )}
      </div>

      {/* Daily Environmental Tip */}
      <section className="card-surface flex flex-col justify-between gap-4 bg-gradient-to-r from-[#F0FDF4] to-white p-5 sm:flex-row sm:items-center">
        <div className="flex items-start gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#166534] text-[#22C55E]">
            <Lightbulb className="h-5 w-5" aria-hidden="true" />
          </div>
          <div>
            <p className="text-xs font-bold uppercase tracking-wide text-[#166534]">
              Daily Environmental Tip ({tipIndex + 1} / {DAILY_ECO_TIPS.length})
            </p>
            <p className="mt-1 text-sm font-medium text-[#172B22]">{DAILY_ECO_TIPS[tipIndex]}</p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => setTipIndex((prev) => (prev + 1) % DAILY_ECO_TIPS.length)}
          className="btn-secondary shrink-0 text-xs"
        >
          <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
          Next Tip
        </button>
      </section>

      {/* Educational Modules Grid */}
      <section aria-labelledby="modules-heading" className="space-y-4">
        <h3 id="modules-heading" className="text-lg font-bold text-[#14532D]">
          Essential Guides
        </h3>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {LEARNING_MODULES.map((mod) => {
            const Icon = mod.icon;
            return (
              <article key={mod.title} className="card-surface-hover flex flex-col justify-between p-5">
                <div>
                  <div className="flex items-center justify-between">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F0FDF4] text-[#166534]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-semibold text-[#64748B]">
                      {mod.badge}
                    </span>
                  </div>
                  <h4 className="mt-4 text-base font-bold text-[#172B22]">{mod.title}</h4>
                  <p className="mt-2 text-xs leading-relaxed text-[#64748B]">{mod.summary}</p>
                </div>
                <div className="mt-4 rounded-xl bg-[#F0FDF4] p-3 text-xs font-medium text-[#14532D]">
                  Key Takeaway: {mod.keyPoint}
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Interactive Quiz */}
      <section aria-labelledby="quiz-heading" className="card-surface p-6 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E2E8F0] pb-4">
          <div className="flex items-center gap-2.5">
            <GraduationCap className="h-5 w-5 text-[#166534]" aria-hidden="true" />
            <h3 id="quiz-heading" className="text-lg font-bold text-[#14532D]">
              Waste Segregation Knowledge Quiz
            </h3>
          </div>
          {!quizFinished && (
            <span className="rounded-full bg-[#F0FDF4] px-3 py-1 text-xs font-semibold text-[#166534]">
              Question {currentIdx + 1} of {QUIZ_QUESTIONS.length}
            </span>
          )}
        </div>

        {!quizFinished ? (
          <div className="mt-6 space-y-5">
            <div className="h-2 overflow-hidden rounded-full bg-slate-100" aria-hidden="true">
              <div
                className="h-full rounded-full bg-[#22C55E] transition-all duration-300"
                style={{
                  width: `${Math.round(((currentIdx + (hasAnswered ? 1 : 0)) / QUIZ_QUESTIONS.length) * 100)}%`,
                }}
              />
            </div>

            <div>
              <span className="text-xs font-semibold uppercase tracking-wide text-[#64748B]">
                {currentQuestion.category}
              </span>
              <h4 className="mt-1 text-base font-bold text-[#172B22] sm:text-lg">
                {currentQuestion.question}
              </h4>
            </div>

            <div className="space-y-2.5">
              {currentQuestion.options.map((option, idx) => {
                const isSelected = selectedOption === idx;
                const isCorrect = idx === currentQuestion.correctIndex;

                let styleClass =
                  'border-[#E2E8F0] bg-white text-[#172B22] hover:border-[#166534]/50 hover:bg-[#F0FDF4]/50';
                if (hasAnswered) {
                  if (isCorrect) {
                    styleClass = 'border-[#22C55E] bg-[#F0FDF4] text-[#14532D] font-semibold';
                  } else if (isSelected) {
                    styleClass = 'border-red-300 bg-red-50 text-red-900';
                  } else {
                    styleClass = 'border-[#E2E8F0] bg-slate-50 text-[#64748B] opacity-75';
                  }
                }

                return (
                  <button
                    key={option}
                    type="button"
                    disabled={hasAnswered}
                    onClick={() => handleSelectOption(idx)}
                    className={`flex w-full items-center justify-between gap-3 rounded-xl border p-4 text-left text-sm transition ${styleClass}`}
                  >
                    <span>{option}</span>
                    {hasAnswered && isCorrect && (
                      <CheckCircle2 className="h-5 w-5 shrink-0 text-[#166534]" />
                    )}
                    {hasAnswered && isSelected && !isCorrect && (
                      <XCircle className="h-5 w-5 shrink-0 text-red-600" />
                    )}
                  </button>
                );
              })}
            </div>

            {hasAnswered && (
              <div className="space-y-4">
                <div
                  className={`rounded-xl border p-4 text-xs leading-relaxed ${
                    selectedOption === currentQuestion.correctIndex
                      ? 'border-[#22C55E]/40 bg-[#F0FDF4] text-[#14532D]'
                      : 'border-amber-200 bg-amber-50 text-amber-950'
                  }`}
                >
                  <p className="font-bold">
                    {selectedOption === currentQuestion.correctIndex
                      ? 'Correct!'
                      : 'Not quite right.'}
                  </p>
                  <p className="mt-1">{currentQuestion.explanation}</p>
                </div>

                <button type="button" onClick={handleNextQuestion} className="btn-primary">
                  {currentIdx + 1 < QUIZ_QUESTIONS.length ? 'Next Question' : 'See Final Score'}
                </button>
              </div>
            )}
          </div>
        ) : (
          <div className="mt-6 space-y-4 text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#F0FDF4] text-[#166534]">
              <GraduationCap className="h-8 w-8" />
            </div>
            <h4 className="text-2xl font-extrabold text-[#14532D]">
              You scored {score} out of {QUIZ_QUESTIONS.length}
            </h4>
            <p className="mx-auto max-w-md text-sm text-[#64748B]">
              {score >= 6
                ? 'Excellent work! You have a strong grasp of safe recycling, composting, and e-waste handling.'
                : 'Good effort! Review the Disposal Guide for any categories you missed and try again.'}
            </p>
            <p className="text-xs font-medium text-[#166534]">
              Your quiz progress has been saved locally in this browser.
            </p>
            <button type="button" onClick={handleRetryQuiz} className="btn-primary">
              <RefreshCw className="h-4 w-4" />
              Retry Quiz
            </button>
          </div>
        )}
      </section>
    </div>
  );
};
