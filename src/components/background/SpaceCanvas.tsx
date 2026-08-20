import React, { useEffect, useRef } from 'react';

interface Star {
  x: number;
  y: number;
  radius: number;
  baseAlpha: number;
  alpha: number;
  twinkleSpeed: number;
  color: string;
  depth: number;
}

interface ShootingStar {
  x: number;
  y: number;
  length: number;
  speed: number;
  angle: number;
  opacity: number;
  trailLength: number;
  active: boolean;
}

export const SpaceCanvas: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const mousePos = useRef({ x: 0, y: 0, targetX: 0, targetY: 0 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d', { alpha: false });
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
      initStars();
    };

    window.addEventListener('resize', handleResize);

    const handleMouseMove = (e: MouseEvent) => {
      mousePos.current.targetX = (e.clientX - width / 2) * 0.05;
      mousePos.current.targetY = (e.clientY - height / 2) * 0.05;
    };

    window.addEventListener('mousemove', handleMouseMove);

    // Color palettes for stars
    const starColors = ['#ffffff', '#bae6fd', '#00f5d4', '#e9d5ff', '#fef08a'];

    // Initialize Stars
    let stars: Star[] = [];
    const starCount = Math.floor(Math.min(width, 1920) * 0.18);

    const initStars = () => {
      stars = [];
      for (let i = 0; i < starCount; i++) {
        const depth = Math.random() * 0.8 + 0.2; // 0.2 to 1.0
        stars.push({
          x: Math.random() * width,
          y: Math.random() * height,
          radius: Math.random() * 1.5 * depth + 0.4,
          baseAlpha: Math.random() * 0.7 + 0.3,
          alpha: Math.random() * 0.7 + 0.3,
          twinkleSpeed: (Math.random() * 0.02 + 0.005) * (Math.random() > 0.5 ? 1 : -1),
          color: starColors[Math.floor(Math.random() * starColors.length)],
          depth,
        });
      }
    };

    initStars();

    // Shooting stars / Comets
    const shootingStars: ShootingStar[] = [];
    const maxShootingStars = 3;

    const createShootingStar = () => {
      if (shootingStars.filter(s => s.active).length >= maxShootingStars) return;
      shootingStars.push({
        x: Math.random() * width * 1.2 - width * 0.1,
        y: Math.random() * (height * 0.4),
        length: Math.random() * 80 + 40,
        speed: Math.random() * 8 + 6,
        angle: (Math.PI / 4) + (Math.random() * 0.2 - 0.1), // ~45 deg
        opacity: 1,
        trailLength: Math.random() * 15 + 10,
        active: true,
      });
    };

    let shootingStarTimer = 0;

    // Render loop
    let lastTime = performance.now();

    const render = (time: number) => {
      const delta = (time - lastTime) / 1000;
      lastTime = time;

      // Smooth mouse interpolation
      mousePos.current.x += (mousePos.current.targetX - mousePos.current.x) * 0.05;
      mousePos.current.y += (mousePos.current.targetY - mousePos.current.y) * 0.05;

      // Deep space void gradient background
      const bgGrad = ctx.createRadialGradient(
        width * 0.5,
        height * 0.3,
        50,
        width * 0.5,
        height * 0.5,
        Math.max(width, height) * 0.8
      );
      bgGrad.addColorStop(0, '#070d24'); // deep cosmic blue
      bgGrad.addColorStop(0.5, '#040817'); // space dark
      bgGrad.addColorStop(1, '#02040a'); // void black
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, width, height);

      // Subtle cosmic nebula glow orbs
      ctx.save();
      ctx.globalCompositeOperation = 'screen';
      
      // Cyan nebula
      const nebula1 = ctx.createRadialGradient(width * 0.2, height * 0.3, 0, width * 0.2, height * 0.3, width * 0.4);
      nebula1.addColorStop(0, 'rgba(0, 245, 212, 0.04)');
      nebula1.addColorStop(1, 'transparent');
      ctx.fillStyle = nebula1;
      ctx.fillRect(0, 0, width, height);

      // Purple nebula
      const nebula2 = ctx.createRadialGradient(width * 0.8, height * 0.7, 0, width * 0.8, height * 0.7, width * 0.45);
      nebula2.addColorStop(0, 'rgba(168, 85, 247, 0.045)');
      nebula2.addColorStop(1, 'transparent');
      ctx.fillStyle = nebula2;
      ctx.fillRect(0, 0, width, height);

      ctx.restore();

      // Render & Animate Stars
      for (let i = 0; i < stars.length; i++) {
        const star = stars[i];

        // Twinkle
        star.alpha += star.twinkleSpeed;
        if (star.alpha > 1 || star.alpha < 0.2) {
          star.twinkleSpeed = -star.twinkleSpeed;
        }

        // Mouse Parallax
        const parallaxX = star.x - mousePos.current.x * star.depth;
        const parallaxY = star.y - mousePos.current.y * star.depth;

        // Wrap around screen
        let renderX = (parallaxX % width + width) % width;
        let renderY = (parallaxY % height + height) % height;

        ctx.save();
        ctx.beginPath();
        ctx.arc(renderX, renderY, star.radius, 0, Math.PI * 2);
        ctx.fillStyle = star.color;
        ctx.globalAlpha = Math.max(0.1, Math.min(1, star.alpha));
        
        // Add subtle bloom to brighter stars
        if (star.radius > 1.2) {
          ctx.shadowBlur = 8;
          ctx.shadowColor = star.color;
        }
        
        ctx.fill();
        ctx.restore();
      }

      // Spawn shooting stars periodically
      shootingStarTimer += delta;
      if (shootingStarTimer > 3.5) {
        if (Math.random() < 0.6) {
          createShootingStar();
        }
        shootingStarTimer = 0;
      }

      // Render Shooting Stars
      for (let i = shootingStars.length - 1; i >= 0; i--) {
        const s = shootingStars[i];
        if (!s.active) continue;

        s.x += Math.cos(s.angle) * s.speed;
        s.y += Math.sin(s.angle) * s.speed;
        s.opacity -= 0.012;

        if (s.opacity <= 0 || s.x > width + 100 || s.y > height + 100) {
          s.active = false;
          shootingStars.splice(i, 1);
          continue;
        }

        ctx.save();
        ctx.beginPath();
        const headX = s.x;
        const headY = s.y;
        const tailX = s.x - Math.cos(s.angle) * s.length;
        const tailY = s.y - Math.sin(s.angle) * s.length;

        const cometGrad = ctx.createLinearGradient(headX, headY, tailX, tailY);
        cometGrad.addColorStop(0, `rgba(255, 255, 255, ${s.opacity})`);
        cometGrad.addColorStop(0.3, `rgba(0, 245, 212, ${s.opacity * 0.8})`);
        cometGrad.addColorStop(1, 'rgba(0, 245, 212, 0)');

        ctx.strokeStyle = cometGrad;
        ctx.lineWidth = 2;
        ctx.lineCap = 'round';
        ctx.moveTo(headX, headY);
        ctx.lineTo(tailX, tailY);
        ctx.stroke();

        // Glowing star head
        ctx.beginPath();
        ctx.arc(headX, headY, 2.5, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${s.opacity})`;
        ctx.shadowBlur = 12;
        ctx.shadowColor = '#00f5d4';
        ctx.fill();
        ctx.restore();
      }

      animationFrameId = requestAnimationFrame(render);
    };

    animationFrameId = requestAnimationFrame(render);

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0"
      style={{ width: '100vw', height: '100vh' }}
    />
  );
};
