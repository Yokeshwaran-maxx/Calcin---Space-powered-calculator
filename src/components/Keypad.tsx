import React from 'react';
import CalculatorButton from './CalculatorButton';
import type { ButtonType } from './CalculatorButton';
import { Delete, X } from 'lucide-react';

interface KeypadProps {
  handlePress: (val: string) => void;
  calculate: () => void;
  clear: () => void;
  backspace: () => void;
  isRad: boolean;
  toggleRad: () => void;
  memoryClear: () => void;
  memoryRecall: () => void;
  memoryAdd: () => void;
  memorySubtract: () => void;
  isScientific: boolean;
}

const Keypad: React.FC<KeypadProps> = ({
  handlePress,
  calculate,
  clear,
  backspace,
  isRad,
  toggleRad,
  memoryClear,
  memoryRecall,
  memoryAdd,
  memorySubtract,
  isScientific
}) => {
  const renderBtn = (label: string | React.ReactNode, action: () => void, type: ButtonType = 'number', colSpan: number = 1) => (
    <CalculatorButton 
      key={typeof label === 'string' ? label : Math.random().toString()} 
      label={label} 
      onClick={action} 
      type={type} 
      className={colSpan > 1 ? `col-span-${colSpan} aspect-auto rounded-full` : 'aspect-square'}
    />
  );

  const clearLabel = (
    <div className="relative flex items-center justify-center w-full h-full">
      <X size={24} className="absolute transition-opacity duration-200 group-hover:opacity-0 opacity-100" />
      <span className="absolute transition-opacity duration-200 group-hover:opacity-100 opacity-0 font-medium">AC</span>
    </div>
  );

  if (!isScientific) {
    return (
      <div className="w-full grid grid-cols-4 gap-3 p-6 pt-0">
        {/* Row 1 */}
        {renderBtn(clearLabel, clear, 'danger')}
        {renderBtn(<Delete size={20} />, backspace, 'danger')}
        {renderBtn('%', () => handlePress('%'), 'operator')}
        {renderBtn('÷', () => handlePress('/'), 'operator')}

        {/* Row 2 */}
        {renderBtn('7', () => handlePress('7'))}
        {renderBtn('8', () => handlePress('8'))}
        {renderBtn('9', () => handlePress('9'))}
        {renderBtn('×', () => handlePress('*'), 'operator')}

        {/* Row 3 */}
        {renderBtn('4', () => handlePress('4'))}
        {renderBtn('5', () => handlePress('5'))}
        {renderBtn('6', () => handlePress('6'))}
        {renderBtn('-', () => handlePress('-'), 'operator')}

        {/* Row 4 */}
        {renderBtn('1', () => handlePress('1'))}
        {renderBtn('2', () => handlePress('2'))}
        {renderBtn('3', () => handlePress('3'))}
        {renderBtn('+', () => handlePress('+'), 'operator')}

        {/* Row 5 */}
        {renderBtn('0', () => handlePress('0'), 'number', 2)}
        {renderBtn('.', () => handlePress('.'))}
        {renderBtn('=', calculate, 'equals')}
      </div>
    );
  }

  return (
    <div className="w-full flex flex-col">
      {/* Rad/Deg Toggle Bar */}
      <div className="flex justify-start px-6 mb-2">
        <div className="bg-black/5 dark:bg-white/5 p-1 rounded-full flex gap-1">
          <button 
            onClick={() => !isRad && toggleRad()}
            className={`px-4 py-1 rounded-full text-xs font-medium transition-all ${isRad ? 'bg-white dark:bg-white/10 text-[#1a1a1a] dark:text-white shadow-sm' : 'text-gray-500 hover:text-black dark:text-gray-400 dark:hover:text-white'}`}
          >
            Rad
          </button>
          <button 
            onClick={() => isRad && toggleRad()}
            className={`px-4 py-1 rounded-full text-xs font-medium transition-all ${!isRad ? 'bg-white dark:bg-white/10 text-[#1a1a1a] dark:text-white shadow-sm' : 'text-gray-500 hover:text-black dark:text-gray-400 dark:hover:text-white'}`}
          >
            Deg
          </button>
        </div>
      </div>

      <div className="w-full grid grid-cols-6 gap-2 sm:gap-3 p-4 sm:p-6 pt-0">
        {/* Row 1 */}
        {renderBtn('π', () => handlePress('π'), 'scientific')}
        {renderBtn('e', () => handlePress('e'), 'scientific')}
        {renderBtn(clearLabel, clear, 'danger')}
        {renderBtn(<Delete size={20} />, backspace, 'danger')}
        {renderBtn('%', () => handlePress('%'), 'operator')}
        {renderBtn('÷', () => handlePress('/'), 'operator')}

        {/* Row 2 */}
        {renderBtn('sin', () => handlePress('sin('), 'scientific')}
        {renderBtn(<span>sin<sup>-1</sup></span>, () => handlePress('asin('), 'scientific')}
        {renderBtn('7', () => handlePress('7'))}
        {renderBtn('8', () => handlePress('8'))}
        {renderBtn('9', () => handlePress('9'))}
        {renderBtn('×', () => handlePress('*'), 'operator')}

        {/* Row 3 */}
        {renderBtn('cos', () => handlePress('cos('), 'scientific')}
        {renderBtn(<span>cos<sup>-1</sup></span>, () => handlePress('acos('), 'scientific')}
        {renderBtn('4', () => handlePress('4'))}
        {renderBtn('5', () => handlePress('5'))}
        {renderBtn('6', () => handlePress('6'))}
        {renderBtn('-', () => handlePress('-'), 'operator')}

        {/* Row 4 */}
        {renderBtn('tan', () => handlePress('tan('), 'scientific')}
        {renderBtn(<span>tan<sup>-1</sup></span>, () => handlePress('atan('), 'scientific')}
        {renderBtn('1', () => handlePress('1'))}
        {renderBtn('2', () => handlePress('2'))}
        {renderBtn('3', () => handlePress('3'))}
        {renderBtn('+', () => handlePress('+'), 'operator')}

        {/* Row 5 */}
        {renderBtn('(', () => handlePress('('), 'scientific')}
        {renderBtn(')', () => handlePress(')'), 'scientific')}
        {renderBtn('0', () => handlePress('0'), 'number', 2)}
        {renderBtn('.', () => handlePress('.'))}
        {renderBtn('=', calculate, 'equals')}
      </div>
    </div>
  );
};

export default React.memo(Keypad);
