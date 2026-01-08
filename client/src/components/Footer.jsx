import React from 'react';
import { Link } from 'react-router-dom';
import { BsFacebook, BsInstagram, BsTwitter, BsGithub, BsDribbble } from 'react-icons/bs';

export default function FooterMain() {
  return (
    <footer className='bg-black text-gray-400 py-16'>
      <div className='w-full max-w-7xl mx-auto px-4'>
 
        <div className='grid grid-cols-4 gap-8'>
          <div>
            <h3 className='text-white font-bold mb-4'>About</h3>
            <ul className='space-y-2'>
              <li>
                <Link 
                  to='https://www.100jsprojects.com'
                  target='_blank'
                  rel='noopener noreferrer'
                  className='hover:text-white'
                >
                  100 JS Projects
                </Link>
              </li>
              <li>
                <Link 
                  to='/about'
                  target='_blank'
                  rel='noopener noreferrer'
                  className='hover:text-white'
                >
                  Sesu's Blog
                </Link>
              </li>
            </ul>
          </div>
          
          <div>
            <h3 className='text-white font-bold mb-4'>Follow us</h3>
            <ul className='space-y-2'>
              <li>
                <Link 
                  to='https://www.github.com/sahandghavidel'
                  target='_blank'
                  rel='noopener noreferrer'
                  className='hover:text-white'
                >
                  Github
                </Link>
              </li>
              <li>
                <Link to='#' className='hover:text-white'>
                  Discord
                </Link>
              </li>
            </ul>
          </div>
          
          <div>
            <h3 className='text-white font-bold mb-4'>Legal</h3>
            <ul className='space-y-2'>
              <li>
                <Link to='#' className='hover:text-white'>
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to='#' className='hover:text-white'>
                  Terms &amp; Conditions
                </Link>
              </li>
            </ul>
          </div>
          
          <div>
            <h3 className='text-white font-bold mb-4'>Site</h3>
            <Link
              to='/'
              className='self-center whitespace-nowrap text-lg font-semibold text-white flex items-center'
            >
              <span className='px-2 py-1 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 rounded-lg text-white mr-2'>
                Sesu's
              </span>
              Blog
            </Link>
          </div>
        </div>

        <div className='border-t border-gray-800 mt-8 pt-8 flex justify-between items-center'>
          <div className='text-sm'>
            <span>© {new Date().getFullYear()} Sesu's blog</span>
          </div>
          
          <div className="flex gap-6 sm:justify-center">
            <Link to='#' className='text-gray-400 hover:text-white'><BsFacebook /></Link>
            <Link to='#' className='text-gray-400 hover:text-white'><BsInstagram /></Link>
            <Link to='#' className='text-gray-400 hover:text-white'><BsTwitter /></Link>
            <Link 
              to='https://github.com/sahandghavidel' 
              className='text-gray-400 hover:text-white'
            >
              <BsGithub />
            </Link>
            <Link to='#' className='text-gray-400 hover:text-white'><BsDribbble /></Link>
          </div>
        </div>

      </div>
    </footer>
  );
}
