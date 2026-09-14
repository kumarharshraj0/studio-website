import React from 'react';

const AnimatedHeading = ({ text, className = "", as: Component = "h2", delayOffset = 0 }) => {
  if (!text) return null;
  
  const words = text.split(" ");

  return (
    <Component className={`flex flex-wrap ${className}`}>
      {words.map((word, index) => (
        <span key={index} className="mask-reveal-container mr-[0.25em]">
          <span
            className="animate-mask-reveal"
            style={{ animationDelay: `${delayOffset + index * 0.1}s` }}
          >
            {word}
          </span>
        </span>
      ))}
    </Component>
  );
};

export default AnimatedHeading;
