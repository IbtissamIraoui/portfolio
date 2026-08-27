import React from 'react';

interface WaveDividerProps {
  /** Color of the wave (CSS color or Tailwind-compatible). Defaults to the page background. */
  fillTop?: string;
  fillBottom?: string;
  /** Flip the wave vertically */
  flip?: boolean;
  /** Which wave shape to use */
  variant?: 'wave1' | 'wave2' | 'wave3';
  className?: string;
}

const WaveDivider: React.FC<WaveDividerProps> = ({
  fillTop = 'currentColor',
  fillBottom = 'currentColor',
  flip = false,
  variant = 'wave1',
  className = '',
}) => {
  const paths: Record<string, string> = {
    wave1: 'M0,64 C320,120 640,0 960,64 C1280,128 1440,32 1440,32 L1440,0 L0,0 Z',
    wave2: 'M0,96 C240,32 480,128 720,64 C960,0 1200,96 1440,64 L1440,0 L0,0 Z',
    wave3: 'M0,48 C180,96 360,0 540,48 C720,96 900,0 1080,48 C1260,96 1440,48 1440,48 L1440,0 L0,0 Z',
  };

  return (
    <div
      className={`relative w-full overflow-hidden leading-[0] ${flip ? 'rotate-180' : ''} ${className}`}
      aria-hidden="true"
    >
      <svg
        className="relative block w-full h-[60px] md:h-[80px]"
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 1440 128"
        preserveAspectRatio="none"
      >
        {/* Background fill (bottom color) */}
        <rect width="1440" height="128" fill={fillBottom} />
        {/* Wave path (top color) */}
        <path d={paths[variant]} fill={fillTop} />
      </svg>
    </div>
  );
};

export default WaveDivider;
