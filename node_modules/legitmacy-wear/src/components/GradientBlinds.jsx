import React, { useEffect, useRef } from 'react';

export default function GradientBlinds({
  colors = ['#0C1A2B', '#132840', '#0a1524'],
  speed = 1.5,
  blindWidth = 80,
  className = '',
  interactive = false,
  children
}) {
  const containerRef = useRef(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const container = containerRef.current;
    const blindCount = Math.ceil(container.offsetWidth / blindWidth);

    // Create blind elements
    const blinds = [];
    for (let i = 0; i < blindCount; i++) {
      const blind = document.createElement('div');
      blind.style.position = 'absolute';
      blind.style.top = '0';
      blind.style.left = `${i * blindWidth}px`;
      blind.style.width = `${blindWidth}px`;
      blind.style.height = '100%';
      blind.style.background = colors[i % colors.length];
      blind.style.animation = `slideBlind ${speed + (i % 2) * 0.5}s infinite`;
      blind.style.zIndex = '1';
      container.appendChild(blind);
      blinds.push(blind);
    }

    // Add mouse tracking for interactive mode
    if (interactive) {
      const handleMouseMove = (e) => {
        const rect = container.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        blinds.forEach((blind, i) => {
          const blindX = i * blindWidth;
          const distance = Math.abs(blindX + blindWidth / 2 - x);
          const maxDistance = 300;
          const influence = Math.max(0, 1 - distance / maxDistance);
          
          blind.style.transform = `scaleY(${1 + influence * 0.3})`;
        });
      };

      container.addEventListener('mousemove', handleMouseMove);
      return () => container.removeEventListener('mousemove', handleMouseMove);
    }
  }, [blindWidth, colors.length, speed, interactive]);

  return (
    <div
      ref={containerRef}
      className={`relative ${className}`}
      style={{
        overflow: 'hidden',
        background: colors[0]
      }}
    >
      <style>{`
        @keyframes slideBlind {
          0%, 100% {
            transform: scaleY(1);
          }
          50% {
            transform: scaleY(0.8);
          }
        }
      `}</style>
      {children}
    </div>
  );
}
