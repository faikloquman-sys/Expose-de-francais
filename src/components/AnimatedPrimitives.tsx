import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { Trophy } from 'lucide-react';
import { getStudentLabel, StudentId } from '../data/slidesData';

interface AnimatedCounterProps {
  value: number;
  decimals?: number;
  suffix?: string;
  prefix?: string;
  durationMs?: number;
  className?: string;
}

export const AnimatedCounter: React.FC<AnimatedCounterProps> = ({
  value,
  decimals = 0,
  suffix = '',
  prefix = '',
  durationMs = 850,
  className = '',
}) => {
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setDisplay(value);
      return;
    }

    let rafId = 0;
    const start = performance.now();

    const tick = (now: number) => {
      const elapsed = now - start;
      const t = Math.min(1, elapsed / durationMs);
      const eased = t === 1 ? 1 : 1 - Math.pow(2, -10 * t);
      setDisplay(value * eased);
      if (t < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [value, durationMs]);

  const formatted =
    decimals > 0
      ? display.toFixed(decimals).replace('.', ',')
      : Math.round(display).toLocaleString('fr-FR');

  return (
    <span className={`font-mono tabular-nums ${className}`}>
      {prefix}
      {formatted}
      {suffix}
    </span>
  );
};

interface SlideTitleProps {
  student: StudentId;
  section: string;
  slideIndex: number;
  totalSlides: number;
  prefix: string;
  highlight: string;
  suffix?: string;
  subtitle: string;
}

