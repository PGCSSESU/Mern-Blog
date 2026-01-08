import React, { useEffect, useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import CallToAction from '../components/CallToAction';
import PostCard from '../components/PostCard';
import ProgrammingLanguagesCurve from './Lang';
import { motion } from 'framer-motion';

// Import images
import Blog from '../assets/file.webm'; 
import Blog4 from '../assets/java.jpg';
import Blog5 from '../assets/javas.jpg';
import Blog6 from '../assets/node.jpg';
import Blog7 from '../assets/html.jpg';
import Blog8 from '../assets/python.webp';
import Blog9 from '../assets/css.png';
import Lamp from '../assets/article2.png';
import Person from '../assets/article.png';
import Person2 from '../assets/article3.png';
import Person3 from '../assets/article4.png';
import Person4 from '../assets/article5.png';

// Import CSS
import "./Home.css";
import FooterStats from '../components/Footers';

// Custom number animation component
const AnimatedNumber = ({ value, duration = 2000 }) => {
  const [displayValue, setDisplayValue] = useState(0);
  
  useEffect(() => {
    let startTime;
    let animationFrame;
    
    const updateValue = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = timestamp - startTime;
      const percentage = Math.min(progress / duration, 1);
      
      setDisplayValue(Math.floor(percentage * value));
      
      if (progress < duration) {
        animationFrame = requestAnimationFrame(updateValue);
      }
    };
    
    animationFrame = requestAnimationFrame(updateValue);
    
    return () => {
      cancelAnimationFrame(animationFrame);
    };
  }, [value, duration]);
  
  return <span>{displayValue}</span>;
};

