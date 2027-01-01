import React from "react";

const AuthDivider = ({ label = "או", className = "" }) => {
  return (
    <div
      className={`my-6 flex items-center gap-4 text-center ${className}`.trim()}
      role="separator"
      aria-label={label}
    >
      <div className="h-px flex-1 bg-slate-200" />
      <span className="text-sm font-medium leading-none text-muted">
        {label}
      </span>
      <div className="h-px flex-1 bg-slate-200" />
    </div>
  );
};

export default AuthDivider;
