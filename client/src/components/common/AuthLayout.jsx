import React from "react";
import { Star, MessageCircle, Heart } from "lucide-react";
import Card from "./Card";
import ServerWakeNotice from "./ServerWakeNotice";
import ThemeToggle from "./ThemeToggle";

// AuthLayout — shared shell for Login / Signup / ForgotPassword /
// ResetPassword. Split-screen on lg: (brand/value panel beside the form),
// single column below. Pages pass their form as children; it is rendered
// inside a Card under the title.
const VALUE_PROPS = [
  {
    icon: Star,
    title: "ביקורות אמיתיות",
    text: "דירוגים וחוות דעת של סטודנטים על קורסים ומרצים",
  },
  {
    icon: Heart,
    title: "מעקב אישי",
    text: "עקבו אחרי הקורסים והמרצים שמעניינים אתכם",
  },
  {
    icon: MessageCircle,
    title: "קהילה משתפת",
    text: "שתפו את הניסיון שלכם ועזרו לסטודנטים אחרים לבחור נכון",
  },
];

const AuthLayout = ({ title, subtitle, children }) => {
  return (
    <div className="flex min-h-screen bg-surface p-3 sm:p-4" dir="rtl">
      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex items-center justify-between px-1 sm:px-4">
          <span className="text-xl font-extrabold text-slate-900 lg:invisible">{'Course4Me'}</span>
          <ThemeToggle />
        </div>

        <main className="flex flex-1 items-center justify-center py-6 sm:px-6">
          <div className="w-full max-w-md">
            <div className="mb-6 px-1">
              <h1 className="text-3xl font-extrabold text-slate-900 sm:text-4xl">{title}</h1>
              {subtitle && <p className="mt-1.5 text-muted">{subtitle}</p>}
            </div>

            <Card padding="lg">
              <ServerWakeNotice className="mb-6" />
              {children}
            </Card>
          </div>
        </main>
      </div>

      {/* Brand panel, desktop only */}
      <div
        className="hidden w-[44%] flex-col justify-between rounded-hero bg-hero p-12 text-white lg:flex xl:w-2/5"
        aria-hidden="true"
      >
        <span className="text-2xl font-extrabold">{'Course4Me'}</span>

        <div>
          <p className="text-4xl font-extrabold leading-tight xl:text-5xl">בוחרים קורסים חכם יותר</p>
          <p className="mt-4 max-w-md text-lg text-hero-soft">
            כל המידע שסטודנטים צריכים על קורסים ומרצים, במקום אחד
          </p>
        </div>

        <ul className="space-y-5">
          {VALUE_PROPS.map(({ icon: PropIcon, title: propTitle, text }) => (
            <li key={propTitle} className="flex items-start gap-4">
              <PropIcon className="mt-0.5 h-6 w-6 shrink-0 text-lime" />
              <span>
                <span className="block font-bold">{propTitle}</span>
                <span className="block text-hero-soft">{text}</span>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default AuthLayout;
