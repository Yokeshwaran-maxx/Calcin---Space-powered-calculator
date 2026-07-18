import { useState, useCallback, useEffect } from 'react';
import { evaluate } from 'mathjs';
import { playShimmerSound } from '../utils/audio';

export interface HistoryItem {
  id: string;
  expression: string;
  result: string;
  timestamp: number;
}

export const useCalculator = () => {
  const [input, setInput] = useState<string>('');
  const [expression, setExpression] = useState<string>('');
  const [result, setResult] = useState<string>('0');
  const [preview, setPreview] = useState<string>('');
  const [isRad, setIsRad] = useState<boolean>(true);
  const [memory, setMemory] = useState<number>(0);
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [isAnimated, setIsAnimated] = useState<boolean>(false);

  // Attempt to evaluate current input for preview
  useEffect(() => {
    if (!input) {
      setPreview('');
      return;
    }
    try {
      // Very basic sanitize for preview, don't show if it ends with operator
      if (/[\+\-\*\/\(\^\!]$/.test(input)) {
        setPreview('');
        return;
      }
      
      let evalStr = input;
      // Convert π symbol to 'pi' for mathjs evaluation
      evalStr = evalStr.replace(/π/g, 'pi');
      // Convert degrees to radians if needed for trig functions
      if (!isRad) {
        // A simple approach: mathjs doesn't easily global switch to degrees, 
        // so we could parse and replace or just evaluate in radians as default and 
        // let the user know. For a true scientific calculator, we'd traverse the AST.
        // For this demo, we'll replace common trig functions if not in Rad mode.
        evalStr = evalStr.replace(/sin\(/g, 'sin(pi/180 * ');
        evalStr = evalStr.replace(/cos\(/g, 'cos(pi/180 * ');
        evalStr = evalStr.replace(/tan\(/g, 'tan(pi/180 * ');
      }
      
      const res = evaluate(evalStr);
      if (typeof res === 'number' && !isNaN(res) && isFinite(res)) {
        setPreview(formatResult(res));
      } else {
        setPreview('');
      }
    } catch (e) {
      setPreview('');
    }
  }, [input, isRad]);

  const formatResult = (num: number): string => {
    // If integer, return as string up to 15 digits
    // If float, precision up to 10 decimals
    if (Number.isInteger(num)) return num.toString();
    return parseFloat(num.toPrecision(12)).toString();
  };

  const handlePress = useCallback((val: string) => {
    setInput(prev => {
      if (prev === '0' && !['.', '+', '-', '*', '/'].includes(val)) {
        return val;
      }
      return prev + val;
    });
    // Reset animation state when typing starts
    if (isAnimated) setIsAnimated(false);
  }, [isAnimated]);

  const calculate = useCallback(() => {
    if (!input) return;
    try {
      let evalStr = input;
      // Convert π symbol to 'pi' for mathjs evaluation
      evalStr = evalStr.replace(/π/g, 'pi');
      if (!isRad) {
        evalStr = evalStr.replace(/sin\(/g, 'sin(pi/180 * ');
        evalStr = evalStr.replace(/cos\(/g, 'cos(pi/180 * ');
        evalStr = evalStr.replace(/tan\(/g, 'tan(pi/180 * ');
      }
      const rawRes = evaluate(evalStr);
      const formattedRes = formatResult(Number(rawRes));
      
      setExpression(input + ' =');
      setResult(formattedRes);
      setInput(formattedRes);
      setIsAnimated(true);
      playShimmerSound();

      // Add to history
      const newHistoryItem = {
        id: Math.random().toString(36).substr(2, 9),
        expression: input,
        result: formattedRes,
        timestamp: Date.now()
      };
      setHistory(prev => [newHistoryItem, ...prev].slice(0, 50));
    } catch (e) {
      setResult('Error');
      setInput('');
      setExpression('');
    }
  }, [input, isRad]);

  const clear = useCallback(() => {
    setInput('');
    setExpression('');
    setResult('0');
    setPreview('');
    setIsAnimated(false);
  }, []);

  const backspace = useCallback(() => {
    setInput(prev => prev.slice(0, -1));
  }, []);

  const toggleRad = useCallback(() => {
    setIsRad(prev => !prev);
  }, []);

  // Memory functions
  const memoryClear = useCallback(() => setMemory(0), []);
  const memoryRecall = useCallback(() => setInput(prev => prev + memory.toString()), [memory]);
  const memoryAdd = useCallback(() => {
    try {
      const val = evaluate(input || result);
      setMemory(prev => prev + Number(val));
    } catch (e) { /* ignore */ }
  }, [input, result]);
  const memorySubtract = useCallback(() => {
    try {
      const val = evaluate(input || result);
      setMemory(prev => prev - Number(val));
    } catch (e) { /* ignore */ }
  }, [input, result]);

  // Keyboard support
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const { key } = e;
      if (/^[0-9\.\+\-\*\/\(\)]$/.test(key)) {
        e.preventDefault();
        handlePress(key);
      } else if (key === 'Enter' || key === '=') {
        e.preventDefault();
        calculate();
      } else if (key === 'Backspace') {
        e.preventDefault();
        backspace();
      } else if (key === 'Escape') {
        e.preventDefault();
        clear();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handlePress, calculate, backspace, clear]);

  return {
    input,
    expression,
    result: input ? (preview || input) : result, 
    // Wait, the display should show `input` as main, and `preview` somewhere?
    // Let's refine this: 
    // `displayResult` is what's shown in large text. If user is typing, show input.
    // If calculation just finished, input == formattedRes, so it shows formattedRes.
    displayResult: input || result,
    isRad,
    history,
    memory,
    isAnimated,
    handlePress,
    calculate,
    clear,
    backspace,
    toggleRad,
    memoryClear,
    memoryRecall,
    memoryAdd,
    memorySubtract,
    setIsAnimated,
    clearHistory: () => setHistory([])
  };
};
