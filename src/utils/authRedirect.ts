// Gestione del "dopo il login torna dove volevi andare": il percorso viene
// passato in query string (?next=...) invece che in location.state, perche'
// lo state si perde a un reload, al passaggio login -> registrazione e
// quando il link viene aperto da un altro browser/dispositivo.

/** Accetta solo percorsi interni ("/qualcosa"): evita open redirect verso siti esterni. */
export function sanitizeNext(value: string | null | undefined): string | null {
  if (!value) return null;
  if (!value.startsWith('/') || value.startsWith('//') || value.startsWith('/\\')) return null;
  if (value === '/login' || value.startsWith('/login?') || value === '/signup' || value.startsWith('/signup?')) {
    return null;
  }
  return value;
}

export function getNextFromSearch(search: string): string | null {
  return sanitizeNext(new URLSearchParams(search).get('next'));
}

/** Aggiunge ?next=... a un percorso di auth (es. "/login"), se `next` e' valido. */
export function withNext(authPath: string, next: string | null): string {
  const safe = sanitizeNext(next);
  return safe ? `${authPath}?next=${encodeURIComponent(safe)}` : authPath;
}
