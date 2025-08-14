import React, { useState, useEffect } from 'react';

const AnimatedBackground = ({ weatherType }) => {
  const [particles, setParticles] = useState([]);

  useEffect(() => {
    const newParticles = Array.from({ length: 50 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 4 + 1,
      speed: Math.random() * 2 + 1,
    }));
    setParticles(newParticles);
  }, []);

  const getParticleColor = () => {
    switch (weatherType) {
      case 'sunny': return 'bg-yellow-300/20';
      case 'rainy': return 'bg-blue-300/30';
      case 'cloudy': return 'bg-gray-300/20';
      case 'snowy': return 'bg-white/40';
      default: return 'bg-blue-300/20';
    }
  };

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none">
      {particles.map((particle) => (
        <div
          key={particle.id}
          className={`absolute rounded-full ${getParticleColor()} animate-pulse`}
          style={{
            left: `${particle.x}%`,
            top: `${particle.y}%`,
            width: `${particle.size}px`,
            height: `${particle.size}px`,
            animationDelay: `${particle.id * 0.1}s`,
            animationDuration: `${particle.speed + 2}s`,
          }}
        />
      ))}
    </div>
  );
};

export default AnimatedBackground;