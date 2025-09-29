import { useEffect, useRef } from 'react';

export const Particles = ({ 
  particleColors = ['#ffffff'], 
  particleCount = 100,
  particleSpread = 8,
  speed = 0.05,
  particleBaseSize = 50,
  moveParticlesOnHover = false,
  alphaParticles = true,
  disableRotation = false 
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Set canvas size
    const resizeCanvas = () => {
      const parent = canvas.parentElement;
      if (parent) {
        canvas.width = parent.offsetWidth;
        canvas.height = Math.max(parent.offsetHeight, window.innerHeight);
      }
    };
    resizeCanvas();

    // Particle system
    const particles: Array<{
      x: number;
      y: number;
      vx: number;
      vy: number;
      size: number;
      alpha: number;
    }> = [];

    // Initialize particles
    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * speed,
        vy: (Math.random() - 0.5) * speed,
        size: Math.random() * particleBaseSize / 10 + 1,
        alpha: alphaParticles ? Math.random() * 0.5 + 0.3 : 0.8,
      });
    }

    let animationId: number;
    let mouseX = 0;
    let mouseY = 0;

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      particles.forEach((particle, index) => {
        // Update position
        particle.x += particle.vx;
        particle.y += particle.vy;

        // Mouse interaction
        if (moveParticlesOnHover) {
          const dx = mouseX - particle.x;
          const dy = mouseY - particle.y;
          const distance = Math.sqrt(dx * dx + dy * dy);
          
          if (distance < 100) {
            particle.vx += dx * 0.0001;
            particle.vy += dy * 0.0001;
          }
        }

        // Wrap around edges
        if (particle.x < 0) particle.x = canvas.width;
        if (particle.x > canvas.width) particle.x = 0;
        if (particle.y < 0) particle.y = canvas.height;
        if (particle.y > canvas.height) particle.y = 0;

        // Draw particle
        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
        
        // Use random color from particleColors array
        const colorIndex = index % particleColors.length;
        const color = particleColors[colorIndex];
        
        if (color.startsWith('hsl')) {
          ctx.fillStyle = color.replace(')', `, ${particle.alpha})`).replace('hsl', 'hsla');
        } else {
          // Fallback for hex colors
          ctx.fillStyle = `rgba(255, 255, 255, ${particle.alpha})`;
        }
        
        ctx.fill();
      });

      animationId = requestAnimationFrame(animate);
    };

    animate();

    const handleMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    };

    const handleResize = () => {
      resizeCanvas();
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
    };
  }, [particleCount, particleSpread, speed, particleBaseSize, moveParticlesOnHover, alphaParticles]);

  return (
    <canvas
      ref={canvasRef}
      className="w-full h-full"
      style={{ 
        background: 'transparent',
        pointerEvents: 'none'
      }}
    />
  );
};