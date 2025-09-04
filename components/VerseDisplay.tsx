
import React from 'react';
import type { Verse } from '../types';

interface VerseDisplayProps {
  verse: Verse | null;
}

const VerseDisplay: React.FC<VerseDisplayProps> = ({ verse }) => {
  if (!verse) {
    return (
      <div className="text-center animate-pulse">
        <div className="h-8 bg-gray-300 rounded w-3/4 mx-auto mb-4"></div>
        <div className="h-6 bg-gray-300 rounded w-1/2 mx-auto mb-4"></div>
        <div className="h-6 bg-gray-300 rounded w-2/3 mx-auto"></div>
        <div className="h-4 bg-gray-300 rounded w-1/4 mx-auto mt-6"></div>
      </div>
    );
  }

  return (
    <div className="text-center transition-opacity duration-500 ease-in opacity-100">
      <blockquote className="font-serif text-2xl sm:text-3xl md:text-4xl leading-relaxed md:leading-loose text-charcoal italic">
        “{verse.verseText}”
      </blockquote>
      <cite className="block font-sans text-lg md:text-xl text-charcoal/80 mt-6 not-italic">
        {verse.book} {verse.chapter}:{verse.verseNumber}
      </cite>
    </div>
  );
};

export default VerseDisplay;
