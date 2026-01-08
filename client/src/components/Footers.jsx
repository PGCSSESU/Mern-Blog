import React from 'react';
import { Link } from 'react-router-dom';
import CountUp from 'react-countup';
import { useInView } from 'react-intersection-observer';

export default function FooterStats() {
  const { ref, inView } = useInView({
    triggerOnce: true, // Ensures animation only runs once
    threshold: 0.5, // Start animation when 50% of the section is in view
  });

  return (
    <div ref={ref} className='bg-black rounded-lg p-8 mb-12 text-center'>
      <h2 className='text-[40px] font-medium text-white mb-4'>Fuel Your Tech Journey</h2>
      <p className='text-xl text-gray-300 mb-6 max-w-2xl mx-auto'>
        Last week, 5,075 developers, innovators, and tech enthusiasts shared their knowledge. 
        Your unique perspective is the next breakthrough waiting to happen.
      </p>
      <div className='grid grid-cols-3 gap-8 mb-8'>
        <div>
          <p className='text-[56px] font-light text-white mb-2'>
            {inView && <CountUp start={0} end={5075} duration={3} separator="," />}
          </p>
          <p className='text-base text-gray-300'>Tech Creators</p>
        </div>
        <div>
          <p className='text-[56px] font-light text-white mb-2'>
            {inView && <CountUp start={0} end={1248} duration={3} separator="," />}
          </p>
          <p className='text-base text-gray-300'>Published Insights</p>
        </div>
        <div>
          <p className='text-[56px] font-light text-white mb-2'>
            {inView && <CountUp start={0} end={42} duration={3} separator="," />}
          </p>
          <p className='text-base text-gray-300'>Tech Domains</p>
        </div>
      </div>
      <div>
        <Link 
          to='/signup' 
          className='inline-block bg-[#30cf43] hover:bg-green-600 text-black font-medium py-3 px-6 rounded-lg transition duration-300 text-base'
        >
          Start a free trial now →
        </Link>
      </div>
    </div>
  );
}
