import { useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import Calculator from './components/Calculator';
import SplashScreen from './components/SplashScreen';

function App() {
  const [showSplash, setShowSplash] = useState(true);

  return (
    <>
      <AnimatePresence>
        {showSplash && <SplashScreen onComplete={() => setShowSplash(false)} />}
      </AnimatePresence>
      <Calculator />
    </>
  );
}

export default App;
