// Navbar — app-wide top navigation: links, theme toggle and a user menu. Below
// the lg breakpoint the links move into that menu. The menu closes on Esc,
// outside click, and route change.
import React, { useState, useEffect, useRef } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { User, BookOpen, LogOut, Menu, X, Home, Shield, GraduationCap, Search, Scale, MessageCircle, HelpCircle, Plus } from "lucide-react";
import ContactModal from "./ContactModal";
import ThemeToggle from "./ThemeToggle";

const Navbar = ({ user, onLogout }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isContactModalOpen, setIsContactModalOpen] = useState(false);
  const navRef = useRef(null);

  // Don't show navbar on auth pages or when password reset is required
  const authPages = ['/login', '/signup', '/forgot-password', '/reset-password'];
  const requiresPasswordReset = user?.requiresPasswordReset || localStorage.getItem("requiresPasswordReset") === "true";
  const shouldShowNavbar = user && !authPages.includes(location.pathname) && !requiresPasswordReset;

  // Close the menu whenever the route changes.
  useEffect(() => {
    setIsMenuOpen(false);
  }, [location.pathname]);

  // Close on Escape and on clicks outside the nav while the menu is open.
  useEffect(() => {
    if (!isMenuOpen) return;

    const handleKeyDown = (e) => {
      if (e.key === "Escape") setIsMenuOpen(false);
    };
    const handlePointerDown = (e) => {
      if (navRef.current && !navRef.current.contains(e.target)) {
        setIsMenuOpen(false);
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("touchstart", handlePointerDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("touchstart", handlePointerDown);
    };
  }, [isMenuOpen]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("userFullName");
    localStorage.removeItem("userRole");
    localStorage.removeItem("requiresPasswordReset");
    onLogout();
    navigate("/login");
  };

  if (!shouldShowNavbar) {
    return null;
  }

  const isActivePage = (path) => location.pathname === path;
  const isAdmin = user?.user?.role === "admin";
  const fullName = user?.user?.fullName || user?.fullName || user?.name || "משתמש";

  const navItems = [
    { path: "/dashboard", label: "בית", icon: Home },
    { path: "/search", label: "חיפוש", icon: Search },
    { path: "/compare", label: "השוואה", icon: Scale },
    { path: "/tracked-courses", label: "הקורסים שלי", icon: BookOpen },
    { path: "/lecturers", label: "המרצים שלי", icon: GraduationCap },
    { path: "/my-reviews", label: "ביקורות", icon: MessageCircle },
    ...(isAdmin ? [{ path: "/admin", label: "ניהול", icon: Shield }] : []),
  ];
  const userItems = [
    { path: "/profile", label: "הפרופיל שלי", icon: User },
    { path: "/my-contact-requests", label: "הפניות שלי", icon: HelpCircle },
  ];

  const focusClass = "focus:outline-none focus-visible:ring-2 focus-visible:ring-brand";
  const menuRowClass = `flex min-h-[44px] w-full items-center gap-3 rounded-button px-3 text-right font-medium transition-colors duration-ui ${focusClass}`;

  const renderMenuLink = ({ path, label, icon: Icon }) => (
    <Link
      key={path}
      to={path}
      onClick={() => setIsMenuOpen(false)}
      aria-current={isActivePage(path) ? "page" : undefined}
      className={`${menuRowClass} ${
        isActivePage(path) ? "bg-brand-tint text-brand" : "text-slate-800 hover:bg-slate-100"
      }`}
    >
      <Icon className="h-5 w-5 shrink-0" aria-hidden="true" />
      {label}
    </Link>
  );

  return (
    <>
      <nav ref={navRef} className="sticky top-0 z-50 bg-surface/95 backdrop-blur-md" dir="rtl" aria-label="ניווט ראשי">
        <div className="relative mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:h-[4.5rem] sm:px-6 lg:px-8">
          <Link
            to="/dashboard"
            className={`rounded-button text-xl font-extrabold text-slate-900 sm:text-2xl ${focusClass}`}
          >
            {'Course4Me'}
          </Link>

          <div className="hidden items-center gap-0.5 lg:flex">
            {navItems.map(({ path, label }) => (
              <Link
                key={path}
                to={path}
                aria-current={isActivePage(path) ? "page" : undefined}
                className={`whitespace-nowrap rounded-button px-3 py-2.5 text-[0.9375rem] transition-colors duration-ui xl:px-3.5 ${focusClass} ${
                  isActivePage(path)
                    ? "bg-brand-tint font-bold text-brand"
                    : "font-medium text-slate-800 hover:bg-slate-200/60"
                }`}
              >
                {label}
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <ThemeToggle />
            <button
              type="button"
              onClick={() => setIsMenuOpen((open) => !open)}
              aria-expanded={isMenuOpen}
              aria-label="תפריט"
              className={`flex h-11 w-11 items-center justify-center rounded-button bg-brand-tint text-lg font-bold text-brand transition-colors duration-ui hover:bg-brand-soft ${focusClass}`}
            >
              {isMenuOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <>
                  <Menu className="h-5 w-5 lg:hidden" aria-hidden="true" />
                  <span className="hidden lg:inline" aria-hidden="true">{fullName.trim().charAt(0)}</span>
                </>
              )}
            </button>
          </div>

          {isMenuOpen && (
            <div className="absolute inset-x-4 top-full max-h-[calc(100dvh-5rem)] animate-fadeIn overflow-y-auto rounded-card-lg border border-slate-200 bg-surface-raised p-2 shadow-elevated motion-reduce:animate-none sm:left-6 sm:right-auto sm:w-72 lg:left-8">
              <div className="px-3 pb-2 pt-1.5">
                <p className="truncate font-bold text-slate-900">{fullName}</p>
                {isAdmin && <p className="text-sm text-muted">מנהל מערכת</p>}
              </div>
              <div className="border-t border-slate-200 py-2 lg:hidden">{navItems.map(renderMenuLink)}</div>
              <div className="border-t border-slate-200 py-2">
                {userItems.map(renderMenuLink)}
                <button
                  type="button"
                  onClick={() => {
                    setIsMenuOpen(false);
                    setIsContactModalOpen(true);
                  }}
                  className={`${menuRowClass} text-slate-800 hover:bg-slate-100`}
                >
                  <Plus className="h-5 w-5 shrink-0" aria-hidden="true" />
                  פתיחת פנייה חדשה
                </button>
              </div>
              <div className="border-t border-slate-200 pt-2">
                <button
                  type="button"
                  onClick={handleLogout}
                  className={`${menuRowClass} text-danger hover:bg-danger-soft`}
                >
                  <LogOut className="h-5 w-5 shrink-0" aria-hidden="true" />
                  יציאה
                </button>
              </div>
            </div>
          )}
        </div>
      </nav>

      <ContactModal
        isOpen={isContactModalOpen}
        onClose={() => setIsContactModalOpen(false)}
        user={user}
      />
    </>
  );
};

export default Navbar;
