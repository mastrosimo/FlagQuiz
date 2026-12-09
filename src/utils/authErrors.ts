import { isAuthRetryableFetchError, type AuthError } from '@supabase/supabase-js';
import type { TranslationKey } from '../i18n/types';

// Codici ufficiali restituiti da Supabase Auth (@supabase/auth-js ErrorCode).
// Vedi node_modules/@supabase/auth-js/dist/module/lib/error-codes.d.ts.
const CODE_MAP: Record<string, TranslationKey> = {
  invalid_credentials: 'auth.errors.invalidCredentials',
  email_not_confirmed: 'auth.errors.emailNotConfirmed',
  user_already_exists: 'auth.errors.userAlreadyExists',
  email_exists: 'auth.errors.userAlreadyExists',
  identity_already_exists: 'auth.errors.userAlreadyExists',
  weak_password: 'auth.errors.weakPassword',
  same_password: 'auth.errors.samePassword',
  over_request_rate_limit: 'auth.errors.rateLimited',
  over_email_send_rate_limit: 'auth.errors.rateLimited',
  otp_expired: 'auth.errors.invalidOrExpiredLink',
  session_expired: 'auth.errors.invalidOrExpiredLink',
  email_address_invalid: 'auth.errors.emailInvalid',
};

// Fallback su messaggio inglese grezzo per versioni/casi senza `code` (alcuni
// errori di rete o pre-risposta non hanno un ErrorCode strutturato).
const MESSAGE_FALLBACKS: Array<[RegExp, TranslationKey]> = [
  [/invalid login credentials/i, 'auth.errors.invalidCredentials'],
  [/email not confirmed/i, 'auth.errors.emailNotConfirmed'],
  [/already registered|already exists/i, 'auth.errors.userAlreadyExists'],
  [/password.*(weak|at least)/i, 'auth.errors.weakPassword'],
  [/rate limit/i, 'auth.errors.rateLimited'],
  [/expired|invalid.*(token|link|code)/i, 'auth.errors.invalidOrExpiredLink'],
];

// Servizio irraggiungibile: errore di rete, progetto Supabase in pausa (DNS/
// connessione che fallisce o 5xx dal gateway) — non un errore dell'utente.
const NETWORK_MESSAGE = /failed to fetch|fetch failed|network ?error|networkerror|load failed|timeout|timed out/i;

function isServiceUnavailable(error: AuthError): boolean {
  if (isAuthRetryableFetchError(error)) return true;
  if (typeof error.status === 'number' && (error.status === 0 || error.status >= 500)) return true;
  return NETWORK_MESSAGE.test(error.message);
}

/** Per eccezioni lanciate (invece che restituite) da fetch/supabase-js. */
export function mapThrownAuthError(err: unknown): TranslationKey {
  const message = err instanceof Error ? err.message : String(err);
  if (NETWORK_MESSAGE.test(message) || err instanceof TypeError) return 'auth.errors.serviceUnavailable';
  return 'auth.errors.generic';
}

export function mapAuthError(error: AuthError): TranslationKey {
  if (isServiceUnavailable(error)) return 'auth.errors.serviceUnavailable';
  if (error.code && error.code in CODE_MAP) return CODE_MAP[error.code];
  for (const [pattern, key] of MESSAGE_FALLBACKS) {
    if (pattern.test(error.message)) return key;
  }
  return 'auth.errors.generic';
}