export default function Home() {
  const [posts, setPosts] = useState([]);
  const gridRef = useRef(null);
  const trainRef = useRef(null);
  const changingWords = ["LINK", "CODE", "GOAL", "CORE"];
  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const [tutorials, setTutorials] = useState(0);
  const [readers, setReaders] = useState(0);
  const [animationStarted, setAnimationStarted] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentWordIndex((prevIndex) => (prevIndex + 1) % changingWords.length);
    }, 2000); // Change word every 2 seconds

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    setTimeout(() => {
      setTutorials(100);
      setReaders(5200);
      setAnimationStarted(true);
    }, 500); // Delay for smoother effect
  }, []);

  const gridImages = [
    { src: Blog4, alt: "Java Programming", title: "Getting Started with Java", description: "Learn the fundamentals of Java programming" },
    { src: Blog5, alt: "JavaScript Development", title: "Modern JavaScript Techniques", description: "Explore advanced concepts in JS development" },
    { src: Blog6, alt: "Node.js Backend", title: "Building APIs with Node.js", description: "Create robust backend systems with Node" },
    { src: Blog7, alt: "HTML5 Markup", title: "HTML5 for Modern Websites", description: "Master semantic HTML5 elements" },
    { src: Blog8, alt: "Python Programming", title: "Python for Data Science", description: "Use Python to analyze complex datasets" },
    { src: Blog9, alt: "CSS Styling", title: "Advanced CSS Techniques", description: "Create stunning UI with modern CSS" },
    { src: Blog4, alt: "More Java", title: "Java Enterprise Applications", description: "Building scalable enterprise systems" },
    { src: Blog5, alt: "More JavaScript", title: "React.js Development", description: "Creating interactive UIs with React" },
    { src: Blog6, alt: "More Node.js", title: "Microservices with Node.js", description: "Building distributed systems" },
    { src: Blog8, alt: "More Python", title: "Machine Learning with Python", description: "Building intelligent applications" },
    { src: Blog8, alt: "More Python", title: "Machine Learning with Python", description: "Building intelligent applications" },
    { src: Blog8, alt: "More Python", title: "Machine Learning with Python", description: "Building intelligent applications" }
  ];

  useEffect(() => {
    const grid = gridRef.current;
    if (!grid) return;

    const observerOptions = {
      root: null,
      rootMargin: '0px',
      threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, observerOptions);

    const gridItems = grid.querySelectorAll('.masonry-item');
    gridItems.forEach(item => {
      item.classList.remove('is-visible');
      observer.observe(item);
    });

    return () => {
      gridItems.forEach(item => observer.unobserve(item));
    };
  }, []);

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const res = await fetch('/api/post/getPosts');
        const data = await res.json();
        setPosts(data.posts);
      } catch (error) {
        console.error('Failed to fetch posts:', error);
      }
    };
    fetchPosts();
  }, []);

  useEffect(() => {
    const train = trainRef.current;
    if (train) {
      const handleClick = () => {
        train.style.animationPlayState = train.style.animationPlayState === 'paused' ? 'running' : 'paused';
      };
      train.addEventListener('click', handleClick);
      return () => train.removeEventListener('click', handleClick);
    }
  }, []);

  return (
    <div>
      <div className="relative w-full h-[575px] overflow-hidden">
        <video src={Blog} autoPlay loop muted className="w-full h-full object-cover brightness-75" />

        {/* Animated Text */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-blue-50 text-5xl md:text-6xl font-bold tracking-wide flex flex-wrap justify-center">
            {"TECH".split("").map((char, index) => (
              <span key={`tech-${index}`} className="animate-char static">{char}</span>
            ))}
            <span className="mx-2"></span>
            <motion.span
              key={changingWords[currentWordIndex]}
              className="text-yellow-300 inline-block"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
            >
              {changingWords[currentWordIndex]}
            </motion.span>
          </div>
        </div>

        {/* Stats Section */}
        <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex justify-center space-x-12">
          <div className="text-center">
            <div className="text-4xl md:text-6xl font-bold text-yellow-200">
              {animationStarted ? <AnimatedNumber value={tutorials} /> : "0"}
            </div>
            <div className="text-xl text-white">Tutorials</div>
          </div>
          <div className="text-center">
            <div className="text-4xl md:text-6xl font-bold text-yellow-200">
              {animationStarted ? <AnimatedNumber value={readers} /> : "0"}
            </div>
            <div className="text-xl text-white">Readers</div>
          </div>
          <div className="text-center">
            <div className="text-4xl md:text-6xl font-bold text-yellow-200">4.8★</div>
            <div className="text-xl text-white">Rating</div>
          </div>
        </div>
      </div>


      <div className="flex flex-col items-center justify-center min-h-screen bg-blue-50 p-6">
        <div className="max-w-4xl w-full text-center">
          <h1 className="text-4xl lg:text-6xl font-bold text-gray-900 mb-6">
            Welcome to My Blog
          </h1>
          <p className="text-gray-600 text-sm sm:text-base mb-8 leading-relaxed">
            Explore in-depth articles, insightful tutorials, and expert discussions on web development, 
            software engineering, and programming best practices. Stay informed, enhance your skills, 
            and discover the latest trends in the tech industry.
          </p>
          <a
            href="/search"
            className="inline-block px-6 py-3 bg-blue-600 text-white font-bold rounded-lg hover:bg-blue-700 transition-colors duration-300 text-sm sm:text-base"
          >
            Browse All Posts
          </a>

          <div className="mt-10 overflow-hidden">
            <div ref={trainRef} className="flex animate-train whitespace-nowrap">
              {[Lamp, Person, Person2, Person3, Person4, Lamp, Person, Person2, Person3, Person4].map((img, index) => (
                <img 
                  key={index} 
                  src={img} 
                  alt={`Blog Feature ${(index % 5) + 1}`} 
                  className="w-48 h-auto rounded-lg shadow-md inline-block group relative" 
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Grid Section */}
      <div className="w-full  py-12">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-2xl font-bold text-black mb-8 text-center">
            Explore Our Latest Topics
          </h2>
          <div className="masonry-grid" ref={gridRef}>
            {gridImages.map((image, index) => (
              <div key={index} className="masonry-item">
                <Link to={`/search?topic=${image.alt.split(' ')[0].toLowerCase()}`}>
                  <img src={image.src} alt={image.alt} />
                  <div className="masonry-item-content">
                    <h3>{image.title}</h3>
                    <p>{image.description}</p>
                  </div>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </div>
      
      {/* Other Sections */}
      <ProgrammingLanguagesCurve />
      <div className='p-3 dark:bg-slate-700'>
        <CallToAction />
      </div>

      {/* Recent Posts */}
      <div className='bg-black  p-8 mt-12 text-center'>
        <FooterStats />
      </div>
    </div>
  );
}