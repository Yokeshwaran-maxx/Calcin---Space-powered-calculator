import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { drawerVariants } from '../utils/animations';
import type { HistoryItem } from '../hooks/useCalculator';
import { X, Trash2 } from 'lucide-react';

interface HistoryDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  history: HistoryItem[];
  clearHistory: () => void;
}

const HistoryDrawer: React.FC<HistoryDrawerProps> = ({ isOpen, onClose, history, clearHistory }) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-black/40 z-20 rounded-4xl backdrop-blur-sm"
            onClick={onClose}
          />
          <motion.div
            variants={drawerVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="absolute top-0 right-0 bottom-0 w-3/4 max-w-sm bg-[#f9f8f6] dark:bg-[#2a2a2d] shadow-2xl z-30 rounded-r-4xl rounded-l-2xl border-l border-black/10 dark:border-white/10 flex flex-col transition-colors duration-500"
          >
            <div className="flex justify-between items-center p-6 border-b border-black/10 dark:border-white/10">
              <h2 className="text-[#1a1a1a] dark:text-white text-lg font-medium tracking-wide">History</h2>
              <button onClick={onClose} className="text-gray-500 hover:text-black dark:text-gray-400 dark:hover:text-white transition-colors">
                <X size={20} />
              </button>
            </div>
            
            <div className="flex-1 overflow-y-auto p-6 space-y-6 custom-scrollbar">
              {history.length === 0 ? (
                <div className="text-gray-500 text-center mt-10">No history yet</div>
              ) : (
                history.map((item) => (
                  <div key={item.id} className="flex flex-col items-end text-right">
                    <span className="text-gray-500 dark:text-gray-400 text-sm mb-1">{item.expression}</span>
                    <span className="text-[#1a1a1a] dark:text-white text-2xl font-light">{item.result}</span>
                  </div>
                ))
              )}
            </div>

            {history.length > 0 && (
              <div className="p-6 border-t border-black/10 dark:border-white/10">
                <button 
                  onClick={clearHistory}
                  className="w-full py-3 rounded-2xl bg-black/5 hover:bg-black/10 dark:bg-white/5 dark:hover:bg-white/10 text-red-500 dark:text-red-400 flex items-center justify-center gap-2 transition-colors"
                >
                  <Trash2 size={18} />
                  Clear History
                </button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default React.memo(HistoryDrawer);
