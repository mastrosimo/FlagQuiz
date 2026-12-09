import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useDuelSession } from '../../duel/useDuelSession';
import { useTranslation } from '../../i18n/useTranslation';

/**
 * Avviso "avversario disconnesso". Volutamente NON bloccante: prima era un
 * overlay a tutto schermo che intercettava ogni clic e, se la riconnessione
 * non veniva rilevata, impediva di rispondere per interi round (le domande
 * scadevano da sole). Ora e' una barra in alto: il resto della pagina resta
 * pienamente cliccabile e il giocatore puo' sempre uscire.
 */
export function DuelDisconnectedOverlay() {
  const { t } = useTranslation();
  const { mockControls } = useDuelSession();
  const navigate = useNavigate();

  return (
    <motion.div
      initial={{ opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      role="status"
      className="fixed inset-x-0 top-16 z-40 mx-auto flex w-[calc(100%-2rem)] max-w-md items-center justify-between gap-3 rounded-2xl bg-slate-900/95 px-4 py-3 text-white shadow-xl"
    >
      <p className="flex items-center gap-2 text-sm font-semibold">
        <span aria-hidden="true">📡</span>
        {t('duel.disconnected.title')}
      </p>
      <div className="flex shrink-0 items-center gap-2">
        {mockControls && (
          <button
            type="button"
            onClick={mockControls.opponentReconnect}
            className="rounded-lg bg-white px-3 py-1.5 text-xs font-semibold text-slate-900"
          >
            {t('duel.disconnected.reconnectButton')}
          </button>
        )}
        <button
          type="button"
          onClick={() => navigate('/online')}
          className="rounded-lg bg-brand-600 px-3 py-1.5 text-xs font-bold text-white hover:bg-brand-500"
        >
          {t('duel.disconnected.leaveButton')}
        </button>
      </div>
    </motion.div>
  );
}
