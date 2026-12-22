import { useCallback, useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  CheckCircle2,
  RotateCcw,
  Shuffle,
  XCircle,
} from 'lucide-react';
import {
  QUIZ_TOPICS,
  drawRandomRound,
  fisherYatesShuffle,
  quizQuestions,
  type QuizQuestion,
  type QuizTopic,
} from '../data/quizQuestions';
import { Badge, Button, buttonClassName } from '../components/ui';

type TopicFilter = QuizTopic | 'All';

interface AnsweredRecord {
  question: QuizQuestion;
  selectedIndex: number;
  isCorrect: boolean;
}

const ROUND_SIZE = 10;

export function Quiz() {
  const [topicFilter, setTopicFilter] = useState<TopicFilter>('All');
  const [roundQuestions, setRoundQuestions] = useState<QuizQuestion[]>(() =>
    drawRandomRound('All', ROUND_SIZE)
  );
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [answers, setAnswers] = useState<AnsweredRecord[]>([]);
  const [showSummary, setShowSummary] = useState(false);

  const currentQuestion = roundQuestions[currentIndex];
  const isLastQuestion = currentIndex === roundQuestions.length - 1;

  const topicCounts = useMemo(() => {
    const map = new Map<QuizTopic, number>();
    for (const topic of QUIZ_TOPICS) map.set(topic, 0);
    for (const q of quizQuestions) {
      map.set(q.topic, (map.get(q.topic) ?? 0) + 1);
    }
    return map;
  }, []);

  const startNewRound = useCallback((nextTopic: TopicFilter) => {
    setTopicFilter(nextTopic);
    setRoundQuestions(drawRandomRound(nextTopic, ROUND_SIZE));
    setCurrentIndex(0);
    setSelectedOption(null);
    setSubmitted(false);
    setAnswers([]);
    setShowSummary(false);
  }, []);

  const handleSubmit = useCallback(() => {
    if (selectedOption === null || submitted || !currentQuestion) return;
    const isCorrect = selectedOption === currentQuestion.correctIndex;
    setSubmitted(true);
    setAnswers((prev) => [
      ...prev,
      {
        question: currentQuestion,
        selectedIndex: selectedOption,
        isCorrect,
      },
    ]);
  }, [selectedOption, submitted, currentQuestion]);

  const handleNext = useCallback(() => {
    if (!submitted) return;
    if (isLastQuestion) {
      setShowSummary(true);
    } else {
      setCurrentIndex((prev) => prev + 1);
      setSelectedOption(null);
      setSubmitted(false);
    }
  }, [submitted, isLastQuestion]);

  const handleRetryMissed = useCallback(() => {
    const missed = answers.filter((a) => !a.isCorrect).map((a) => a.question);
    if (missed.length === 0) return;
    setRoundQuestions(fisherYatesShuffle(missed));
    setCurrentIndex(0);
    setSelectedOption(null);
    setSubmitted(false);
    setAnswers([]);
    setShowSummary(false);
  }, [answers]);

  // Keyboard shortcuts: 1-4 to select, Enter to submit/advance
  useEffect(() => {
    if (showSummary) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      if (target && ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName)) return;

      if (!submitted && ['1', '2', '3', '4'].includes(event.key)) {
        const idx = Number(event.key) - 1;
        if (currentQuestion && idx < currentQuestion.options.length) {
          setSelectedOption(idx);
        }
      } else if (event.key === 'Enter') {
        if (!submitted && selectedOption !== null) {
          event.preventDefault();
          handleSubmit();
        } else if (submitted) {
          event.preventDefault();
          handleNext();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [showSummary, submitted, selectedOption, currentQuestion, handleSubmit, handleNext]);

  const totalScore = answers.filter((a) => a.isCorrect).length;
  const missedCount = answers.length - totalScore;
  const runningScore = answers.filter((a) => a.isCorrect).length;
  const progressPercent = roundQuestions.length
    ? ((currentIndex + (submitted ? 1 : 0)) / roundQuestions.length) * 100
    : 0;

  const breakdownByTopic = useMemo(() => {
    const groups = new Map<QuizTopic, { correct: number; total: number }>();
    for (const record of answers) {
      const prev = groups.get(record.question.topic) ?? { correct: 0, total: 0 };
      groups.set(record.question.topic, {
        correct: prev.correct + (record.isCorrect ? 1 : 0),
        total: prev.total + 1,
      });
    }
    return Array.from(groups.entries());
  }, [answers]);

  return (
    <main className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="mb-8 flex flex-col gap-4 border-b border-slate-800 pb-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <Link
            to="/"
            className="mb-3 inline-flex items-center gap-1.5 text-xs font-medium text-slate-400 transition-colors hover:text-emerald-300"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to Portfolio</span>
          </Link>
          <p className="font-mono text-[11px] font-semibold uppercase tracking-widest text-emerald-400">
            Interview Trainer · {quizQuestions.length}-Question Typed Bank
          </p>
          <h1 className="mt-1 text-2xl font-bold tracking-tight text-slate-50 sm:text-3xl">
            Backend Engineering Quiz
          </h1>
          <p className="mt-1 text-sm text-slate-400">
            Fisher-Yates shuffled {ROUND_SIZE}-question rounds with instant grading and concise explanations.
          </p>
        </div>

        <Button
          variant="secondary"
          size="sm"
          onClick={() => startNewRound(topicFilter)}
          leftIcon={<Shuffle className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />}
        >
          New Random {ROUND_SIZE}
        </Button>
      </div>

      {/* Topic filter pills */}
      <section aria-label="Quiz topic filter" className="mb-8">
        <p className="mb-2.5 font-mono text-[11px] uppercase tracking-widest text-slate-400">
          Filter by Topic
        </p>
        <div role="group" aria-label="Select interview topic" className="flex flex-wrap gap-2">
          <button
            type="button"
            aria-pressed={topicFilter === 'All'}
            onClick={() => startNewRound('All')}
            className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
              topicFilter === 'All'
                ? 'border-emerald-400 bg-emerald-400 text-slate-950 font-semibold'
                : 'border-slate-800 bg-slate-900 text-slate-300 hover:border-slate-700 hover:text-slate-100'
            }`}
          >
            <span>All Topics</span>
            <span
              className={`font-mono text-[10px] ${
                topicFilter === 'All' ? 'text-slate-950/75' : 'text-slate-500'
              }`}
            >
              {quizQuestions.length}
            </span>
          </button>

          {QUIZ_TOPICS.map((topic) => {
            const active = topicFilter === topic;
            return (
              <button
                key={topic}
                type="button"
                aria-pressed={active}
                onClick={() => startNewRound(topic)}
                className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                  active
                    ? 'border-emerald-400 bg-emerald-400 text-slate-950 font-semibold'
                    : 'border-slate-800 bg-slate-900 text-slate-300 hover:border-slate-700 hover:text-slate-100'
                }`}
              >
                <span>{topic}</span>
                <span
                  className={`font-mono text-[10px] ${
                    active ? 'text-slate-950/75' : 'text-slate-500'
                  }`}
                >
                  {topicCounts.get(topic)}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Active question card OR Summary card */}
      {!showSummary && currentQuestion ? (
        <section
          aria-live="polite"
          className="rounded-xl border border-slate-800 bg-slate-900/50 p-6 sm:p-8"
        >
          {/* Progress header */}
          <div className="mb-6">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
              <div className="flex items-center gap-2">
                <span className="font-mono font-semibold text-slate-200">
                  Question {currentIndex + 1} / {roundQuestions.length}
                </span>
                <Badge variant="emerald" className="text-[11px]">
                  {currentQuestion.topic}
                </Badge>
              </div>
              <span className="font-mono text-slate-400">
                Score: <strong className="text-emerald-400">{runningScore}</strong> /{' '}
                {answers.length}
              </span>
            </div>

            <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-slate-800">
              <div
                className="h-full bg-emerald-400 transition-all duration-300"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>

          {/* Question prompt */}
          <h2 className="text-lg font-semibold leading-snug text-slate-50 sm:text-xl">
            {currentQuestion.question}
          </h2>

          {/* Options */}
          <div role="radiogroup" aria-label="Answer options" className="mt-6 space-y-3">
            {currentQuestion.options.map((option, idx) => {
              const isSelected = selectedOption === idx;
              const isCorrectOption = idx === currentQuestion.correctIndex;

              let stateClasses =
                'border-slate-800 bg-slate-950/70 text-slate-200 hover:border-slate-600 hover:bg-slate-900';
              let keyBadgeClasses = 'border-slate-700 bg-slate-900 text-slate-400';

              if (submitted) {
                if (isCorrectOption) {
                  stateClasses = 'border-emerald-400 bg-emerald-400/12 text-emerald-100';
                  keyBadgeClasses = 'border-emerald-400/60 bg-emerald-400 text-slate-950';
                } else if (isSelected && !isCorrectOption) {
                  stateClasses = 'border-rose-500 bg-rose-500/12 text-rose-100';
                  keyBadgeClasses = 'border-rose-500/60 bg-rose-500 text-slate-950';
                } else {
                  stateClasses = 'border-slate-800/60 bg-slate-950/40 text-slate-500';
                  keyBadgeClasses = 'border-slate-800 bg-slate-900/60 text-slate-600';
                }
              } else if (isSelected) {
                stateClasses = 'border-emerald-400/70 bg-emerald-400/10 text-slate-50';
                keyBadgeClasses = 'border-emerald-400/50 bg-emerald-400/20 text-emerald-300';
              }

              return (
                <button
                  key={option}
                  type="button"
                  role="radio"
                  aria-checked={isSelected}
                  disabled={submitted}
                  onClick={() => setSelectedOption(idx)}
                  className={`flex w-full items-start gap-3.5 rounded-lg border px-4 py-3.5 text-left text-sm transition-colors duration-150 ${
                    submitted ? 'cursor-default' : 'cursor-pointer'
                  } ${stateClasses}`}
                >
                  <span
                    className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded border font-mono text-xs font-semibold ${keyBadgeClasses}`}
                  >
                    {idx + 1}
                  </span>
                  <span className="flex-1 leading-relaxed">{option}</span>
                  {submitted && isCorrectOption && (
                    <CheckCircle2
                      className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400"
                      aria-label="Correct answer"
                    />
                  )}
                  {submitted && isSelected && !isCorrectOption && (
                    <XCircle
                      className="mt-0.5 h-5 w-5 shrink-0 text-rose-400"
                      aria-label="Your incorrect choice"
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* Instant explanation after submit */}
          {submitted && (
            <div
              className={`mt-6 rounded-lg border p-4 ${
                selectedOption === currentQuestion.correctIndex
                  ? 'border-emerald-400/35 bg-emerald-400/8'
                  : 'border-rose-500/35 bg-rose-500/8'
              }`}
            >
              <p
                className={`text-xs font-semibold uppercase tracking-wider font-mono ${
                  selectedOption === currentQuestion.correctIndex
                    ? 'text-emerald-300'
                    : 'text-rose-300'
                }`}
              >
                {selectedOption === currentQuestion.correctIndex ? 'Correct' : 'Missed'} · Interview Explanation
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-200">
                {currentQuestion.explanation}
              </p>
            </div>
          )}

          {/* Action bar */}
          <div className="mt-7 flex flex-col gap-3 border-t border-slate-800 pt-5 sm:flex-row sm:items-center sm:justify-between">
            <p className="font-mono text-[11px] text-slate-500">
              Shortcuts: keys 1–4 select · Enter submits or advances
            </p>
            {!submitted ? (
              <Button
                variant="primary"
                size="md"
                disabled={selectedOption === null}
                onClick={handleSubmit}
              >
                Submit Answer
              </Button>
            ) : (
              <Button
                variant="primary"
                size="md"
                onClick={handleNext}
                rightIcon={<ArrowRight className="h-4 w-4" aria-hidden="true" />}
              >
                {isLastQuestion ? 'View Score Breakdown' : 'Next Question'}
              </Button>
            )}
          </div>
        </section>
      ) : (
        /* ---------------------------------------------------------------- */
        /* End-of-Round Summary                                             */
        /* ---------------------------------------------------------------- */
        <section
          aria-labelledby="summary-heading"
          className="rounded-xl border border-slate-800 bg-slate-900/50 p-6 sm:p-8"
        >
          <div className="flex flex-col gap-4 border-b border-slate-800 pb-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-4">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-emerald-400/35 bg-emerald-400/10 text-emerald-400">
                <Award className="h-6 w-6" aria-hidden="true" />
              </span>
              <div>
                <p className="font-mono text-[11px] uppercase tracking-widest text-emerald-400">
                  Round Complete
                </p>
                <h2
                  id="summary-heading"
                  className="mt-0.5 text-2xl font-bold text-slate-50"
                >
                  {totalScore} / {answers.length} correct (
                  {answers.length ? Math.round((totalScore / answers.length) * 100) : 0}%)
                </h2>
                <p className="mt-1 text-sm text-slate-400">
                  {missedCount === 0
                    ? 'Clean sweep on this round. Try another random set or switch topics.'
                    : `Review the breakdown below and retry the ${missedCount} missed ${
                        missedCount === 1 ? 'question' : 'questions'
                      }.`}
                </p>
              </div>
            </div>
          </div>

          {/* Breakdown by topic */}
          <div className="mt-6">
            <h3 className="mb-3 font-mono text-[11px] font-semibold uppercase tracking-widest text-slate-400">
              Breakdown by Topic
            </h3>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {breakdownByTopic.map(([topic, stats]) => {
                const pct = Math.round((stats.correct / stats.total) * 100);
                return (
                  <div
                    key={topic}
                    className="rounded-lg border border-slate-800 bg-slate-950/70 p-4"
                  >
                    <div className="flex items-center justify-between gap-2 text-sm">
                      <span className="font-medium text-slate-200">{topic}</span>
                      <span
                        className={`font-mono text-xs font-semibold ${
                          pct === 100
                            ? 'text-emerald-400'
                            : pct >= 50
                              ? 'text-amber-300'
                              : 'text-rose-400'
                        }`}
                      >
                        {stats.correct}/{stats.total} ({pct}%)
                      </span>
                    </div>
                    <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-slate-800">
                      <div
                        className={`h-full transition-all ${
                          pct === 100
                            ? 'bg-emerald-400'
                            : pct >= 50
                              ? 'bg-amber-400'
                              : 'bg-rose-400'
                        }`}
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Action buttons */}
          <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-slate-800 pt-6">
            {missedCount > 0 && (
              <Button
                variant="primary"
                size="md"
                onClick={handleRetryMissed}
                leftIcon={<RotateCcw className="h-4 w-4" aria-hidden="true" />}
              >
                Retry Missed Questions ({missedCount})
              </Button>
            )}
            <Button
              variant={missedCount > 0 ? 'secondary' : 'primary'}
              size="md"
              onClick={() => startNewRound(topicFilter)}
              leftIcon={<Shuffle className="h-4 w-4" aria-hidden="true" />}
            >
              Start New Random {ROUND_SIZE}
            </Button>
            <Link to="/" className={buttonClassName('ghost', 'md')}>
              Return to Portfolio
            </Link>
          </div>

          {/* Review list for missed questions */}
          {missedCount > 0 && (
            <div className="mt-8 space-y-3">
              <h3 className="font-mono text-[11px] font-semibold uppercase tracking-widest text-slate-400">
                Missed Questions Review
              </h3>
              {answers
                .filter((a) => !a.isCorrect)
                .map((item) => (
                  <div
                    key={item.question.id}
                    className="rounded-lg border border-slate-800 bg-slate-950/60 p-4"
                  >
                    <Badge variant="neutral" className="mb-2 text-[10px]">
                      {item.question.topic}
                    </Badge>
                    <p className="text-sm font-medium text-slate-100">{item.question.question}</p>
                    <p className="mt-2 text-xs text-rose-300">
                      Your answer: {item.question.options[item.selectedIndex]}
                    </p>
                    <p className="mt-1 text-xs text-emerald-300">
                      Correct answer: {item.question.options[item.question.correctIndex]}
                    </p>
                    <p className="mt-2 text-xs leading-relaxed text-slate-400">
                      {item.question.explanation}
                    </p>
                  </div>
                ))}
            </div>
          )}
        </section>
      )}
    </main>
  );
}
