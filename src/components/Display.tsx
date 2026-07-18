import React, { useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { resultVariants } from '../utils/animations';

interface DisplayProps {
  expression: string;
  result: string;
  isResultAnimated: boolean;
}

const Display: React.FC<DisplayProps> = ({ expression, result, isResultAnimated }) => {
  const resultRef = useRef<HTMLDivElement>(null);
  const exprRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to right when text exceeds container
  useEffect(() => {
    if (resultRef.current) {
      resultRef.current.scrollLeft = resultRef.current.scrollWidth;
    }
  }, [result]);

  useEffect(() => {
    if (exprRef.current) {
      exprRef.current.scrollLeft = exprRef.current.scrollWidth;
    }
  }, [expression]);

  // Adjust font size based on length
  const getFontSize = (text: string) => {
    if (text.length > 15) return 'text-4xl';
    if (text.length > 10) return 'text-5xl';
    return 'text-6xl';
  };

  return (
    <div className="w-full flex flex-col justify-end items-end p-6 h-40 mt-4 overflow-hidden relative">
      {/* Reflection effect removed */}

      {/* Expression (History) */}
      <div 
        ref={exprRef}
        className="text-gray-500 dark:text-gray-400 text-lg w-full text-right overflow-x-auto whitespace-nowrap mb-2 hide-scrollbar transition-all duration-300"
        style={{ scrollBehavior: 'smooth' }}
      >
        {expression || '\u00A0'}
      </div>

      {/* Current Result / Input */}
      <AnimatePresence mode="wait">
        <motion.div
          key={isResultAnimated ? 'animated' : 'normal'}
          variants={resultVariants}
          initial="initial"
          animate={isResultAnimated ? "calculated" : "initial"}
          ref={resultRef}
          className={`w-full text-right text-[#1a1a1a] dark:text-white font-light overflow-x-auto whitespace-nowrap hide-scrollbar ${getFontSize(result)}`}
          style={{ scrollBehavior: 'smooth' }}
        >
          {result || '0'}
        </motion.div>
      </AnimatePresence>
    </div>
  );
};

export default React.memo(Display);
