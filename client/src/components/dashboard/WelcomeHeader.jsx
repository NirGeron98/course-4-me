import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search } from 'lucide-react';
import Banner from '../common/Banner';
import Button from '../common/Button';

// Bottom-up: offset and width in the 300x186 drawing, and the fill.
const BOOKS = [
  { bottom: 0, left: 20, width: 250, fill: 'bg-[#2f8d6f]' },
  { bottom: 47, left: 0, width: 220, fill: 'bg-[#e9f4ee]' },
  { bottom: 94, left: 40, width: 232, fill: 'bg-lime' },
  { bottom: 141, left: 14, width: 210, fill: 'bg-[#1d7859]' },
];

const BookStack = () => (
  <div className="relative hidden h-[186px] w-[300px] shrink-0 lg:block" aria-hidden="true">
    {BOOKS.map(({ bottom, left, width, fill }) => (
      <div
        key={bottom}
        className={`absolute h-[42px] overflow-hidden rounded-l-md rounded-r-card ${fill}`}
        style={{ bottom, left, width }}
      >
        <span className="absolute inset-y-0 left-5 w-2 bg-emerald-900/70" />
        <span className="absolute right-5 top-[15px] h-3 w-[70px] rounded-full bg-emerald-900/20" />
      </div>
    ))}
  </div>
);

const WelcomeHeader = ({ userName }) => {
  const navigate = useNavigate();
  const [term, setTerm] = useState('');
  const firstName = (userName || '').trim().split(/\s+/)[0];

  const handleSubmit = (e) => {
    e.preventDefault();
    const query = term.trim();
    navigate(query ? `/search?q=${encodeURIComponent(query)}` : '/search');
  };

  return (
    <Banner>
      <div className="flex items-center justify-between gap-8">
        <div className="min-w-0 flex-1">
          <h1 className="text-[2rem] font-extrabold leading-[1.1] sm:text-5xl">
            היי{firstName ? ` ${firstName}` : ''}, איזה קורס בודקים היום?
          </h1>
          <form
            onSubmit={handleSubmit}
            role="search"
            className="mt-5 flex max-w-xl items-center gap-2.5 rounded-[1.25rem] bg-white py-1.5 pl-1.5 pr-4 text-ink focus-within:ring-2 focus-within:ring-lime"
          >
            <Search className="h-5 w-5 shrink-0" aria-hidden="true" />
            <input
              type="search"
              value={term}
              onChange={(e) => setTerm(e.target.value)}
              aria-label="חיפוש קורס או מרצה"
              placeholder="שם קורס או מרצה"
              className="min-w-0 flex-1 border-0 bg-transparent py-2 text-base placeholder-[#5f6c65] focus:outline-none"
            />
            <Button type="submit" variant="banner" size="lg" className="hover:!bg-hero hover:!text-white">
              חפש
            </Button>
          </form>
        </div>
        <BookStack />
      </div>
    </Banner>
  );
};

export default WelcomeHeader;
