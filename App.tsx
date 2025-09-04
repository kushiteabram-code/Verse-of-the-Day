
import React from 'react';
import { verses } from './data/verses';
import { useDailyVerse } from './hooks/useDailyVerse';
import Header from './components/Header';
import VerseDisplay from './components/VerseDisplay';
import Footer from './components/Footer';

const App: React.FC = () => {
  const dailyVerse = useDailyVerse(verses);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-parchment text-charcoal font-sans p-4 sm:p-6 md:p-8">
      <div className="w-full max-w-3xl mx-auto flex flex-col flex-grow justify-center">
        <Header />
        <main className="my-8 md:my-12">
          <VerseDisplay verse={dailyVerse} />
        </main>
      </div>
      <Footer />
    </div>
  );
};

export default App;
