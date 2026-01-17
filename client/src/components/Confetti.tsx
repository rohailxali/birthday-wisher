import { useEffect, useRef } from 'react';

interface ConfettiPiece {
  x: number;
  y: number;
  vx: number;
  vy: number;
  rotation: number;
  vRotation: number;
  life: number;
  color: string;
  size: number;
}

interface ConfettiProps {
  trigger?: boolean;
  onComplete?: () => void;
}

/**
 * Lightweight confetti animation component
 * Uses canvas for performance, degrades gracefully on low-power devices
 */
export function Confetti({ trigger = false, onComplete }: ConfettiProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const piecesRef = useRef<ConfettiPiece[]>([]);
  const animationIdRef = useRef<number | undefined>(undefined);

  useEffect(() => {
    if (!trigger) return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Set canvas size
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    // Create confetti pieces
    const colors = ['#FF6B6B', '#FFD93D', '#A78BFA', '#60A5FA', '#FF8C42'];
    const pieces: ConfettiPiece[] = [];

    for (let i = 0; i < 50; i++) {
      pieces.push({
        x: Math.random() * canvas.width,
        y: -10,
        vx: (Math.random() - 0.5) * 8,
        vy: Math.random() * 5 + 3,
        rotation: Math.random() * Math.PI * 2,
        vRotation: (Math.random() - 0.5) * 0.2,
        life: 1,
        color: colors[Math.floor(Math.random() * colors.length)],
        size: Math.random() * 4 + 2,
      });
    }

    piecesRef.current = pieces;

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      let hasActive = false;

      for (let i = pieces.length - 1; i >= 0; i--) {
        const piece = pieces[i];

        // Update physics
        piece.x += piece.vx;
        piece.y += piece.vy;
        piece.vy += 0.1; // Gravity
        piece.rotation += piece.vRotation;
        piece.life -= 0.015;

        if (piece.life <= 0) {
          pieces.splice(i, 1);
          continue;
        }

        hasActive = true;

        // Draw piece
        ctx.save();
        ctx.globalAlpha = piece.life;
        ctx.translate(piece.x, piece.y);
        ctx.rotate(piece.rotation);
        ctx.fillStyle = piece.color;
        ctx.fillRect(-piece.size / 2, -piece.size / 2, piece.size, piece.size);
        ctx.restore();
      }

      if (hasActive) {
        animationIdRef.current = requestAnimationFrame(animate);
      } else {
        // Animation complete
        if (onComplete) onComplete();
        canvas.style.display = 'none';
      }
    };

    canvas.style.display = 'block';
    animationIdRef.current = requestAnimationFrame(animate);

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      if (animationIdRef.current) {
        cancelAnimationFrame(animationIdRef.current);
      }
    };
  }, [trigger, onComplete]);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-50"
      style={{ display: 'none' }}
    />
  );
}
