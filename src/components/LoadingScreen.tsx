import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';

interface LoadingScreenProps {
  visible: boolean;
}

export const LoadingScreen: React.FC<LoadingScreenProps> = ({ visible }) => {
  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="loading-screen"
          style={{ padding: '24px', textAlign: 'center' }}
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.45, ease: 'easeOut' }}
        >
          <div className="loader-ring" />
          <div
            style={{
              fontFamily: 'Space Grotesk, sans-serif',
              fontSize: '14px',
              letterSpacing: '0.18em',
              color: '#e2e8f0',
            }}
          >
            INITIALIZING STUDIO // ADAM VASIK
          </div>
          <div
            style={{
              fontFamily: 'JetBrains Mono, monospace',
              fontSize: '11px',
              color: '#64748b',
            }}
          >
            Compiling procedural shaders &amp; holographic forge
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
