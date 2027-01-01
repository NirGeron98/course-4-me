import React from 'react';
import { ShieldCheck } from 'lucide-react';

const TIPS = [
  'השתמש בסיסמה חזקה וייחודית',
  'אל תשתף את פרטי הכניסה שלך עם אחרים',
  'התנתק מהמערכת כשאתה מסיים להשתמש בה',
];

const SecurityInfo = () => (
  <section className="rounded-card-lg border border-slate-200 bg-surface-raised p-5 sm:p-7">
    <h2 className="text-2xl font-bold text-slate-900">מידע אבטחה</h2>
    <p className="mt-2 text-slate-700">המידע שלך נשמר בצורה מוצפנת ואינו נחשף לגורמים חיצוניים.</p>
    <ul className="mt-4 space-y-2 text-slate-800">
      {TIPS.map((tip) => (
        <li key={tip} className="flex items-center gap-2.5">
          <ShieldCheck className="h-5 w-5 shrink-0 text-brand" aria-hidden="true" />
          {tip}
        </li>
      ))}
    </ul>
  </section>
);

export default SecurityInfo;
