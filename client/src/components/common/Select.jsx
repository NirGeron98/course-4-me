import React, { useCallback, useEffect, useId, useImperativeHandle, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Check, ChevronDown } from "lucide-react";

// Select — single-choice field whose menu follows the site's design and theme
// instead of the browser's. It keeps the API of a native <select>: pass
// <option> children and read event.target.value in onChange. Keep react-select
// for multi-select fields only.
// Props:
//  - label: visible label text (Hebrew copy)
//  - hint: helper text below the field
//  - error: error message; replaces the hint and applies danger styles
//  - leftIcon: optional lucide-react icon component (rendered on the inline
//    start, matching Input's icon slot)
//  - fullWidth: stretch to parent width (default: true)
//  - children: <option> elements
const BASE_FIELD =
  "w-full appearance-none truncate rounded-button text-right bg-surface-raised border text-slate-900 " +
  "transition-colors duration-ui ease-ui cursor-pointer " +
  "focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-0 " +
  "disabled:bg-slate-100 disabled:text-slate-700 disabled:cursor-not-allowed";

const NEUTRAL_BORDER =
  "border-slate-300 hover:border-slate-400 focus-visible:border-brand focus-visible:ring-brand/40";

const DANGER_BORDER =
  "border-danger focus-visible:border-danger focus-visible:ring-danger/40";

// Same mobile sizing rules as Input: 16px text prevents iOS zoom, 44px touch
// target. Extra inline-end padding reserves room for the chevron.
const SIZE_CLASS =
  "text-base sm:text-sm py-2.5 sm:py-2 min-h-[48px] sm:min-h-[44px] pr-3 pl-9";

const MENU_MAX_HEIGHT = 320;
const MENU_GAP = 6;
const TYPEAHEAD_RESET_MS = 600;

const readOptions = (children) =>
  React.Children.toArray(children).flatMap((child) => {
    if (!React.isValidElement(child)) return [];
    if (child.type === React.Fragment) return readOptions(child.props.children);
    const label = React.Children.toArray(child.props.children).join("");
    return [{ value: String(child.props.value ?? label), label, disabled: Boolean(child.props.disabled) }];
  });

// Fixed position next to the field, above it when there is more room there.
const placeMenu = (field) => {
  const rect = field.getBoundingClientRect();
  const below = window.innerHeight - rect.bottom - MENU_GAP * 2;
  const above = rect.top - MENU_GAP * 2;
  const opensUp = below < 200 && above > below;
  return {
    right: document.documentElement.clientWidth - rect.right,
    minWidth: rect.width,
    maxWidth: Math.max(rect.width, rect.right - MENU_GAP),
    maxHeight: Math.min(MENU_MAX_HEIGHT, opensUp ? above : below),
    ...(opensUp ? { bottom: window.innerHeight - rect.top + MENU_GAP } : { top: rect.bottom + MENU_GAP }),
  };
};

