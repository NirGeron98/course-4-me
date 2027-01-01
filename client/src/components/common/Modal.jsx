import React, { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { X } from "lucide-react";
import { AnimatePresence, LazyMotion, domAnimation, m, useReducedMotion } from "framer-motion";

// Modal — accessible dialog primitive. Handles:
//  - Portal to document.body
//  - Escape-to-close
//  - Body scroll lock while open
//  - Backdrop click to close (optional)
//  - role=dialog + aria-modal + aria-labelledby
// Children receive the raw content area; use ModalFooter for action rows.
// On mobile the modal is full-width (bottom sheet style); the max-width only
// kicks in at the sm breakpoint so small screens never get pinched content.
// Stack of currently open modal ids. Escape only closes the topmost entry,
// so nested modals (details modal inside an add popup) close one layer at a time.
const openModalStack = [];

const SIZE_CLASSES = {
  sm: "sm:max-w-sm",
  md: "sm:max-w-md",
  lg: "sm:max-w-2xl",
  xl: "sm:max-w-4xl",
  full: "sm:max-w-[min(96vw,1200px)]",
};

// Colored headers for the course and lecturer previews.
const HEADER_TONES = {
  course: { bar: "bg-hero text-white", text: "text-hero-soft", close: "text-white hover:bg-white/15 focus-visible:ring-white" },
  lecturer: {
    bar: "bg-hero-lecturer text-hero-lecturer-ink",
    text: "opacity-80",
    close: "text-hero-lecturer-ink hover:bg-white/40 dark:hover:bg-white/15 focus-visible:ring-accent-lecturer",
  },
};

const Modal = ({
  isOpen,
  onClose,
  title,
  description,
  size = "md",
  children,
  closeOnBackdrop = true,
  showCloseButton = true,
  initialFocusRef,
  className = "",
  scrollable = true,
  contentClassName = "",
  tone,
  leading,
  headerExtra,
}) => {
  const modalIdRef = useRef(null);
  if (modalIdRef.current === null) {
    modalIdRef.current = Symbol("modal");
  }
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  useEffect(() => {
    if (!isOpen) return undefined;
    const modalId = modalIdRef.current;
    openModalStack.push(modalId);
    const handleEscape = (event) => {
      if (event.key !== "Escape") return;
      if (openModalStack[openModalStack.length - 1] !== modalId) return;
      onCloseRef.current?.();
    };
    document.addEventListener("keydown", handleEscape);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      const index = openModalStack.indexOf(modalId);
      if (index !== -1) openModalStack.splice(index, 1);
      document.removeEventListener("keydown", handleEscape);
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen]);

  useEffect(() => {
    if (isOpen && initialFocusRef?.current) {
      initialFocusRef.current.focus();
    }
  }, [isOpen, initialFocusRef]);

  const shouldReduceMotion = useReducedMotion();

  const titleId = title ? "modal-title" : undefined;
  const descriptionId = description ? "modal-description" : undefined;
  const sizeClass = SIZE_CLASSES[size] || SIZE_CLASSES.md;

  const headerTone = HEADER_TONES[tone];

  const handleBackdropClick = (event) => {
    if (!closeOnBackdrop) return;
    if (event.target === event.currentTarget) onClose?.();
  };

  return createPortal(
    <LazyMotion features={domAnimation}>
      <AnimatePresence>
        {isOpen && (
          <m.div
            className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-black/50 backdrop-blur-sm"
            onMouseDown={handleBackdropClick}
            dir="rtl"
            initial={shouldReduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={shouldReduceMotion ? undefined : { opacity: 0 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
          >
            <m.div
              role="dialog"
              aria-modal="true"
              aria-labelledby={titleId}
              aria-describedby={descriptionId}
              className={`w-full ${sizeClass} max-h-[100dvh] sm:max-h-[90vh] bg-surface-raised rounded-t-card-lg sm:rounded-card-lg shadow-elevated-lg overflow-hidden flex flex-col ${className}`.trim()}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 16, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={shouldReduceMotion ? undefined : { opacity: 0, y: 16, scale: 0.98 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            >
              {(title || showCloseButton) && (
                <div
                  className={`flex items-start justify-between gap-3 px-4 sm:px-6 ${
                    headerTone ? `py-5 sm:py-6 ${headerTone.bar}` : "pt-4 sm:pt-5"
                  }`}
                >
                  {leading}
                  <div className="min-w-0 flex-1">
                    {title && (
                      <h2
                        id={titleId}
                        className={
                          headerTone
                            ? "text-2xl font-extrabold leading-tight sm:text-3xl"
                            : "text-xl font-bold leading-snug text-slate-900"
                        }
                      >
                        {title}
                      </h2>
                    )}
                    {description && (
                      <p
                        id={descriptionId}
                        className={`mt-1 text-sm ${headerTone ? headerTone.text : "text-muted"}`}
                      >
                        {description}
                      </p>
                    )}
                    {headerExtra}
                  </div>
                  {showCloseButton && (
                    <button
                      type="button"
                      onClick={onClose}
                      aria-label="סגור"
                      className={`flex h-10 w-10 shrink-0 items-center justify-center -ml-2 -mt-1 rounded-button transition-colors duration-ui ease-ui focus:outline-none focus-visible:ring-2 ${
                        headerTone
                          ? headerTone.close
                          : "text-slate-500 hover:text-slate-700 hover:bg-slate-100 focus-visible:ring-brand"
                      }`}
                    >
                      <X className="w-5 h-5" />
                    </button>
                  )}
                </div>
              )}

              <div className={`flex-1 ${scrollable ? "overflow-y-auto overscroll-contain" : "overflow-y-hidden"} px-4 sm:px-6 py-4 sm:py-5 ${contentClassName}`}>
                {children}
              </div>
            </m.div>
          </m.div>
        )}
      </AnimatePresence>
    </LazyMotion>,
    document.body
  );
};

// Optional footer primitive for consistent action rows.
export const ModalFooter = ({ children, className = "" }) => (
  <div
    className={`flex flex-col-reverse sm:flex-row sm:items-center sm:justify-end gap-2 px-4 sm:px-6 py-3 sm:py-4 border-t border-slate-200 bg-surface-sunken ${className}`.trim()}
  >
    {children}
  </div>
);

export default Modal;