export const SlideHeader: React.FC<SlideTitleProps> = ({
  student,
  section,
  slideIndex,
  totalSlides,
  prefix,
  highlight,
  suffix = '',
  subtitle,
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.38, ease: [0.16, 1, 0.3, 1] }}
      className="mb-4 shrink-0"
    >
      <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-semibold tracking-wide text-[#FDE04F] mb-1.5">
        <span className="order-1">{getStudentLabel(student)}</span>
        <span aria-hidden="true" className="order-2 text-white/35">
          ·
        </span>
        <motion.span
          initial={{ opacity: 0, x: -20, scale: 0.94 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="order-4 basis-full mt-1 font-display text-3xl sm:text-4xl lg:text-[2.6rem] font-extrabold leading-[1.08] tracking-tight text-[#FDE04F]"
        >
          {section}
        </motion.span>
        <span aria-hidden="true" className="hidden">
          ·
        </span>
        <span className="order-3 font-mono tabular-nums text-sky-200/85">
          Diapositive {String(slideIndex).padStart(2, '0')} / {totalSlides}
        </span>
      </div>
      <h2
        className="font-display text-xl sm:text-2xl lg:text-[1.65rem] font-bold leading-[1.18] tracking-tight text-white max-w-4xl"
        style={{ textWrap: 'balance' }}
      >
        {prefix}
        <span className="text-[#EF4444]">{highlight}</span>
        {suffix}
      </h2>
      <p className="mt-1 text-sm sm:text-[15px] text-sky-100/85 max-w-3xl leading-relaxed">
        {subtitle}
      </p>
    </motion.div>
  );
};

export const MoroccoStarBall: React.FC<{ className?: string }> = ({
  className = '',
}) => (
  <motion.svg
    viewBox="0 0 120 120"
    className={className}
    animate={{ rotate: 360 }}
    transition={{ duration: 36, repeat: Infinity, ease: 'linear' }}
    aria-hidden="true"
  >
    <defs>
      <radialGradient id="ballGlow" cx="35%" cy="30%" r="70%">
        <stop offset="0%" stopColor="#FFFFFF" />
        <stop offset="70%" stopColor="#E2E8F0" />
        <stop offset="100%" stopColor="#94A3B8" />
      </radialGradient>
    </defs>
    <circle
      cx="60"
      cy="60"
      r="54"
      fill="url(#ballGlow)"
      stroke="#C12B2A"
      strokeWidth="3"
    />
    <path
      d="M60 32 L66.5 51 L86.5 51 L70.3 62.7 L76.5 81.8 L60 70 L43.5 81.8 L49.7 62.7 L33.5 51 L53.5 51 Z"
      fill="none"
      stroke="#006233"
      strokeWidth="3.5"
      strokeLinejoin="round"
    />
    <path
      d="M60 6 L60 32 M109 42 L86.5 51 M93 102 L76.5 81.8 M27 102 L43.5 81.8 M11 42 L33.5 51"
      stroke="#C12B2A"
      strokeWidth="2.5"
      strokeLinecap="round"
      opacity="0.7"
    />
  </motion.svg>
);

interface MediaFrameProps {
  src: string;
  alt: string;
  caption?: string;
  className?: string;
  imgWidth?: number;
  imgHeight?: number;
}

export const MediaFrame: React.FC<MediaFrameProps> = ({
  src,
  alt,
  caption,
  className = '',
  imgWidth,
  imgHeight,
}) => {
  const [hasError, setHasError] = useState(false);

  return (
    <div
      className={`relative min-h-0 overflow-hidden rounded-xl border border-white/15 bg-[#082B4B] ${className}`}
    >
      {!hasError ? (
        <img
          src={src}
          alt={alt}
          width={imgWidth}
          height={imgHeight}
          referrerPolicy="no-referrer"
          onError={() => setHasError(true)}
          className="h-full w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
        />
      ) : (
        <div className="flex h-full min-h-[160px] w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-[#0A365E] to-[#114D84] p-6 text-center">
          <Trophy className="h-8 w-8 text-[#FDE04F]" />
          <p className="text-xs font-medium text-sky-100">{alt}</p>
        </div>
      )}
      {caption && (
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#051B30]/95 via-[#051B30]/75 to-transparent px-4 py-2.5">
          <p className="text-xs font-medium text-sky-100/95">{caption}</p>
        </div>
      )}
    </div>
  );
};

export type CountryFlagKey =
  | 'morocco'
  | 'spain'
  | 'portugal'
  | 'germany'
  | 'south-africa'
  | 'qatar'
  | 'korea-japan'
  | 'brazil';

export const CountryFlagBackdrop: React.FC<{
  country: CountryFlagKey;
  opacityClass?: string;
}> = ({ country, opacityClass = 'opacity-45' }) => {
  const renderFlag = () => {
    switch (country) {
      case 'germany':
        return (
          <svg
            viewBox="0 0 300 180"
            preserveAspectRatio="none"
            className="h-full w-full"
          >
            <rect width="300" height="60" y="0" fill="#0B0F19" />
            <rect width="300" height="60" y="60" fill="#DD0000" />
            <rect width="300" height="60" y="120" fill="#FFCE00" />
          </svg>
        );
      case 'south-africa':
        return (
          <svg
            viewBox="0 0 300 200"
            preserveAspectRatio="none"
            className="h-full w-full"
          >
            <rect width="300" height="100" y="0" fill="#DE3831" />
            <rect width="300" height="100" y="100" fill="#002395" />
            <polygon points="0,0 135,100 0,200" fill="#FFFFFF" />
            <rect x="115" y="75" width="185" height="50" fill="#FFFFFF" />
            <polygon points="0,12 122,100 0,188" fill="#007A4D" />
            <rect x="112" y="83" width="188" height="34" fill="#007A4D" />
            <polygon points="0,28 96,100 0,172" fill="#FFB612" />
            <polygon points="0,42 78,100 0,158" fill="#111111" />
          </svg>
        );
      case 'qatar':
        return (
          <svg
            viewBox="0 0 300 180"
            preserveAspectRatio="none"
            className="h-full w-full"
          >
            <rect width="300" height="180" fill="#8D1B3D" />
            <polygon
              points="0,0 92,0 110,10 92,20 110,30 92,40 110,50 92,60 110,70 92,80 110,90 92,100 110,110 92,120 110,130 92,140 110,150 92,160 110,170 92,180 0,180"
              fill="#FFFFFF"
            />
          </svg>
        );
      case 'korea-japan':
        return (
          <svg
            viewBox="0 0 300 180"
            preserveAspectRatio="none"
            className="h-full w-full"
          >
            {/* Left half: South Korea */}
            <rect width="150" height="180" x="0" fill="#F8FAFC" />
            <g transform="translate(75, 90)">
              <circle r="34" fill="#CD2E3A" />
              <path
                d="M-34,0 A17,17 0 0,1 0,0 A17,17 0 0,0 34,0 A34,34 0 0,1 -34,0 Z"
                fill="#0047A0"
              />
            </g>
            {/* Four subtle corner trigrams */}
            <g stroke="#111827" strokeWidth="3.5" strokeLinecap="round">
              <line x1="25" y1="35" x2="45" y2="23" />
              <line x1="28" y1="41" x2="48" y2="29" />
              <line x1="102" y1="23" x2="122" y2="35" />
              <line x1="99" y1="29" x2="119" y2="41" />
              <line x1="25" y1="145" x2="45" y2="157" />
              <line x1="102" y1="157" x2="122" y2="145" />
            </g>
            {/* Divider */}
            <line
              x1="150"
              y1="0"
              x2="150"
              y2="180"
              stroke="#0A365E"
              strokeWidth="4"
            />
            {/* Right half: Japan */}
            <rect width="150" height="180" x="150" fill="#FFFFFF" />
            <circle cx="225" cy="90" r="38" fill="#BC002D" />
          </svg>
        );
      case 'morocco':
        return (
          <svg
            viewBox="0 0 300 200"
            preserveAspectRatio="none"
            className="h-full w-full"
          >
            <rect width="300" height="200" fill="#C1272D" />
            <path
              d="M150 56 L160.5 88 L194 88 L166.8 107.8 L177.2 140 L150 120 L122.8 140 L133.2 107.8 L106 88 L139.5 88 Z"
              fill="none"
              stroke="#006233"
              strokeWidth="7"
              strokeLinejoin="round"
            />
          </svg>
        );
      case 'spain':
        return (
          <svg
            viewBox="0 0 300 200"
            preserveAspectRatio="none"
            className="h-full w-full"
          >
            <rect width="300" height="50" y="0" fill="#AA151B" />
            <rect width="300" height="100" y="50" fill="#F1BF00" />
            <rect width="300" height="50" y="150" fill="#AA151B" />
            <circle cx="95" cy="100" r="18" fill="#AA151B" opacity="0.65" />
          </svg>
        );
      case 'portugal':
        return (
          <svg
            viewBox="0 0 300 200"
            preserveAspectRatio="none"
            className="h-full w-full"
          >
            <rect width="120" height="200" x="0" fill="#006600" />
            <rect width="180" height="200" x="120" fill="#FF0000" />
            <circle
              cx="120"
              cy="100"
              r="30"
              fill="#FFCE00"
              stroke="#002395"
              strokeWidth="3"
            />
          </svg>
        );
      case 'brazil':
        return (
          <svg
            viewBox="0 0 300 200"
            preserveAspectRatio="none"
            className="h-full w-full"
          >
            <rect width="300" height="200" fill="#009C3B" />
            <polygon points="150,22 272,100 150,178 28,100" fill="#FFDF00" />
            <circle cx="150" cy="100" r="42" fill="#002776" />
            <path
              d="M111 92 Q150 78 189 104"
              fill="none"
              stroke="#FFFFFF"
              strokeWidth="6"
            />
          </svg>
        );
    }
  };

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      <div className={`h-full w-full ${opacityClass}`}>{renderFlag()}</div>
      <div className="absolute inset-0 bg-gradient-to-r from-[#061F36]/92 via-[#082D4F]/78 to-[#082D4F]/60" />
    </div>
  );
};

