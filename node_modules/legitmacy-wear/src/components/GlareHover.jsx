import React, { useRef, useEffect } from 'react';

const GlareHover = ({
  children,
  glareColor = 'rgba(255, 255, 255, 0.2)',
  glareSize = 300,
  glareOpacity = 0.5,
  borderRadius = '0.75rem',
  scale = 1.02,
  shadowColor = 'rgba(0, 0, 0, 0.15)',
  duration = 0.3,
  easing = 'ease-out',
  containerClassName = '',
  childrenClassName = ''
}) => {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const handleMouseMove = e => {
      const rect = container.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      container.style.setProperty('--glare-x', `${x}px`);
      container.style.setProperty('--glare-y', `${y}px`);
    };

    const handleMouseEnter = () => {
      container.style.setProperty('--glare-opacity', glareOpacity);
      container.style.setProperty('--scale', scale);
    };

    const handleMouseLeave = () => {
      container.style.setProperty('--glare-opacity', '0');
      container.style.setProperty('--scale', '1');
      container.style.setProperty('--glare-x', '50%');
      container.style.setProperty('--glare-y', '50%');
    };

    container.addEventListener('mousemove', handleMouseMove);
    container.addEventListener('mouseenter', handleMouseEnter);
    container.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      container.removeEventListener('mousemove', handleMouseMove);
      container.removeEventListener('mouseenter', handleMouseEnter);
      container.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [glareOpacity, scale]);

  const glareStyle = {
    '--glare-color': glareColor,
    '--glare-size': `${glareSize}px`,
    '--glare-opacity': '0',
    '--scale': '1',
    '--glare-x': '50%',
    '--glare-y': '50%',
    '--border-radius': borderRadius,
    '--duration': duration,
    '--shadow-color': shadowColor
  };

  return (
    <div
      ref={containerRef}
      className={`relative overflow-hidden transition-all ${containerClassName}`}
      style={{
        ...glareStyle,
        borderRadius: borderRadius,
        boxShadow: `0 8px 32px var(--shadow-color)`,
        transform: `scale(var(--scale))`,
        transformStyle: 'preserve-3d',
        transitionDuration: `${duration}s`,
        transitionTimingFunction: easing
      }}
    >
      {children && typeof children === 'string' ? (
        <div className={childrenClassName}>{children}</div>
      ) : (
        children
      )}

      <div
        className="absolute pointer-events-none"
        style={{
          width: 'var(--glare-size)',
          height: 'var(--glare-size)',
          background: `radial-gradient(circle, var(--glare-color), transparent)`,
          left: 'var(--glare-x)',
          top: 'var(--glare-y)',
          transform: 'translate(-50%, -50%)',
          opacity: 'var(--glare-opacity)',
          transition: `opacity ${duration}s ${easing}`,
          mixBlendMode: 'screen'
        }}
      />
    </div>
  );
};

export default GlareHover;
