// Shared react-select styling. Colors come from the theme variables so the
// control follows light and dark mode.
const color = (name, alpha) =>
  alpha === undefined ? `rgb(var(--c-${name}))` : `rgb(var(--c-${name}) / ${alpha})`;

const createSelectStyles = (hue) => ({
  control: (provided, state) => ({
    ...provided,
    minHeight: "48px",
    borderRadius: "0.875rem",
    backgroundColor: color("surface-raised"),
    borderColor: state.isFocused ? color(`${hue}-500`) : color("slate-300"),
    boxShadow: state.isFocused ? `0 0 0 2px ${color(`${hue}-500`, 0.25)}` : "none",
    "&:hover": { borderColor: color(`${hue}-500`) },
  }),
  input: (provided) => ({ ...provided, color: color("slate-900") }),
  singleValue: (provided) => ({ ...provided, color: color("slate-900") }),
  placeholder: (provided) => ({ ...provided, color: color("muted") }),
  menu: (provided) => ({
    ...provided,
    backgroundColor: color("surface-raised"),
    border: `1px solid ${color("slate-200")}`,
    borderRadius: "0.875rem",
    overflow: "hidden",
    zIndex: 60,
  }),
  menuPortal: (provided) => ({ ...provided, zIndex: 9999 }),
  noOptionsMessage: (provided) => ({ ...provided, color: color("muted") }),
  indicatorSeparator: (provided) => ({ ...provided, backgroundColor: color("slate-300") }),
  dropdownIndicator: (provided) => ({ ...provided, color: color("muted") }),
  clearIndicator: (provided) => ({ ...provided, color: color("muted") }),
  multiValue: (provided) => ({
    ...provided,
    backgroundColor: color(`${hue}-100`),
    borderRadius: "0.5rem",
  }),
  multiValueLabel: (provided) => ({
    ...provided,
    color: color(`${hue}-800`),
    fontWeight: 500,
  }),
  multiValueRemove: (provided) => ({
    ...provided,
    color: color(`${hue}-800`),
    "&:hover": { backgroundColor: color(`${hue}-200`), color: color(`${hue}-900`) },
  }),
  option: (provided, state) => ({
    ...provided,
    backgroundColor: state.isSelected
      ? color(`${hue}-600`)
      : state.isFocused
      ? color(`${hue}-50`)
      : "transparent",
    color: state.isSelected ? "#fff" : color("slate-800"),
  }),
});

export const lecturerSelectStyles = createSelectStyles("purple");

export default createSelectStyles("emerald");
