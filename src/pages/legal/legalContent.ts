import type { Locale } from '../../i18n/types';

export interface LegalSection {
  heading: string;
  paragraphs: string[];
}

export interface LegalDocument {
  title: string;
  updated: string;
  intro: string;
  sections: LegalSection[];
}

const UPDATED_IT = 'Ultimo aggiornamento: 9 dicembre 2026';
const UPDATED_EN = 'Last updated: 9 December 2026';

// NOTA: testo informativo di base scritto per descrivere cio' che il sito fa
// davvero (vedi README/architettura). Il titolare deve verificarlo e
// completarlo con i propri dati (nome/denominazione, contatto) prima della
// pubblicazione definitiva: non e' una consulenza legale.
export const PRIVACY: Record<Locale, LegalDocument> = {
  it: {
    title: 'Privacy Policy',
    updated: UPDATED_IT,
    intro:
      'FlagQuiz (flagquiz.eu) è un quiz sulle bandiere del mondo. Questa pagina spiega quali dati tratta il sito, perché e per quanto tempo.',
    sections: [
      {
        heading: 'Titolare del trattamento',
        paragraphs: [
          'Il titolare del trattamento è il gestore del sito FlagQuiz. Per qualsiasi richiesta sui tuoi dati puoi scrivere all’indirizzo di contatto indicato nella sezione “Diritti” qui sotto.',
        ],
      },
      {
        heading: 'Giocare senza account',
        paragraphs: [
          'Puoi giocare senza registrarti. In questo caso progressi, statistiche, punti esperienza e impostazioni (lingua, tema) sono salvati solo nel tuo browser (localStorage) e non vengono inviati a nessun server. Cancellando i dati del sito dal browser vengono eliminati.',
        ],
      },
      {
        heading: 'Dati dell’account',
        paragraphs: [
          'Se crei un account trattiamo: indirizzo email, password (conservata dal servizio di autenticazione solo in forma cifrata/hash, mai in chiaro), nome visualizzato scelto da te, e i dati di gioco sincronizzati tra dispositivi (progressi, statistiche, obiettivi, missioni).',
          'Base giuridica: esecuzione del servizio che richiedi creando l’account (art. 6.1.b GDPR). I dati vengono conservati finché l’account esiste; puoi eliminarlo in qualsiasi momento dalla pagina Account, e i dati associati vengono cancellati.',
        ],
      },
      {
        heading: 'Partite online 1vs1',
        paragraphs: [
          'Per le sfide in tempo reale vengono registrati codice partita, nome visualizzato, risposte date, punteggi e orari delle risposte, necessari a far funzionare la partita e a calcolare il risultato. Questi dati sono visibili solo ai due partecipanti.',
        ],
      },
      {
        heading: 'Servizi di terze parti',
        paragraphs: [
          'Hosting del sito: Vercel Inc. Autenticazione, database e comunicazione in tempo reale: Supabase. Caratteri tipografici: Google Fonts (il browser scarica i font dai server di Google, che possono vedere l’indirizzo IP). Questi fornitori agiscono come responsabili del trattamento e possono trattare i dati anche fuori dallo Spazio Economico Europeo con le garanzie previste dalla normativa (clausole contrattuali standard).',
          'Le email di conferma e di reset password vengono inviate tramite il nostro fornitore di posta transazionale per conto del servizio di autenticazione.',
        ],
      },
      {
        heading: 'Cookie e archiviazione locale',
        paragraphs: [
          'Il sito non usa cookie di profilazione né strumenti di analisi o pubblicità. Usa solo archiviazione locale del browser strettamente necessaria: preferenze (lingua, tema), progressi di gioco e, se sei connesso, il token di sessione dell’autenticazione. Per questo motivo non è mostrato un banner di consenso.',
        ],
      },
      {
        heading: 'Diritti',
        paragraphs: [
          'Hai diritto di accedere ai tuoi dati, rettificarli, cancellarli, limitarne il trattamento, opporti e ottenerne copia in formato leggibile (artt. 15-22 GDPR), e di proporre reclamo al Garante per la protezione dei dati personali. Puoi cancellare l’account direttamente dal sito; per le altre richieste scrivi all’indirizzo email di contatto del sito.',
        ],
      },
      {
        heading: 'Minori',
        paragraphs: [
          'Il servizio non è rivolto a minori di 14 anni senza il consenso di un genitore o tutore.',
        ],
      },
      {
        heading: 'Modifiche',
        paragraphs: ['Questa informativa può essere aggiornata; la data di ultima modifica è indicata in cima alla pagina.'],
      },
    ],
  },
  en: {
    title: 'Privacy Policy',
    updated: UPDATED_EN,
    intro:
      'FlagQuiz (flagquiz.eu) is a world flags quiz. This page explains what data the site processes, why, and for how long.',
    sections: [
      {
        heading: 'Data controller',
        paragraphs: [
          'The data controller is the operator of the FlagQuiz website. For any request about your data, write to the contact address given in the “Your rights” section below.',
        ],
      },
      {
        heading: 'Playing without an account',
        paragraphs: [
          'You can play without signing up. In that case your progress, statistics, experience points and settings (language, theme) are stored only in your browser (localStorage) and are not sent to any server. Clearing the site data in your browser removes them.',
        ],
      },
      {
        heading: 'Account data',
        paragraphs: [
          'If you create an account we process: your email address, your password (kept by the authentication service only in hashed form, never in clear text), a display name you choose, and the game data synced across devices (progress, statistics, achievements, missions).',
          'Legal basis: performance of the service you request by creating the account (GDPR art. 6(1)(b)). Data is kept as long as the account exists; you can delete it at any time from the Account page, which deletes the associated data.',
        ],
      },
      {
        heading: 'Online 1vs1 matches',
        paragraphs: [
          'For real-time duels we record the match code, display name, answers, scores and answer timestamps, which are needed to run the match and compute the result. This data is only visible to the two participants.',
        ],
      },
      {
        heading: 'Third-party services',
        paragraphs: [
          'Site hosting: Vercel Inc. Authentication, database and real-time messaging: Supabase. Fonts: Google Fonts (your browser downloads fonts from Google servers, which can see your IP address). These providers act as processors and may process data outside the European Economic Area under the safeguards required by law (standard contractual clauses).',
          'Confirmation and password-reset emails are sent through our transactional email provider on behalf of the authentication service.',
        ],
      },
      {
        heading: 'Cookies and local storage',
        paragraphs: [
          'The site does not use profiling cookies or analytics/advertising tools. It only uses strictly necessary browser storage: preferences (language, theme), game progress and, if you are signed in, the authentication session token. For this reason no consent banner is shown.',
        ],
      },
      {
        heading: 'Your rights',
        paragraphs: [
          'You have the right to access, rectify, erase, restrict, object to the processing of, and receive a copy of your data (GDPR arts. 15-22), and to lodge a complaint with your data protection authority. You can delete your account directly on the site; for any other request write to the site’s contact email address.',
        ],
      },
      {
        heading: 'Children',
        paragraphs: ['The service is not aimed at children under 14 without the consent of a parent or guardian.'],
      },
      {
        heading: 'Changes',
        paragraphs: ['This notice may be updated; the date of the last change is shown at the top of the page.'],
      },
    ],
  },
};

