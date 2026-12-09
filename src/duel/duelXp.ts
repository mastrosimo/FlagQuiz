import { useProfileStore } from '../store/profileStore';
import { computeXp } from '../utils/xp';

// XP per le sfide 1vs1 online (stessa formula del quiz singolo). Ogni partita
// viene accreditata una sola volta: il codice partita finisce in
// localStorage, cosi' ricaricare la schermata finale (che reidrata la partita
// gia' conclusa) non regala XP a ogni apertura.
const STORAGE_KEY = 'flagquiz:duel-xp-awarded';
const MAX_REMEMBERED = 100;

function readAwarded(): string[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const parsed = raw ? (JSON.parse(raw) as unknown) : [];
    return Array.isArray(parsed) ? parsed.filter((entry): entry is string => typeof entry === 'string') : [];
  } catch {
    return [];
  }
}

/** Accredita gli XP della partita se non gia' fatto. Ritorna gli XP della partita (anche se gia' accreditati). */
export function awardDuelXp(matchCode: string, correctCount: number, bestStreak: number): number {
  const xp = computeXp(correctCount, bestStreak);
  const awarded = readAwarded();
  if (awarded.includes(matchCode)) return xp;
  useProfileStore.getState().addXp(xp);
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify([...awarded, matchCode].slice(-MAX_REMEMBERED)));
  } catch {
    // storage non disponibile: nel dubbio gli XP restano accreditati.
  }
  return xp;
}
