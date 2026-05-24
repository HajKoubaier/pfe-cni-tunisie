
import React from 'react';

interface LogoCNIProps {
    className?: string;
    size?: string;
    withText?: boolean;
}

const LogoCNI: React.FC<LogoCNIProps> = ({ className = '', size = '100%', withText = true }) => {
    // If size is a number, treat it as pixels. careful with percentages
    const widthStyle = typeof size === 'number' ? `${size}px` : size;

    return (
        <div className={`relative inline-block ${className}`} style={{ width: widthStyle }}>
            <img
                src="/assets/images/cni_logo.png"
                alt="Centre National de l'Informatique"
                className="w-full h-auto object-contain drop-shadow-md hover:drop-shadow-xl transition-all duration-300"
            />
        </div>
    );
};

export default LogoCNI;
