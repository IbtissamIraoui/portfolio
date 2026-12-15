import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import config from '../config';
import Desktop from './Desktop';
import Mobile from './Mobile';
import { useMediaQuery } from './shared';

/** Écran d'accueil très court, ignoré si l'utilisateur préfère moins d'animations. */
function Splash({ onDone }: { onDone: () => void }) {
  return (
    <motion.button
      type="button"
      onClick={onDone}
      aria-label="Skip"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="fixed inset-0 z-[3000] grid place-items-center bg-[#faf6f2]"
    >
      <motion.span
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8 }}
        onAnimationComplete={() => setTimeout(onDone, 500)}
        className="text-5xl text-[#e9a49d] sm:text-6xl"
        style={{ fontFamily: "'Pacifico', 'Segoe Script', cursive" }}
      >
        {config.name.split(' ')[0]}
      </motion.span>
    </motion.button>
  );
}

export default function OSApp() {
  const isMobile = useMediaQuery('(max-width: 767px)');
  const reduced = useMediaQuery('(prefers-reduced-motion: reduce)');
  const [booting, setBooting] = useState(!reduced);

  return (
    <>
      <AnimatePresence>{booting && <Splash key="splash" onDone={() => setBooting(false)} />}</AnimatePresence>
      {isMobile ? <Mobile /> : <Desktop />}
    </>
  );
}
