import { Button } from "flowbite-react";
import { FaPlus } from "react-icons/fa";
import Js from "../assets/nodejs.jpg";
import Js1 from "../assets/js1.jpg";
import Javas from "../assets/next.jpg";
import { useState } from "react";

export default function CallToAction() {
  const [activeCard, setActiveCard] = useState(null);
  
  return (
    <div className="flex flex-col md:flex-row items-center  p-12 rounded-xl">
      <div className="flex-1 text-left md:mr-16">
        <h2 className="text-4xl font-bold text-gray-900">
          Unlock Your JavaScript Potential.
        </h2>
        <p className="text-gray-600 my-4 leading-relaxed">
          Master JavaScript with hands-on projects and interactive learning. 
          Build real-world applications and elevate your coding skills.
        </p>
        <Button gradientDuoTone="purpleToPink" className="rounded-tl-xl rounded-bl-none">
          <a href="https://www.100jsprojects.com" target="_blank" rel="noopener noreferrer">
            Start Learning Today
          </a>
        </Button>
      </div>
      
      {/* Card stack with fixed hover effects */}
      <div className="relative flex-1 h-80 mt-16 md:mt-0">
        {/* Left card */}
        <div 
          className={`group absolute w-40 md:w-52 h-56 md:h-64 shadow-lg rounded-xl -rotate-6 top-0 left-8 md:left-0 overflow-hidden transition-all duration-500 
            ${activeCard === 'left' ? 'z-30 scale-110' : activeCard === null ? 'z-10' : 'z-5'}`}
          onMouseEnter={() => setActiveCard('left')}
          onMouseLeave={() => setActiveCard(null)}
        >
          <img 
            src={Js1} 
            alt="JavaScript" 
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
          />
        </div>
        
        {/* Main center card */}
        <div 
          className={`group absolute w-44 md:w-52 h-60 md:h-64 rounded-xl shadow-2xl left-1/2 -translate-x-1/2 overflow-hidden bg-white transition-all duration-500 
            ${activeCard === 'center' ? 'z-30' : activeCard === null ? 'z-20' : 'z-5'}`}
          onMouseEnter={() => setActiveCard('center')}
          onMouseLeave={() => setActiveCard(null)}
        >
          <img 
            src={Js} 
            alt="JavaScript" 
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
          />
        </div>
        
        {/* Right card */}
        <div 
          className={`group absolute w-40 md:w-52 h-56 md:h-64 shadow-lg rounded-xl rotate-6 top-0 right-8 md:right-0 overflow-hidden transition-all duration-500 
            ${activeCard === 'right' ? 'z-30 scale-110' : activeCard === null ? 'z-10' : 'z-5'}`}
          onMouseEnter={() => setActiveCard('right')}
          onMouseLeave={() => setActiveCard(null)}
        >
          <img 
            src={Javas} 
            alt="JavaScript" 
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
          />
        </div>
      </div>
    </div>
  );
}