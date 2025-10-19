import React, { useState, useEffect } from 'react';
import { FaChevronUp } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import Preloader from '../components/Preloader ';

const Footer = () => {
  const [showTopButton, setShowTopButton] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [activeId, setActiveId] = useState('');

  const menuItems = [
    { name: 'Portfolio', id: 'portfolio' },
    { name: 'Experience', id: 'experience' },
    { name: 'Skills', id: 'skills' },
    { name: 'About', id: 'about' },
  ];

  const handleScrollToSection = async (id) => {
    setIsLoading(true);
    setActiveId(id);
    await new Promise((resolve) => setTimeout(resolve, 500));

    const section = document.getElementById(id);
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
    }

    setTimeout(() => setIsLoading(false), 500);
  };

  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  useEffect(() => {
    const handleScroll = () => {
      const skillsSection = document.getElementById('skills');
      if (skillsSection) {
        const skillsSectionTop = skillsSection.getBoundingClientRect().top;
        setShowTopButton(skillsSectionTop < window.innerHeight);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="pt-10 border-t border-white/10 bg-[#0b1220]">
      {isLoading && <Preloader />}

      <footer>
        {/* Back to Top Button */}
        {showTopButton && (
          <div className="fixed bottom-10 right-10 z-50">
            <button
              onClick={handleScrollToTop}
              className="flex justify-center items-center p-3 bg-gradient-to-r from-[#8750f7] to-[#ff00d3] text-white rounded-full shadow-lg hover:shadow-xl transition-all duration-300"
            >
              <FaChevronUp size={20} />
            </button>
          </div>
        )}

        <div className="flex justify-center items-center flex-col space-y-8">
          {/* Brand Name */}
          <Link
            to="/"
            onClick={() => handleScrollToSection('header')}
            className="text-2xl font-bold tracking-widest bg-gradient-to-r from-[#8750f7] to-[#ff00d3] text-transparent bg-clip-text hover:scale-105 transition-transform duration-300"
          >
            HasanDevpro
          </Link>

          {/* Navigation */}
          <ul className="flex flex-wrap justify-center gap-6 text-white">
            {menuItems.map((item) => (
              <li
                key={item.id}
                className={`relative text-md tracking-wide cursor-pointer transition-colors duration-300 group ${
                  activeId === item.id
                    ? 'text-gray-400'
                    : 'hover:text-[#8750f7]'
                }`}
                onClick={() => handleScrollToSection(item.id)}
              >
                {item.name}
                <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-gradient-to-r from-[#8750f7] to-[#ff00d3] transition-all duration-300 group-hover:w-full"></span>
              </li>
            ))}
          </ul>

          {/* Divider */}
          <div className="w-2/3 h-[1px] bg-white/10"></div>

          {/* Copyright */}
          <p className="text-xs text-gray-400 tracking-wide">
            © 2018 - {new Date().getFullYear()} HasanDevpro. All rights
            reserved.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Footer;