const Select = React.forwardRef(function Select(
  {
    label,
    hint,
    error,
    leftIcon: LeftIcon,
    id,
    name,
    value,
    onChange,
    className = "",
    fullWidth = true,
    required,
    disabled,
    children,
    ...rest
  },
  ref
) {
  const reactId = useId();
  const fieldId = id || `select-${reactId}`;
  const menuId = `${fieldId}-menu`;
  const describedById = error ? `${fieldId}-error` : hint ? `${fieldId}-hint` : undefined;

  const buttonRef = useRef(null);
  const menuRef = useRef(null);
  const typedRef = useRef({ text: "", at: 0 });
  const [position, setPosition] = useState(null);
  const [activeIndex, setActiveIndex] = useState(-1);
  const isOpen = position !== null;

  useImperativeHandle(ref, () => buttonRef.current);

  const options = readOptions(children);
  const selectedIndex = options.findIndex((option) => option.value === String(value ?? ""));
  const selected = options[selectedIndex] || options[0];

  const close = useCallback(() => setPosition(null), []);

  const open = () => {
    if (disabled) return;
    setActiveIndex(Math.max(0, selectedIndex));
    setPosition(placeMenu(buttonRef.current));
  };

  const choose = (index) => {
    const option = options[index];
    if (!option || option.disabled) return;
    close();
    if (index !== selectedIndex) onChange?.({ target: { value: option.value, name, id: fieldId } });
  };

  // The menu is fixed to the field's position, so it closes when that moves.
  useEffect(() => {
    if (!isOpen) return undefined;
    const handlePointerDown = (event) => {
      if (!buttonRef.current?.contains(event.target) && !menuRef.current?.contains(event.target)) close();
    };
    const handleScroll = (event) => {
      if (!menuRef.current?.contains(event.target)) close();
    };
    document.addEventListener("pointerdown", handlePointerDown);
    window.addEventListener("scroll", handleScroll, true);
    window.addEventListener("resize", close);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      window.removeEventListener("scroll", handleScroll, true);
      window.removeEventListener("resize", close);
    };
  }, [isOpen, close]);

  useLayoutEffect(() => {
    if (isOpen) menuRef.current?.children[activeIndex]?.scrollIntoView({ block: "nearest" });
  }, [isOpen, activeIndex]);

  const move = (from, step) => {
    let next = from;
    do next += step;
    while (options[next]?.disabled);
    if (options[next]) setActiveIndex(next);
  };

  const typeAhead = (key) => {
    const now = Date.now();
    const typed = typedRef.current;
    typed.text = now - typed.at > TYPEAHEAD_RESET_MS ? key : typed.text + key;
    typed.at = now;
    const match = options.findIndex((option) => !option.disabled && option.label.startsWith(typed.text));
    if (match === -1) return;
    if (isOpen) setActiveIndex(match);
    else choose(match);
  };

  const handleKeyDown = (event) => {
    const { key } = event;
    if (key === "Tab") {
      close();
      return;
    }
    if (key === "Escape") {
      if (!isOpen) return;
      // Closes the menu only, not the dialog around it.
      event.stopPropagation();
      close();
      return;
    }
    if (["ArrowDown", "ArrowUp", "Home", "End", "Enter", " "].includes(key)) {
      event.preventDefault();
      if (!isOpen) open();
      else if (key === "ArrowDown") move(activeIndex, 1);
      else if (key === "ArrowUp") move(activeIndex, -1);
      else if (key === "Home") move(-1, 1);
      else if (key === "End") move(options.length, -1);
      else choose(activeIndex);
      return;
    }
    if (key.length === 1 && !event.ctrlKey && !event.metaKey && !event.altKey) typeAhead(key);
  };

  const fieldClass = `${BASE_FIELD} ${error ? DANGER_BORDER : NEUTRAL_BORDER} ${SIZE_CLASS}${
    LeftIcon ? " pr-10" : ""
  } ${className}`.trim();

  return (
    <div className={fullWidth ? "w-full" : ""} dir="rtl">
      {label && (
        <label
          htmlFor={fieldId}
          className="block text-sm font-medium text-slate-700 mb-1.5"
        >
          {label}
          {required && <span className="text-danger mr-1">*</span>}
        </label>
      )}

      <div className="relative grid">
        {/* Hidden native field: keeps `required` working in forms and makes the
            button as wide as its longest option. */}
        <select
          name={name}
          value={value ?? ""}
          onChange={() => {}}
          required={required}
          disabled={disabled}
          tabIndex={-1}
          aria-hidden="true"
          className={`${fieldClass} pointer-events-none col-start-1 row-start-1 opacity-0`}
        >
          {children}
        </select>
        <button
          {...rest}
          ref={buttonRef}
          type="button"
          id={fieldId}
          role="combobox"
          aria-haspopup="listbox"
          aria-expanded={isOpen}
          aria-controls={menuId}
          aria-activedescendant={isOpen && activeIndex >= 0 ? `${menuId}-${activeIndex}` : undefined}
          aria-invalid={error ? "true" : undefined}
          aria-required={required || undefined}
          aria-describedby={describedById}
          disabled={disabled}
          onClick={isOpen ? close : open}
          onKeyDown={handleKeyDown}
          className={`${fieldClass} col-start-1 row-start-1`}
        >
          {selected?.label}
        </button>
        {LeftIcon && (
          <span className="absolute inset-y-0 right-3 flex items-center text-slate-400 pointer-events-none">
            <LeftIcon className="w-4 h-4" aria-hidden="true" />
          </span>
        )}
        <span className="absolute inset-y-0 left-3 flex items-center text-slate-400 pointer-events-none">
          <ChevronDown
            className={`w-4 h-4 transition-transform duration-ui ${isOpen ? "rotate-180" : ""}`}
            aria-hidden="true"
          />
        </span>
      </div>

      {isOpen &&
        createPortal(
          <ul
            ref={menuRef}
            id={menuId}
            role="listbox"
            aria-label={label || rest["aria-label"]}
            dir="rtl"
            style={position}
            className="fixed z-[9999] overflow-y-auto overscroll-contain rounded-card border border-slate-200 bg-surface-raised p-1.5 shadow-elevated"
          >
            {options.map((option, index) => {
              const isSelected = index === selectedIndex;
              return (
                // Keyboard input stays on the button, which points here through
                // aria-activedescendant.
                // eslint-disable-next-line jsx-a11y/click-events-have-key-events
                <li
                  key={option.value}
                  id={`${menuId}-${index}`}
                  role="option"
                  aria-selected={isSelected}
                  aria-disabled={option.disabled || undefined}
                  onPointerMove={() => !option.disabled && setActiveIndex(index)}
                  onClick={() => choose(index)}
                  className={`flex min-h-[44px] items-center justify-between gap-4 rounded-button px-3 py-2 text-base sm:min-h-[40px] sm:text-sm ${
                    option.disabled ? "cursor-not-allowed text-slate-400" : "cursor-pointer"
                  } ${isSelected ? "font-bold text-brand" : option.disabled ? "" : "text-slate-800"} ${
                    index === activeIndex ? "bg-brand-tint" : ""
                  }`}
                >
                  {option.label}
                  {isSelected && <Check className="h-4 w-4 shrink-0" aria-hidden="true" />}
                </li>
              );
            })}
          </ul>,
          document.body
        )}

      {error ? (
        <p id={`${fieldId}-error`} className="mt-1.5 text-xs text-danger">
          {error}
        </p>
      ) : hint ? (
        <p id={`${fieldId}-hint`} className="mt-1.5 text-xs text-muted">
          {hint}
        </p>
      ) : null}
    </div>
  );
});

export default Select;
