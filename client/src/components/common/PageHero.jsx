import React from "react";
import Banner from "./Banner";
import Button from "./Button";

// PageHero — the page banner used by every page except the course and lecturer
// pages, which build their own on top of Banner.
// Props: icon, title, subtitle, badge (short status line), action
// ({ label, icon, onClick }), children (extra controls under the title) and
// color: "lecturer" for lecturer pages, anything else is green.
const PageHero = ({ icon: Icon, title, subtitle, badge, action, children, color, className = "" }) => {
  const tone = color === "lecturer" ? "lecturer" : "course";
  const isLecturer = tone === "lecturer";

  return (
    <Banner tone={tone} className={className}>
      <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-4">
        <div className="flex min-w-0 items-center gap-4">
          {Icon && (
            <span
              aria-hidden="true"
              className={`hidden h-16 w-16 shrink-0 items-center justify-center rounded-card-lg sm:flex ${
                isLecturer ? "bg-purple-600 text-white" : "bg-white/10 text-lime"
              }`}
            >
              <Icon className="h-8 w-8" />
            </span>
          )}
          <div className="min-w-0">
            <h1 className="text-3xl font-extrabold leading-tight sm:text-4xl">{title}</h1>
            {subtitle && (
              <p className={`mt-1 text-sm sm:text-base ${isLecturer ? "opacity-80" : "text-hero-soft"}`}>
                {subtitle}
              </p>
            )}
            {badge && <div className="mt-2 text-sm font-semibold">{badge}</div>}
          </div>
        </div>

        {action && (
          <Button variant={isLecturer ? "bannerLecturer" : "banner"} size="lg" leftIcon={action.icon} onClick={action.onClick}>
            {action.label}
          </Button>
        )}
      </div>

      {children && <div className="mt-5">{children}</div>}
    </Banner>
  );
};

export default PageHero;
