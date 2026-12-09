import { supabase } from '../lib/supabaseClient';
import { mapAuthError, mapThrownAuthError } from '../utils/authErrors';
import { sanitizeNext } from '../utils/authRedirect';
import type { TranslationKey } from '../i18n/types';

export interface AuthResult {
  errorKey: TranslationKey | null;
}

export interface SignUpResult extends AuthResult {
  needsEmailConfirmation: boolean;
}

function serviceUnavailable(): AuthResult {
  return { errorKey: 'auth.errors.serviceUnavailable' };
}

export async function signIn(email: string, password: string): Promise<AuthResult> {
  if (!supabase) return serviceUnavailable();
  try {
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    return { errorKey: error ? mapAuthError(error) : null };
  } catch (err) {
    return { errorKey: mapThrownAuthError(err) };
  }
}

// Dopo la conferma email l'utente atterra su `next` (es. la stanza 1vs1 che
// stava aprendo) invece che sempre sulla home. Se l'URL non e' nella lista dei
// redirect consentiti del progetto Supabase, Supabase ripiega sul Site URL.
function confirmationRedirect(next?: string | null): string {
  return `${window.location.origin}${sanitizeNext(next) ?? '/'}`;
}

export async function signUp(email: string, password: string, next?: string | null): Promise<SignUpResult> {
  if (!supabase) return { ...serviceUnavailable(), needsEmailConfirmation: false };
  try {
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: { emailRedirectTo: confirmationRedirect(next) },
    });
    if (error) return { errorKey: mapAuthError(error), needsEmailConfirmation: false };
    // Con la conferma email attiva, Supabase NON restituisce un errore se
    // l'email esiste gia' (per non rivelare quali email sono registrate):
    // restituisce un utente "finto" con `identities` vuoto. Lo intercettiamo
    // per mostrare comunque "esiste gia' un account".
    if (data.user && Array.isArray(data.user.identities) && data.user.identities.length === 0) {
      return { errorKey: 'auth.errors.userAlreadyExists', needsEmailConfirmation: false };
    }
    // Se signUp non restituisce una sessione, il progetto richiede la conferma
    // email prima di poter accedere.
    return { errorKey: null, needsEmailConfirmation: !data.session };
  } catch (err) {
    return { errorKey: mapThrownAuthError(err), needsEmailConfirmation: false };
  }
}

export async function signOut(): Promise<AuthResult> {
  if (!supabase) return serviceUnavailable();
  const { error } = await supabase.auth.signOut();
  return { errorKey: error ? mapAuthError(error) : null };
}

export async function requestPasswordReset(email: string): Promise<AuthResult> {
  if (!supabase) return serviceUnavailable();
  const { error } = await supabase.auth.resetPasswordForEmail(email, {
    redirectTo: `${window.location.origin}/reset-password`,
  });
  return { errorKey: error ? mapAuthError(error) : null };
}

export async function updatePassword(password: string): Promise<AuthResult> {
  if (!supabase) return serviceUnavailable();
  const { error } = await supabase.auth.updateUser({ password });
  return { errorKey: error ? mapAuthError(error) : null };
}

export async function updateEmail(email: string): Promise<AuthResult> {
  if (!supabase) return serviceUnavailable();
  // Supabase invia un'email di conferma al nuovo indirizzo (e in genere anche
  // al vecchio, "secure email change"): l'email della sessione non cambia
  // finche' il link non viene aperto.
  const { error } = await supabase.auth.updateUser(
    { email },
    { emailRedirectTo: `${window.location.origin}/account` },
  );
  return { errorKey: error ? mapAuthError(error) : null };
}

export async function resendConfirmationEmail(email: string, next?: string | null): Promise<AuthResult> {
  if (!supabase) return serviceUnavailable();
  const { error } = await supabase.auth.resend({
    type: 'signup',
    email,
    options: { emailRedirectTo: confirmationRedirect(next) },
  });
  return { errorKey: error ? mapAuthError(error) : null };
}
