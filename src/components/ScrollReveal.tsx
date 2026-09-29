import React, { useEffect, useRef, useState } from 'react';

interface ScrollRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number; // Retardo en milisegundos
  direction?: 'up' | 'down' | 'left' | 'right' | 'none';
  duration?: number; // Duración en milisegundos
}

export const ScrollReveal: React.FC<ScrollRevealProps> = ({
  children,
  className = '',
  delay = 0,
  direction = 'up',
  duration = 700,
}) => {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Si el usuario tiene activada la preferencia de reducción de movimiento en su sistema
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          if (ref.current) {
            observer.unobserve(ref.current);
          }
        }
      },
      {
        threshold: 0.08,
        rootMargin: '0px 0px -30px 0px',
      }
    );

    const currentElem = ref.current;
    if (currentElem) {
      observer.observe(currentElem);
    }

    return () => {
      if (currentElem) {
        observer.unobserve(currentElem);
      }
      observer.disconnect();
    };
  }, []);

  const getTransform = () => {
    if (isVisible) {
      return 'translate-x-0 translate-y-0 scale-100 opacity-100';
    }
    switch (direction) {
      case 'up':
        return 'translate-y-7 opacity-0 scale-[0.99]';
      case 'down':
        return '-translate-y-7 opacity-0 scale-[0.99]';
      case 'left':
        return 'translate-x-7 opacity-0';
      case 'right':
        return '-translate-x-7 opacity-0';
      case 'none':
        return 'opacity-0 scale-[0.98]';
      default:
        return 'translate-y-7 opacity-0';
    }
  };

  return (
    <div
      ref={ref}
      style={{
        transitionDuration: `${duration}ms`,
        transitionDelay: `${delay}ms`,
        transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)',
      }}
      className={`transform transition-all will-change-transform ${getTransform()} ${className}`}
    >
      {children}
    </div>
  );
};

export default ScrollReveal;
