import React from 'react';

const Avatar = ({ src, alt }) => {
  return (
    <div className="relative inline-block">
      {/* Outer Glow container */}
      <div className="absolute inset-0 bg-cyber-blue blur-lg opacity-40 clip-hexagon transform scale-110"></div>
      
      {/* Border wrapper */}
      <div className="relative p-1 bg-gradient-to-tr from-cyber-blue via-cyber-dark to-cyber-coral clip-hexagon shadow-neon-blue">
        {/* Inner Image */}
        <div className="bg-cyber-dark clip-hexagon p-1">
          <img 
            src={src} 
            alt={alt} 
            className="w-32 h-32 md:w-40 md:h-40 object-cover clip-hexagon"
          />
        </div>
      </div>
    </div>
  );
};

export default Avatar;
