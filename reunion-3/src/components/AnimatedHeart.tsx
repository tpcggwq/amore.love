import React, { useEffect, useRef } from 'react';

const AnimatedHeart: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = 400;
    canvas.height = 400;

    const particles: Array<{
      x: number;
      y: number;
      targetX: number;
      targetY: number;
      size: number;
      opacity: number;
      pulse: number;
    }> = [];

    // Create heart shape with particles
    const createHeartParticles = () => {
      for (let t = 0; t < Math.PI * 2; t += 0.1) {
        const x = 16 * Math.pow(Math.sin(t), 3);
        const y = -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t));
        
        particles.push({
          x: 200 + x * 8 + (Math.random() - 0.5) * 20,
          y: 200 + y * 8 + (Math.random() - 0.5) * 20,
          targetX: 200 + x * 8,
          targetY: 200 + y * 8,
          size: Math.random() * 3 + 2,
          opacity: Math.random() * 0.8 + 0.2,
          pulse: Math.random() * Math.PI * 2
        });
      }
    };

    createHeartParticles();

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      particles.forEach(particle => {
        // Gentle drift towards target position
        particle.x += (particle.targetX - particle.x) * 0.05;
        particle.y += (particle.targetY - particle.y) * 0.05;
        
        // Pulsing effect
        particle.pulse += 0.02;
        const pulseSize = particle.size + Math.sin(particle.pulse) * 1;
        const pulseOpacity = particle.opacity + Math.sin(particle.pulse) * 0.3;
        
        // Draw glowing particle
        ctx.save();
        ctx.globalAlpha = pulseOpacity;
        ctx.shadowBlur = 15;
        ctx.shadowColor = '#B76E79';
        ctx.fillStyle = '#B76E79';
        ctx.beginPath();
        ctx.arc(particle.x, particle.y, pulseSize, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      });

      requestAnimationFrame(animate);
    };

    animate();
  }, []);

  return (
    <div className="mb-8 flex justify-center">
      <canvas
        ref={canvasRef}
        className="animate-pulse-gentle"
        width={400}
        height={400}
      />
    </div>
  );
};

export default AnimatedHeart;