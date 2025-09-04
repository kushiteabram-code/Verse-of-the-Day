
import { useState, useEffect } from 'react';
import type { Verse } from '../types';

export const useDailyVerse = (verses: Verse[]): Verse | null => {
  const [dailyVerse, setDailyVerse] = useState<Verse | null>(null);

  useEffect(() => {
    // This logic ensures every user gets the same verse on the same day (UTC).
    const getDailyVerseIndex = () => {
      // Use a fixed epoch to ensure the calculation is consistent over time.
      const epoch = new Date('2024-01-01T00:00:00Z');
      
      const now = new Date();
      // Create a new date object representing the start of the current day in UTC.
      const utcNow = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate()));
      
      const millisecondsInDay = 1000 * 60 * 60 * 24;
      
      // Calculate the number of full days that have passed since the epoch in UTC.
      const daysSinceEpoch = Math.floor((utcNow.getTime() - epoch.getTime()) / millisecondsInDay);
      
      // Use the modulo operator to get an index that wraps around the verses array.
      return daysSinceEpoch % verses.length;
    };

    if (verses && verses.length > 0) {
      const index = getDailyVerseIndex();
      setDailyVerse(verses[index]);
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [verses]); // The verses array is static, so this effect runs once.

  return dailyVerse;
};
