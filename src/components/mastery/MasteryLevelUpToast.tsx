import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { useMasteryStore } from '../../store/masteryStore';
import { MASTERY_LEVEL_META } from '../../utils/mastery';
import { COUNTRY_BY_CODE } from '../../data/countries';
import { useSound } from '../../hooks/useSound';
import { useTranslation } from '../../i18n/useTranslation';

export function MasteryLevelUpToast() {
  const lastLevelUps = useMasteryStore((state) => state.lastLevelUps);
  const clearLastLevelUps = useMasteryStore((state) => state.clearLastLevelUps);
  const { playUnlock } = useSound();
  const { t, locale } = useTranslation();
  const { pathname } = useLocation();
  const previousPathname = useRef(pathname);

  // I level-up nascono a fine partita e si mostrano sui risultati: lasciando
  // quella pagina (es. "Rigioca") non devono restare a schermo.
  useEffect(() => {
    if (previousPathname.current !== pathname && previousPathname.current === '/results') {
      clearLastLevelUps();
    }
    previousPathname.current = pathname;
  }, [pathname, clearLastLevelUps]);

  useEffect(() => {
    if (lastLevelUps.length === 0) return;
    playUnlock();
    const timeout = setTimeout(clearLastLevelUps, 4500);
    return () => clearTimeout(timeout);
  }, [lastLevelUps]);

  return (
    <div className="pointer-events-none fixed inset-x-0 top-4 z-50 flex flex-col items-center gap-2 px-4">
      <AnimatePresence>
        {/* Un solo toast per volta (il piu' alto di livello) con contatore dei
            restanti: una decina di toast impilati coprirebbe la pagina. */}
        {[...lastLevelUps]
          .sort((a, b) => Number(b.level === 'master') - Number(a.level === 'master'))
          .slice(0, 1)
          .map((event, index) => {
          const country = COUNTRY_BY_CODE[event.code];
          if (!country) return null;
          const meta = MASTERY_LEVEL_META[event.level];
          const isMaster = event.level === 'master';

          return (
            <motion.div
              key="mastery-level-up"
              initial={{ opacity: 0, y: -24, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -24, scale: 0.9 }}
              transition={{ type: 'spring', stiffness: 300, damping: 22, delay: index * 0.08 }}
              className="pointer-events-auto flex items-center gap-3 rounded-2xl bg-gradient-to-r from-brand-600 to-brand-500 px-5 py-3 text-white shadow-xl"
              role="status"
            >
              <span className="text-2xl" aria-hidden="true">{meta.icon}</span>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide opacity-90">
                  {isMaster ? t('mastery.levelUpMasterTitle') : t('mastery.levelUpTitle')}
                </p>
                <p className="font-display font-bold">
                  {country.name[locale]} · {t(meta.labelKey)}
                  {lastLevelUps.length > 1 && (
                    <span className="ml-2 rounded-full bg-white/25 px-2 py-0.5 text-xs font-bold">
                      +{lastLevelUps.length - 1}
                    </span>
                  )}
                </p>
              </div>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
}
