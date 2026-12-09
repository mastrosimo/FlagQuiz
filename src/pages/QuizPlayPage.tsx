import { useEffect, useRef } from 'react';
import { AnimatePresence } from 'framer-motion';
import type { QuizConfig, QuizSessionResult } from '../types';
import { useQuizEngine, type QuizState } from '../hooks/useQuizEngine';
import { clearQuizSession } from '../utils/quizSession';
import { useSound } from '../hooks/useSound';
import { FlagCard } from '../components/quiz/FlagCard';
import { CapitalPromptCard } from '../components/quiz/CapitalPromptCard';
import { AnswerButton, type AnswerButtonStatus } from '../components/quiz/AnswerButton';
import { ProgressBar } from '../components/quiz/ProgressBar';
import { ScoreBar } from '../components/quiz/ScoreBar';
import { ScorePopup } from '../components/quiz/ScorePopup';
import { Timer } from '../components/quiz/Timer';
import { LivesIndicator } from '../components/quiz/LivesIndicator';
import { AnswerFeedback } from '../components/feedback/AnswerFeedback';
import { useTranslation } from '../i18n/useTranslation';

const LETTERS = ['A', 'B', 'C', 'D'];
const NEXT_DELAY_MS = 1200;

interface QuizPlayPageProps {
  config: QuizConfig;
  onFinish: (result: QuizSessionResult) => void;
  /** Stato ripristinato dopo un refresh della pagina (se presente). */
  restored?: QuizState | null;
}

export function QuizPlayPage({ config, onFinish, restored = null }: QuizPlayPageProps) {
  const { state, currentQuestion, questionNumber, totalQuestions, answer, next, result } =
    useQuizEngine(config, restored);

  // Uscendo dalla pagina (navigazione interna, fine partita) la partita salvata
  // non serve piu'. Un refresh invece non esegue il cleanup: resta ripristinabile.
  useEffect(() => {
    const kind = config.quizType === 'capital' ? 'capital' : 'flag';
    return () => clearQuizSession(kind);
  }, [config.quizType]);
  const { playCorrect, playWrong, playComplete } = useSound();
  const { t, locale } = useTranslation();
  const finishedRef = useRef(false);

  useEffect(() => {
    if (state.status !== 'feedback') return;
    const timeout = setTimeout(next, NEXT_DELAY_MS);
    return () => clearTimeout(timeout);
  }, [state.status, state.currentIndex, next]);

  useEffect(() => {
    if (state.status !== 'feedback') return;
    if (state.lastCorrect) playCorrect();
    else playWrong();
  }, [state.selectedCode]);

  useEffect(() => {
    if (result && !finishedRef.current) {
      finishedRef.current = true;
      playComplete();
      onFinish(result);
    }
  }, [result]);

  if (!currentQuestion || result) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center text-slate-400">
        {t('quizPlay.preparing')}
      </div>
    );
  }

  const getStatus = (code: string): AnswerButtonStatus => {
    if (state.status !== 'feedback') return 'idle';
    const isCorrectOption = code === currentQuestion.correct.code;
    const isSelected = code === state.selectedCode;
    if (isSelected && isCorrectOption) return 'selected-correct';
    if (isSelected && !isCorrectOption) return 'selected-wrong';
    if (isCorrectOption) return 'correct-unselected';
    return 'muted';
  };

  const lastAnswer = state.answered[state.answered.length - 1];

  // Quiz Capitali: la direzione decide cosa mostrare come prompt e come
  // etichetta delle opzioni. `direction` è assente per il Flag Quiz, quindi
  // questo blocco non altera in alcun modo il comportamento esistente.
  const isCountryToCapital = currentQuestion.direction === 'country-to-capital';
  const isCapitalToCountry = currentQuestion.direction === 'capital-to-country';
  const optionLabel = (name: string, capital: string) => (isCountryToCapital ? capital : name);
  const correctAnswerLabel = isCountryToCapital
    ? currentQuestion.correct.capital[locale]
    : currentQuestion.correct.name[locale];
  const questionPromptKey = isCountryToCapital
    ? 'capitals.play.questionCountryToCapital'
    : isCapitalToCountry
      ? 'capitals.play.questionCapitalToCountry'
      : 'quizPlay.question';

  return (
    <div className="mx-auto max-w-2xl px-4 py-6 sm:px-6 sm:py-8">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <ProgressBar current={questionNumber} total={totalQuestions} />
        <div className="flex items-center gap-2">
          {config.timeLimit != null && state.timeRemaining != null && (
            <Timer secondsRemaining={state.timeRemaining} />
          )}
          {config.lives != null && state.lives != null && (
            <LivesIndicator lives={state.lives} maxLives={config.lives} />
          )}
        </div>
      </div>

      <ScoreBar score={state.score} streak={state.streak} bestStreak={state.bestStreak} />

      <p className="mt-6 text-center text-lg font-semibold text-slate-700 dark:text-slate-200">
        {t(questionPromptKey)}
      </p>

      <div className="relative mt-3">
        <ScorePopup
          popupKey={state.currentIndex}
          points={state.status === 'feedback' && state.lastCorrect ? lastAnswer?.pointsEarned ?? null : null}
        />
        <AnimatePresence mode="wait">
          {isCapitalToCountry ? (
            <CapitalPromptCard
              key={currentQuestion.correct.code}
              questionKey={currentQuestion.correct.code}
              capital={currentQuestion.correct.capital[locale]}
            />
          ) : (
            <FlagCard
              key={currentQuestion.correct.code}
              questionKey={currentQuestion.correct.code}
              code={currentQuestion.correct.code}
              name={currentQuestion.correct.name[locale]}
            />
          )}
        </AnimatePresence>
      </div>

      <div className="mt-5 min-h-[52px]">
        <AnswerFeedback
          visible={state.status === 'feedback'}
          correct={Boolean(state.lastCorrect)}
          correctName={correctAnswerLabel}
          pointsEarned={lastAnswer?.pointsEarned ?? 0}
        />
      </div>

      <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
        {currentQuestion.options.map((option, index) => (
          <AnswerButton
            key={option.code}
            letter={LETTERS[index]}
            label={optionLabel(option.name[locale], option.capital[locale])}
            status={getStatus(option.code)}
            disabled={state.status !== 'answering'}
            onClick={() => answer(option.code)}
          />
        ))}
      </div>
    </div>
  );
}
