import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '../lib/utils';
import { buttonVariants } from '../utils/animations';
import { playTapSound } from '../utils/audio';

export type ButtonType = 'number' | 'operator' | 'action' | 'danger' | 'equals' | 'scientific';

interface CalculatorButtonProps {
  label: string | React.ReactNode;
  onClick: () => void;
  type?: ButtonType;
  className?: string;
  disabled?: boolean;
}

const CalculatorButton: React.FC<CalculatorButtonProps> = ({ 
  label, 
  onClick, 
  type = 'number', 
  className,
  disabled = false
}) => {

  const baseStyles = "relative flex items-center justify-center rounded-full text-xl font-medium transition-colors glass-button select-none group";
  
  const typeStyles = {
    number: "bg-white/60 border border-white/80 shadow-[0_2px_10px_rgba(0,0,0,0.04)] text-[#1a1a1a] hover:bg-white/80 active:bg-white dark:bg-white/10 dark:border-white/5 dark:text-white dark:hover:bg-white/20 dark:active:bg-white/30 dark:shadow-[0_4px_15px_rgba(0,0,0,0.3)] transition-all",
    operator: "bg-gradient-to-br from-[#c69c4b] to-[#a0917c] text-white border-none shadow-[0_4px_15px_rgba(198,156,75,0.3)] dark:shadow-[0_4px_20px_rgba(198,156,75,0.4)]",
    action: "bg-[rgba(240,237,234,0.8)] border-white/50 text-[#1a1a1a] hover:bg-[rgba(230,225,220,0.9)] active:bg-[rgba(220,215,210,1)] dark:bg-white/5 dark:text-white dark:border-white/10 dark:hover:bg-white/10 dark:active:bg-white/15",
    danger: "bg-[#1f1f1f] text-white hover:bg-[#2a2a2a] active:bg-[#000000] shadow-[0_4px_15px_rgba(0,0,0,0.2)] border-none dark:bg-[#ff3b30]/20 dark:text-[#ff3b30] dark:hover:bg-[#ff3b30]/30 dark:active:bg-[#ff3b30]/40",
    equals: "bg-[#111111] text-[#c69c4b] border-none shadow-[0_4px_15px_rgba(0,0,0,0.2)] dark:bg-[#c69c4b] dark:text-[#111111] dark:shadow-[0_4px_20px_rgba(198,156,75,0.3)]",
    scientific: "bg-[rgba(255,255,255,0.4)] border border-[rgba(255,255,255,0.5)] text-[#4a4a4a] text-sm hover:bg-[rgba(255,255,255,0.6)] hover:text-[#1a1a1a] active:bg-[rgba(255,255,255,0.8)] dark:bg-black/20 dark:border-white/5 dark:text-white/70 dark:hover:bg-black/40 dark:hover:text-white dark:active:bg-black/60 transition-all"
  };

  const handleTap = () => {
    if (!disabled) {
      playTapSound();
      onClick();
    }
  };

  return (
    <motion.button
      variants={buttonVariants}
      initial="initial"
      whileHover={!disabled ? "hover" : "initial"}
      whileTap={!disabled ? "tap" : "initial"}
      onClick={handleTap}
      disabled={disabled}
      className={cn(
        baseStyles, 
        typeStyles[type], 
        disabled && "opacity-50 cursor-not-allowed",
        className
      )}
      aria-label={typeof label === 'string' ? label : 'calculator button'}
    >
      {label}
    </motion.button>
  );
};

export default React.memo(CalculatorButton);
