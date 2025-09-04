
import React from 'react';

const Header: React.FC = () => {
  const today = new Date();
  const options: Intl.DateTimeFormatOptions = {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  };
  const formattedDate = today.toLocaleDateString('it-IT', options);

  return (
    <header className="text-center w-full">
      <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-maroon font-sans tracking-wide">
        Unfiltered Verse of the Day
      </h1>
      <div className="w-24 h-px bg-gold mx-auto mt-4 mb-4"></div>
      <p className="text-lg text-charcoal/80 font-sans">{formattedDate}</p>
    </header>
  );
};

export default Header;
