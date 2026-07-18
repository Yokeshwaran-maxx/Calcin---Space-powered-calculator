import React, { useEffect, useRef } from 'react';

const Starfield3D: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    canvas.width = width;
    canvas.height = height;

    const numStars = 500;
    const stars: { x: number; y: number; z: number; pz: number }[] = [];
    const speed = 2.5; // Star movement speed

    for (let i = 0; i < numStars; i++) {
      stars.push({
        x: Math.random() * width - width / 2,
        y: Math.random() * height - height / 2,
        z: Math.random() * width,
        pz: 0,
      });
      stars[i].pz = stars[i].z;
    }

    const handleResize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width;
      canvas.height = height;
    };

    window.addEventListener('resize', handleResize);

    let animationFrameId: number;

    const render = () => {
      // Create a slight trail effect
      ctx.fillStyle = 'rgba(10, 10, 15, 0.2)'; 
      ctx.fillRect(0, 0, width, height);

      const cx = width / 2;
      const cy = height / 2;

      for (let i = 0; i < numStars; i++) {
        const star = stars[i];
        
        star.z -= speed;

        // Reset star when it flies past the camera
        if (star.z <= 1) {
          star.x = Math.random() * width - width / 2;
          star.y = Math.random() * height - height / 2;
          star.z = width;
          star.pz = width;
        }

        // Project 3D space to 2D screen
        const sx = (star.x / star.z) * width + cx;
        const sy = (star.y / star.z) * height + cy;
        
        const px = (star.x / star.pz) * width + cx;
        const py = (star.y / star.pz) * height + cy;
        
        star.pz = star.z;

        // Star properties based on distance
        const opacity = Math.max(0, 1 - star.z / width);
        const size = Math.max(0.5, (1 - star.z / width) * 3);

        ctx.beginPath();
        // Give stars a slight blueish-white magical glow
        ctx.strokeStyle = `rgba(200, 230, 255, ${opacity})`;
        ctx.lineWidth = size;
        ctx.moveTo(px, py);
        ctx.lineTo(sx, sy);
        ctx.stroke();
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 w-full h-full pointer-events-none z-[-1]"
      style={{ background: '#08080c' }} // Deep space background
    />
  );
};

export default React.memo(Starfield3D);
