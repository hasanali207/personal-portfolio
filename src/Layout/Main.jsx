import React, { useEffect, useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Footer from '../components/Footer';
import Header from '../Pages/Header';
import Navbar from '../components/Navbar';
import Preloader from '../components/Preloader ';
import Contact from '../Pages/Contact';

const Main = () => {
  const [isLoading, setIsLoading] = useState(true);
  const location = useLocation();

  // ✅ যদি path '/portfolio' অথবা '/portfolio/:id' হয়
  const isPortfolioRelatedPage = location.pathname.startsWith('/portfolio');

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1800);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      {isLoading && <Preloader />}

      {!isLoading && isPortfolioRelatedPage && (
        <div>
          <Navbar />
          <Outlet />
          <Contact />
          <Footer />
        </div>
      )}

      {!isLoading && !isPortfolioRelatedPage && (
        <div>
          <Header />
          <Outlet />
          <Footer />
        </div>
      )}
    </>
  );
};

export default Main;
