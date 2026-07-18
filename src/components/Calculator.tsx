import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Clock, Calculator as CalcIcon, FlaskConical, Sun, Moon } from 'lucide-react';
import { useCalculator } from '../hooks/useCalculator';
import Display from './Display';
import Keypad from './Keypad';
import HistoryDrawer from './HistoryDrawer';
import ParticleBurst from './ParticleBurst';
import { containerVariants } from '../utils/animations';

const Calculator: React.FC = () => {
  const calc = useCalculator();
  const [isHistoryOpen, setIsHistoryOpen] = useState(false);
  const [isScientific, setIsScientific] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);

  useEffect(() => {
    if (isDarkMode) {
      document.body.classList.add('dark');
      document.documentElement.classList.add('dark');
    } else {
      document.body.classList.remove('dark');
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  return (
    <div className="relative min-h-screen w-full flex items-center justify-center p-4">
      {/* Calculator Container */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative w-full max-w-[420px] h-[850px] max-h-[95vh] glass-panel rounded-4xl flex flex-col overflow-hidden shadow-[0_0_50px_rgba(0,0,0,0.5)] border border-white/10"
      >
        {/* Special Particles on Equals */}
        <ParticleBurst 
          isActive={calc.isAnimated} 
          onComplete={() => calc.setIsAnimated(false)} 
        />

        {/* Header Options */}
        <div className="absolute top-6 left-6 right-6 flex justify-between items-center z-20">
          <button 
            onClick={() => setIsScientific(!isScientific)}
            className="text-gray-500 hover:text-black dark:text-gray-400 dark:hover:text-white transition-colors flex items-center gap-2 text-xs font-medium tracking-widest uppercase"
          >
            {isScientific ? <FlaskConical size={16} /> : <CalcIcon size={16} />}
            <span>{isScientific ? 'Scientific' : 'Basic'}</span>
          </button>
          
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setIsDarkMode(!isDarkMode)}
              className="text-gray-500 hover:text-black dark:text-gray-400 dark:hover:text-white transition-colors"
              aria-label="Toggle Dark Mode"
            >
              {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
            </button>
            <button 
              onClick={() => setIsHistoryOpen(true)}
              className="text-gray-500 hover:text-black dark:text-gray-400 dark:hover:text-white transition-colors"
              aria-label="History"
            >
              <Clock size={20} />
            </button>
          </div>
        </div>

        {/* Display Area */}
        <Display 
          expression={calc.expression}
          result={calc.displayResult}
          isResultAnimated={calc.isAnimated}
        />

        {/* Keypad Area */}
        <div className="flex-1 flex flex-col justify-end pb-4 relative z-20">
          <Keypad 
            handlePress={calc.handlePress}
            calculate={calc.calculate}
            clear={calc.clear}
            backspace={calc.backspace}
            isRad={calc.isRad}
            toggleRad={calc.toggleRad}
            memoryClear={calc.memoryClear}
            memoryRecall={calc.memoryRecall}
            memoryAdd={calc.memoryAdd}
            memorySubtract={calc.memorySubtract}
            isScientific={isScientific}
          />
        </div>

        {/* History Drawer */}
        <HistoryDrawer 
          isOpen={isHistoryOpen}
          onClose={() => setIsHistoryOpen(false)}
          history={calc.history}
          clearHistory={calc.clearHistory}
        />
      </motion.div>
    </div>
  );
};

export default Calculator;
