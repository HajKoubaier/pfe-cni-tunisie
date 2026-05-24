import React, { useEffect, useRef } from 'react';
import mermaid from 'mermaid';

interface UseCaseDiagramProps {
  /** Mermaid diagram definition */
  diagram: string;
}

const UseCaseDiagram: React.FC<UseCaseDiagramProps> = ({ diagram }) => {
  const mermaidRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    mermaid.initialize({
      startOnLoad: true,
      theme: 'default',
      securityLevel: 'loose',
      fontFamily: 'inherit',
    });
    
    if (mermaidRef.current) {
      mermaidRef.current.innerHTML = diagram;
      mermaid.contentLoaded();
    }
  }, [diagram]);

  return (
    <div className="my-6 p-6 bg-white/80 rounded-2xl shadow-lg border border-slate-100 backdrop-blur-sm">
      <div ref={mermaidRef} className="mermaid flex justify-center overflow-x-auto">
        {diagram}
      </div>
    </div>
  );
};

export default UseCaseDiagram;
