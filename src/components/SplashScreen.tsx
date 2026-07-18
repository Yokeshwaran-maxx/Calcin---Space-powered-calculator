import React from 'react';
import { motion } from 'framer-motion';

interface SplashScreenProps {
  onComplete: () => void;
}

const playPopSound = () => {
  try {
    const AudioContext = window.AudioContext || (window as any).webkitAudioContext;
    if (!AudioContext) return;
    
    const ctx = new AudioContext();
    if (ctx.state === 'suspended') {
      ctx.resume();
    }

    // Deep space "whoosh" sweep
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(150, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(30, ctx.currentTime + 0.6);
    
    gain.gain.setValueAtTime(0, ctx.currentTime);
    gain.gain.linearRampToValueAtTime(0.5, ctx.currentTime + 0.1);
    gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.6);
    
    osc.connect(gain);
    gain.connect(ctx.destination);
    
    osc.start(ctx.currentTime);
    osc.stop(ctx.currentTime + 0.6);
    
    // High-pitched crystal "pop"
    const popOsc = ctx.createOscillator();
    const popGain = ctx.createGain();
    popOsc.type = 'sine';
    popOsc.frequency.setValueAtTime(1200, ctx.currentTime);
    popOsc.frequency.exponentialRampToValueAtTime(200, ctx.currentTime + 0.15);
    
    popGain.gain.setValueAtTime(0.2, ctx.currentTime);
    popGain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.15);
    
    popOsc.connect(popGain);
    popGain.connect(ctx.destination);
    popOsc.start(ctx.currentTime);
    popOsc.stop(ctx.currentTime + 0.15);
  } catch (e) {
    console.log("Sound effect blocked by browser autoplay policy.");
  }
};

const SplashScreen: React.FC<SplashScreenProps> = ({ onComplete }) => {
  React.useEffect(() => {
    // The zoom "pop out" starts at 1.54s (0.7 times mark of the 2.2s duration)
    const timer = setTimeout(() => {
      playPopSound();
    }, 1540);
    return () => clearTimeout(timer);
  }, []);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      animate={{ opacity: 0 }}
      transition={{ duration: 0.8, delay: 1.8, ease: "easeInOut" }}
      onAnimationComplete={onComplete}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#f4f4f4] dark:bg-[#111111]"
    >
      <motion.svg 
        xmlns="http://www.w3.org/2000/svg" 
        viewBox="0 0 120 120"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ 
          scale: [0, 1.2, 1, 1, 40], 
          opacity: [0, 1, 1, 1, 0] 
        }}
        transition={{ 
          duration: 2.2, 
          times: [0, 0.2, 0.3, 0.7, 1], 
          ease: "easeInOut"
        }}
        className="w-32 h-32"
      >
        <g transform="rotate(-25, 60, 60)">
          <circle cx="60" cy="60" r="24" className="fill-[#1a1a1a] dark:fill-white transition-colors duration-500" />
          <path d="M 6,60 A 54,16 0 0,0 114,60" className="stroke-[#1a1a1a] dark:stroke-white transition-colors duration-500" fill="none" strokeWidth="8" strokeLinecap="round" />
          <path d="M 16,60 A 44,11 0 0,1 104,60" className="stroke-[#1a1a1a] dark:stroke-white transition-colors duration-500" fill="none" strokeWidth="5" strokeLinecap="round" />
        </g>
      </motion.svg>
    </motion.div>
  );
};

export default SplashScreen;
