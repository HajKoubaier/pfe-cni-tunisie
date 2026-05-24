import React from 'react';
import MotifGeometrique from './MotifGeometrique';

const GlobalDecorations: React.FC = () => {
  return (
    <div className="fixed inset-0 pointer-events-none z-[100] overflow-hidden">
      {/* Top Left */}
      <div className="absolute top-[-50px] left-[-50px] w-[400px] h-[400px] opacity-[0.15] animate-float">
        <MotifGeometrique />
      </div>

      {/* Top Right */}
      <div className="absolute top-[80px] right-[-80px] w-[350px] h-[350px] opacity-[0.12] animate-float" style={{ animationDelay: '1s' }}>
        <MotifGeometrique />
      </div>

      {/* Bottom Left */}
      <div className="absolute bottom-[40px] left-[-80px] w-[380px] h-[380px] opacity-[0.12] animate-float" style={{ animationDelay: '2s' }}>
        <MotifGeometrique />
      </div>

      {/* Bottom Right */}
      <div className="absolute bottom-[-80px] right-[-50px] w-[450px] h-[450px] opacity-[0.18] animate-float" style={{ animationDelay: '3s' }}>
        <MotifGeometrique />
      </div>

      {/* Side - Mid Right */}
      <div className="absolute top-[50%] right-[-100px] -translate-y-1/2 w-[300px] h-[300px] opacity-[0.08] animate-float" style={{ animationDelay: '1.5s' }}>
        <MotifGeometrique />
      </div>

      {/* Side - Mid Left */}
      <div className="absolute top-[35%] left-[-100px] w-[250px] h-[250px] opacity-[0.08] animate-float" style={{ animationDelay: '2.5s' }}>
        <MotifGeometrique />
      </div>
    </div>
  );
};

export default GlobalDecorations;
