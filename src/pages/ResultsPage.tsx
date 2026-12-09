import { useEffect, useMemo } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import type { QuizConfig, QuizSessionResult } from '../types';
import { ResultSummaryCard } from '../components/feedback/ResultSummaryCard';
import { Button } from '../components/common/Button';
import { useTranslation } from '../i18n/useTranslation';
import { loadLastResult, saveLastResult } from '../utils/quizSession';

interface ResultsNavState {
  result?: QuizSessionResult;
  config?: QuizConfig;
}

export function ResultsPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const { t } = useTranslation();
  const navState = (location.state as ResultsNavState | null) ?? null;
  // Senza state (refresh con history persa, URL riaperto nella stessa scheda)
  // si ripiega sull'ultimo risultato salvato invece di rimandare a /quiz.
  const saved = useMemo(() => (navState?.result ? null : loadLastResult()), [navState]);
  const result = navState?.result ?? saved?.result;
  const config = navState?.config ?? saved?.config;

  useEffect(() => {
    if (navState?.result) saveLastResult({ result: navState.result, config: navState.config });
  }, [navState]);

  useEffect(() => {
    if (!result) navigate('/quiz', { replace: true });
  }, [result, navigate]);

  if (!result) return null;

  return (
    <div className="mx-auto max-w-2xl px-4 py-12 sm:px-6">
      <ResultSummaryCard result={result} />
      <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
        {result.mode !== 'daily' && (
          <Button
            size="lg"
            onClick={() =>
              navigate(result.quizType === 'capital' ? '/capitals' : '/quiz', { state: { presetConfig: config } })
            }
          >
            {t('results.replay')}
          </Button>
        )}
        <Button size="lg" variant="secondary" onClick={() => navigate('/')}>
          {t('results.backHome')}
        </Button>
      </div>
    </div>
  );
}
