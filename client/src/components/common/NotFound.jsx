import React from "react";
import { Link } from "react-router-dom";
import { Home } from "lucide-react";
import Button from "./Button";

// 404 page rendered by the catch-all route in App.js.
// Uses client-side navigation (Link) instead of a full page reload.
const NotFound = ({ isLoggedIn }) => {
  return (
    <div
      dir="rtl"
      className="min-h-[80vh] bg-surface flex items-center justify-center px-4"
    >
      <div className="text-center">
        <h1 className="mb-2 text-8xl font-extrabold text-brand sm:text-9xl">404</h1>
        <p className="mb-8 text-xl text-slate-800">הדף שחיפשת לא נמצא</p>
        <Button
          as={Link}
          to={isLoggedIn ? "/dashboard" : "/login"}
          variant="primary"
          size="lg"
          leftIcon={Home}
        >
          {isLoggedIn ? "חזור לדף הבית" : "חזור להתחברות"}
        </Button>
      </div>
    </div>
  );
};

export default NotFound;
