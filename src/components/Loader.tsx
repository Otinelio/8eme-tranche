import React, { useEffect, useState } from 'react';

export const Loader: React.FC = () => {
  const [visible, setVisible] = useState(true);
  const [lineWidth, setLineWidth] = useState(0);

  useEffect(() => {
    // Start line animation immediately
    const lineTimer = setTimeout(() => {
      setLineWidth(40);
    }, 100);

    // Start fade out at 1s
    const fadeTimer = setTimeout(() => {
      setVisible(false);
    }, 1000);

    return () => {
      clearTimeout(lineTimer);
      clearTimeout(fadeTimer);
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100vw',
        height: '100vh',
        backgroundColor: '#2E3A32',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 9999,
        transition: 'opacity 400ms cubic-bezier(0.4, 0, 0.2, 1)',
        opacity: lineWidth === 40 && !visible ? 0 : 1,
        pointerEvents: 'none',
      }}
    >
      <h1
        style={{
          fontFamily: "var(--font-title)",
          fontWeight: 300,
          fontSize: '32px',
          color: '#C2A06D',
          letterSpacing: '-0.02em',
          marginBottom: '12px',
          textTransform: 'none',
        }}
      >
        La 8ème Tranche
      </h1>
      <div
        style={{
          height: '2px',
          backgroundColor: '#A25B39',
          width: `${lineWidth}px`,
          transition: 'width 600ms ease-out',
        }}
      />
    </div>
  );
};
