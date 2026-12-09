import type { QuizConfig, QuizSessionResult } from '../types';

// Persistenza della partita singola in corso (e dell'ultimo risultato) in
// sessionStorage, cosi' un refresh della pagina non butta via tutto.
//
// sessionStorage vive solo nella scheda corrente. Per non riesumare partite
// abbandonate, le sessioni salvate vengono cancellate a ogni caricamento
// della pagina che NON sia un reload (apertura da link, URL digitato,
// nuova scheda): vedi clearUnlessReload() sotto.

export type QuizSessionKind = 'flag' | 'capital';

const KEY_PREFIX = 'flagquiz:quiz-session:';
const LAST_RESULT_KEY = 'flagquiz:last-result';

export interface SavedQuizSession<TState> {
  config: QuizConfig;
  state: TState;
}

export interface SavedResult {
  result: QuizSessionResult;
  config?: QuizConfig;
}

function storage(): Storage | null {
  try {
    return typeof sessionStorage === 'undefined' ? null : sessionStorage;
  } catch {
    return null;
  }
}

export function isPageReload(): boolean {
  if (typeof performance === 'undefined' || typeof performance.getEntriesByType !== 'function') return false;
  const entry = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming | undefined;
  return entry?.type === 'reload';
}

export function saveQuizSession<TState>(kind: QuizSessionKind, data: SavedQuizSession<TState>): void {
  try {
    storage()?.setItem(KEY_PREFIX + kind, JSON.stringify(data));
  } catch {
    // quota piena / storage non disponibile: la persistenza e' best-effort.
  }
}

export function loadQuizSession<TState>(kind: QuizSessionKind): SavedQuizSession<TState> | null {
  try {
    const raw = storage()?.getItem(KEY_PREFIX + kind);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as SavedQuizSession<TState>;
    return parsed?.config && parsed?.state ? parsed : null;
  } catch {
    return null;
  }
}

export function clearQuizSession(kind: QuizSessionKind): void {
  try {
    storage()?.removeItem(KEY_PREFIX + kind);
  } catch {
    // ignore
  }
}

export function saveLastResult(data: SavedResult): void {
  try {
    storage()?.setItem(LAST_RESULT_KEY, JSON.stringify(data));
  } catch {
    // ignore
  }
}

export function loadLastResult(): SavedResult | null {
  try {
    const raw = storage()?.getItem(LAST_RESULT_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as SavedResult;
    return parsed?.result ? parsed : null;
  } catch {
    return null;
  }
}

// Eseguito una volta, al caricamento del documento.
if (!isPageReload()) {
  clearQuizSession('flag');
  clearQuizSession('capital');
}
