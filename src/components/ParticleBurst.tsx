import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface ParticleBurstProps {
  isActive: boolean;
  onComplete: () => void;
}

interface Particle {
  id: number;
  x: number;
  y: number;
  size: number;
  color: string;
  delay: number;
}

const ParticleBurst: React.FC<ParticleBurstProps> = ({ isActive, onComplete }) => {
  const [particles, setParticles] = useState<Particle[]>([]);

  useEffect(() => {
    if (isActive) {
      // Generate 25 particles
      const newParticles = Array.from({ length: 25 }).map((_, i) => {
        const angle = Math.random() * Math.PI * 2;
        const velocity = Math.random() * 100 + 50; // pixels to travel
        const isPrimary = Math.random() > 0.5;
        
        return {
          id: i,
          x: Math.cos(angle) * velocity,
          y: Math.sin(angle) * velocity,
          size: Math.random() * 4 + 2,
          color: isPrimary ? 'rgba(198, 156, 75, 0.8)' : 'rgba(160, 145, 124, 0.9)',
          delay: Math.random() * 0.1,
        };
      });
      setParticles(newParticles);
      
      const timer = setTimeout(() => {
        onComplete();
        setParticles([]);
      }, 1500);
      
      return () => clearTimeout(timer);
    }
  }, [isActive, onComplete]);

  return (
    <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-10 overflow-hidden">
      <AnimatePresence>
        {isActive && particles.map((p) => (
          <motion.div
            key={p.id}
            initial={{ x: 0, y: 0, scale: 0, opacity: 1, filter: 'blur(0px)' }}
            animate={{ 
              x: p.x, 
              y: p.y - 30, // move slightly upward 
              scale: [0, 1.5, 0],
              opacity: [1, 0.8, 0],
              filter: ['blur(0px)', 'blur(1px)', 'blur(2px)']
            }}
            transition={{ 
              duration: 1 + Math.random() * 0.5, 
              delay: p.delay,
              ease: "easeOut"
            }}
            className="absolute rounded-full"
            style={{
              width: p.size,
              height: p.size,
              backgroundColor: p.color,
              boxShadow: `0 0 ${p.size * 2}px ${p.color}`,
            }}
          />
        ))}
      </AnimatePresence>
    </div>
  );
};

export default React.memo(ParticleBurst);
