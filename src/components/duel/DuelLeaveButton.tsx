import { useNavigate } from 'react-router-dom';
import { useTranslation } from '../../i18n/useTranslation';

/**
 * Esce dalla partita 1vs1 tornando a /online. Smontando la pagina la sessione
 * viene distrutta e l'avversario vede la disconnessione (e puo' uscire a sua
 * volta dall'overlay). Con `confirm` chiede conferma: serve durante la partita
 * per evitare uscite accidentali.
 */
export function DuelLeaveButton({ confirm = false }: { confirm?: boolean }) {
  const navigate = useNavigate();
  const { t } = useTranslation();

  const handleClick = () => {
    if (confirm && !window.confirm(t('duel.leave.confirm'))) return;
    navigate('/online');
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      className="text-sm font-semibold text-slate-400 underline-offset-2 hover:text-danger-600 hover:underline dark:hover:text-danger-500"
    >
      {t('duel.leave.button')}
    </button>
  );
}
