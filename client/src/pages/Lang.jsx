import React, { useEffect, useState, useRef } from 'react';

const ProgrammingLanguagesCurve = () => {
  const languages = [
    { name: 'JavaScript', color: '#F7DF1E', textColor: 'black', symbol: 'JS' },
    { name: 'Python', color: '#3776AB', textColor: 'white', symbol: 'Py' },
    { name: 'Java', color: '#007396', textColor: 'white', symbol: 'J' },
    { name: 'C++', color: '#00599C', textColor: 'white', symbol: 'C++' },
    { name: 'Ruby', color: '#CC342D', textColor: 'white', symbol: 'Rb' },
    { name: 'Swift', color: '#FA7343', textColor: 'white', symbol: 'Sw' },
    { name: 'Go', color: '#00ADD8', textColor: 'white', symbol: 'Go' },
    { name: 'Rust', color: '#DEA584', textColor: 'black', symbol: 'Rs' },
    { name: 'TypeScript', color: '#3178C6', textColor: 'white', symbol: 'TS' },
    { name: 'PHP', color: '#777BB4', textColor: 'white', symbol: 'PHP' }
  ];

  const [containerWidth, setContainerWidth] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const containerRef = useRef(null);

  const calculatePositions = (width) => {
    const iconSize = 100;
    const gap = 20;
    const totalWidth = languages.length * iconSize + (languages.length - 1) * gap;
    const startX = (width - totalWidth) / 2;

    return languages.map((_, index) => {
      const x = startX + index * (iconSize + gap) + iconSize / 2;
      const progress = index / (languages.length - 1);
      const yPos = Math.sin(progress * Math.PI) * 80;
      
      return {
        left: x,
        top: 120 - yPos
      };
    });
  };

  useEffect(() => {
    const updateWidth = () => {
      const container = document.getElementById('languages-container');
      if (container) {
        setContainerWidth(container.offsetWidth);
      }
    };

    updateWidth();
    window.addEventListener('resize', updateWidth);

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => {
      window.removeEventListener('resize', updateWidth);
      if (containerRef.current) {
        observer.unobserve(containerRef.current);
      }
    };
  }, []);

  const positions = containerWidth ? calculatePositions(containerWidth) : [];
  const centerPoint = containerWidth / 2;

  // Updated dice bounce animation with final rotation at 360deg
  const bounceKeyframes = `
    @keyframes diceBounce {
      0% {
        opacity: 0;
        transform: translate(-50%, -50%) translateY(-100px) rotate(0deg);
      }
      40% {
        opacity: 1;
        transform: translate(-50%, -50%) translateY(20px) rotate(180deg);
      }
      60% {
        transform: translate(-50%, -50%) translateY(-15px) rotate(270deg);
      }
      80% {
        transform: translate(-50%, -50%) translateY(10px) rotate(360deg);
      }
      100% {
        transform: translate(-50%, -50%) translateY(0) rotate(360deg);
      }
    }
  `;

  return (
    <div ref={containerRef} className="w-full max-w-6xl mx-auto px-4 py-12">
      <style>{bounceKeyframes}</style>
      <div id="languages-container" className="relative h-64">
        {containerWidth > 0 && languages.map((lang, index) => (
          <div 
            key={lang.name}
            className={`absolute transition-all duration-700 ease-out hover:scale-110 shadow-lg group
              ${isVisible ? '' : 'opacity-0'}`}
            style={{
              left: isVisible ? (positions[index]?.left || centerPoint) + 'px' : `${centerPoint}px`,
              top: isVisible ? (positions[index]?.top || 120) + 'px' : '120px',
              animation: isVisible ? `diceBounce 0.8s ease-out forwards` : 'none',
              animationDelay: `${index * 0.1}s`,
              transitionDelay: isVisible ? `${0.8 + index * 0.1}s` : '0s',
              zIndex: 10 + index,
            }}
          >
            <div 
              className="w-16 h-16 rounded-2xl flex items-center justify-center shadow-md relative"
              style={{ 
                backgroundColor: lang.color,
                color: lang.textColor
              }}
              data-tooltip={lang.name}
            >
              <span className="text-xl font-bold">
                {lang.name === 'JavaScript' ? 'JS' : lang.symbol}
              </span>
              <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-2 py-1 bg-gray-800 text-white text-sm rounded opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none">
                {lang.name}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="text-center">
        <h3 className="text-gray-500 uppercase tracking-wider text-sm mb-2">LANGUAGES</h3>
        <h2 className="text-5xl font-bold mb-6">Code in anything.</h2>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-6">
          Frontend, backend, data science, mobile, desktop applications, 
          embedded systems, machine learning, game development, 
          web services, cloud functions, blockchain.
          <span className="font-bold"> Yes.</span>
        </p>
        <a 
          href="#" 
          className="inline-flex items-center text-blue-600 hover:text-blue-800"
        >
          Explore the language ecosystem 
          <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path>
          </svg>
        </a>
      </div>
    </div>
  );
};

export default ProgrammingLanguagesCurve;