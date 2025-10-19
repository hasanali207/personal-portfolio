import { useEffect, useState } from 'react';

const Preloader = () => {
  const [loadingText, setLoadingText] = useState('');
  const [isSlideUp, setIsSlideUp] = useState(false);
  const [show, setShow] = useState(true);
  const fullText = 'HASAN DEV';

  useEffect(() => {
    let currentIndex = 0;

    const typeWriter = () => {
      if (currentIndex < fullText.length) {
        const nextChar = fullText[currentIndex];
        if (nextChar !== undefined) {
          setLoadingText((prevText) => prevText + nextChar);
          currentIndex += 1;
        }
      } else {
        clearInterval(typingInterval);
        setTimeout(() => {
          setIsSlideUp(true);
          setTimeout(() => {
            setShow(false); // Proper React way to hide component
          }, 3000);
        }, 3000);
      }
    };

    const typingInterval = setInterval(typeWriter, 120);
    return () => clearInterval(typingInterval);
  }, []);

  if (!show) return null;

  return (
    <div
      className={`preloader fixed inset-0 flex items-center justify-center bg-[#0a192f] text-white z-50 transition-transform duration-1000 ${
        isSlideUp ? 'slide-up' : ''
      }`}
    >
      <h1
        className="text-4xl font-semibold text-[#ddd] tracking-widest bg-gradient-to-r from-primary via-[#8750f7] to-[#ff00d3] bg-300% text-transparent bg-clip-text animate-gradient"
        style={{ letterSpacing: '10px' }}
      >
        {loadingText}
      </h1>
    </div>
  );
};

export default Preloader;