export const TERMS: Record<Locale, LegalDocument> = {
  it: {
    title: 'Termini di utilizzo',
    updated: UPDATED_IT,
    intro: 'Usando FlagQuiz (flagquiz.eu) accetti i termini seguenti. Se non li accetti, non usare il servizio.',
    sections: [
      {
        heading: 'Il servizio',
        paragraphs: [
          'FlagQuiz è un gioco a quiz gratuito sulle bandiere e le capitali del mondo, con modalità singola e sfide online 1vs1. Il servizio è fornito “così com’è”, senza garanzie di disponibilità continua o assenza di errori, e può essere modificato o sospeso in qualsiasi momento.',
        ],
      },
      {
        heading: 'Account',
        paragraphs: [
          'Per le sfide online è richiesto un account. Sei responsabile della riservatezza delle tue credenziali e di ciò che avviene con il tuo account. Fornisci un indirizzo email valido e non registrarti usando dati altrui.',
          'Puoi eliminare il tuo account in qualsiasi momento dalla pagina Account.',
        ],
      },
      {
        heading: 'Comportamento corretto',
        paragraphs: [
          'Non è consentito: usare bot, script o altri mezzi per falsare partite, punteggi o classifiche; tentare di aggirare le protezioni del servizio; sovraccaricare l’infrastruttura; scegliere nomi visualizzati offensivi, ingannevoli o che violano diritti altrui. Possiamo sospendere o eliminare gli account che violano queste regole.',
        ],
      },
      {
        heading: 'Contenuti e proprietà intellettuale',
        paragraphs: [
          'Il codice, la grafica e i testi di FlagQuiz sono di proprietà del gestore del sito o usati con licenza. Le immagini delle bandiere appartengono al pubblico dominio o sono usate secondo le rispettive licenze. Non è consentito copiare o redistribuire il servizio senza autorizzazione.',
        ],
      },
      {
        heading: 'Limitazione di responsabilità',
        paragraphs: [
          'Nei limiti consentiti dalla legge, il gestore non risponde di danni derivanti dall’uso o dall’impossibilità di usare il servizio, né dell’eventuale perdita di progressi o dati di gioco. Restano salvi i diritti inderogabili dei consumatori.',
        ],
      },
      {
        heading: 'Privacy',
        paragraphs: ['Il trattamento dei dati personali è descritto nella Privacy Policy.'],
      },
      {
        heading: 'Modifiche e legge applicabile',
        paragraphs: [
          'Possiamo aggiornare questi termini; l’uso continuato del servizio dopo la modifica ne implica l’accettazione. I termini sono regolati dalla legge italiana, fatte salve le norme imperative a tutela del consumatore.',
        ],
      },
    ],
  },
  en: {
    title: 'Terms of Use',
    updated: UPDATED_EN,
    intro: 'By using FlagQuiz (flagquiz.eu) you agree to the following terms. If you do not agree, do not use the service.',
    sections: [
      {
        heading: 'The service',
        paragraphs: [
          'FlagQuiz is a free quiz game about the flags and capitals of the world, with a single-player mode and online 1vs1 duels. The service is provided “as is”, with no guarantee of continuous availability or freedom from errors, and may be changed or suspended at any time.',
        ],
      },
      {
        heading: 'Accounts',
        paragraphs: [
          'An account is required for online duels. You are responsible for keeping your credentials confidential and for what happens with your account. Provide a valid email address and do not sign up using someone else’s details.',
          'You can delete your account at any time from the Account page.',
        ],
      },
      {
        heading: 'Fair use',
        paragraphs: [
          'You must not: use bots, scripts or other means to falsify matches, scores or rankings; try to circumvent the service’s protections; overload the infrastructure; or choose display names that are offensive, misleading or infringe others’ rights. We may suspend or delete accounts that break these rules.',
        ],
      },
      {
        heading: 'Content and intellectual property',
        paragraphs: [
          'FlagQuiz’s code, graphics and texts belong to the site operator or are used under licence. Flag images are in the public domain or used under their respective licences. You may not copy or redistribute the service without permission.',
        ],
      },
      {
        heading: 'Limitation of liability',
        paragraphs: [
          'To the extent permitted by law, the operator is not liable for damages arising from the use of, or inability to use, the service, nor for any loss of progress or game data. Mandatory consumer rights remain unaffected.',
        ],
      },
      {
        heading: 'Privacy',
        paragraphs: ['The processing of personal data is described in the Privacy Policy.'],
      },
      {
        heading: 'Changes and governing law',
        paragraphs: [
          'We may update these terms; continued use of the service after a change means you accept it. These terms are governed by Italian law, without prejudice to mandatory consumer-protection rules.',
        ],
      },
    ],
  },
};
