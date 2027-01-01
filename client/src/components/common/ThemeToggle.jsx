import React from 'react';
import { Moon, Sun } from 'lucide-react';
import { useTheme } from '../../utils/theme';

// ThemeToggle — switches the whole site between light and dark.
const ThemeToggle = ({ className = '' }) => {
  const { isDark, toggleTheme } = useTheme();
  const label = isDark ? 'מעבר למצב בהיר' : 'מעבר למצב כהה';
  const Icon = isDark ? Sun : Moon;

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={label}
      title={label}
      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-button bg-slate-200/70 text-slate-800 transition-colors duration-ui hover:bg-slate-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand ${className}`.trim()}
    >
      <Icon className="h-5 w-5" aria-hidden="true" />
    </button>
  );
};

export default ThemeToggle;
