// Color source of truth for light and dark mode.
// Every ramp is emitted as CSS variables: `:root` holds the light values and
// `.dark` the dark ones, so a class such as `bg-emerald-50` or `text-slate-800`
// follows the theme without a `dark:` variant next to it.
const colors = require("tailwindcss/colors");

const hexToRgb = (hex) =>
  [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));

const mix = (base, top, amount) => {
  const a = hexToRgb(base);
  const b = hexToRgb(top);
  return a.map((channel, i) => Math.round(channel + (b[i] - channel) * amount));
};

const channels = (value) =>
  (Array.isArray(value) ? value : hexToRgb(value)).join(" ");

const SHADES = ["50", "100", "200", "300", "400", "500", "600", "700", "800", "900"];

const DARK_SURFACE = "#191f1c";

// Neutrals lean slightly green so they sit with the brand color.
const SLATE_LIGHT = {
  50: "#f4f6f4", 100: "#ecf0ed", 200: "#e1e6e2", 300: "#c9d1cc", 400: "#87938c",
  500: "#5f6c65", 600: "#4a5750", 700: "#35413b", 800: "#212d27", 900: "#14201a",
};
const SLATE_DARK = {
  50: "#1f2623", 100: "#252d29", 200: "#2e3733", 300: "#414d47", 400: "#84918a",
  500: "#9ba8a1", 600: "#b2beb7", 700: "#ccd5d0", 800: "#e4eae6", 900: "#f3f6f4",
};

// Courses and everything general are emerald, lecturers are purple, and amber
// and red carry meaning only (middling or low scores, warnings, errors).
const HUES = {
  emerald: {
    50: "#eef7f2", 100: "#dcf0e6", 200: "#bfe2d1", 300: "#8fcab0", 400: "#4da684",
    500: "#1b8563", 600: "#0b6e52", 700: "#0b5d46", 800: "#0a4a38", 900: "#08382b",
  },
  purple: {
    50: "#f5f2fd", 100: "#ece6fb", 200: "#dccffa", 300: "#c3b1fb", 400: "#9b7fe8",
    500: "#7550d0", 600: "#5b35b8", 700: "#4a2a99", 800: "#38207a", 900: "#2a1460",
  },
  red: colors.red,
  amber: colors.amber,
};

// Text shades for dark mode where the light ramp would be too dim to read.
const DARK_TEXT = {
  emerald: { 100: "#d9f8ea", 200: "#b5f0d5", 300: "#86e5bd", 400: "#4fd1a1" },
  purple: { 100: "#ece6fb", 200: "#dccffa", 300: "#cdbdfc", 400: "#b9a4fa" },
};

// On dark, light tints become a wash of the hue over the card surface and the
// strong shades become light enough to read as text.
const darkRamp = (ramp, hue) => {
  const text = DARK_TEXT[hue] || ramp;
  return {
    50: mix(DARK_SURFACE, ramp[500], 0.14),
    100: mix(DARK_SURFACE, ramp[500], 0.24),
    200: mix(DARK_SURFACE, ramp[500], 0.38),
    300: mix(DARK_SURFACE, ramp[500], 0.55),
    400: text[400],
    500: text[400],
    600: text[400],
    700: text[300],
    800: text[200],
    900: text[100],
  };
};

const LIGHT = {
  surface: "#f7f8f6",
  "surface-raised": "#ffffff",
  "surface-sunken": "#f1f4f1",
  muted: "#56635c",
  "muted-strong": "#414e47",
  brand: "#0b6e52",
  "brand-soft": "#cfeadd",
  "brand-strong": "#07583f",
  "brand-tint": "#e3f2eb",
  lecturer: "#5b35b8",
  "lecturer-soft": "#dccffa",
  "lecturer-strong": "#4a2a99",
  "lecturer-tint": "#ece6fb",
  danger: "#b4232c",
  "danger-soft": "#fbe1e1",
  "danger-strong": "#8f1a21",
  // Large page banners.
  hero: "#0b5d46",
  "hero-lecturer": "#e9e2fb",
  "hero-lecturer-ink": "#2a1460",
  // Score chips: background and text for high, middling and low ratings.
  "score-high": "#dcf3e7",
  "score-high-ink": "#07583f",
  "score-mid": "#faedcb",
  "score-mid-ink": "#6d4700",
  "score-low": "#fbe1e1",
  "score-low-ink": "#8f1a21",
  shadow: "#14201a",
};

const DARK = {
  surface: "#101412",
  "surface-raised": DARK_SURFACE,
  "surface-sunken": "#151a17",
  muted: "#a8b4ae",
  "muted-strong": "#c0cac5",
  brand: "#4fd1a1",
  "brand-soft": "#1f4738",
  "brand-strong": "#86e5bd",
  "brand-tint": "#17332a",
  lecturer: "#c3b1fb",
  "lecturer-soft": "#3b3262",
  "lecturer-strong": "#d6c9fd",
  "lecturer-tint": "#2b2645",
  danger: "#f58a8f",
  "danger-soft": "#442629",
  "danger-strong": "#f8b0b3",
  hero: "#0d4434",
  "hero-lecturer": "#2a2348",
  "hero-lecturer-ink": "#ffffff",
  "score-high": "#17402f",
  "score-high-ink": "#86e5bd",
  "score-mid": "#3d321b",
  "score-mid-ink": "#f0cd80",
  "score-low": "#442629",
  "score-low-ink": "#f8b0b3",
  shadow: "#000000",
};

const toVariables = (tokens, slate, rampFor) => {
  const vars = {};
  Object.entries(tokens).forEach(([name, value]) => {
    vars[`--c-${name}`] = channels(value);
  });
  SHADES.forEach((shade) => {
    vars[`--c-slate-${shade}`] = channels(slate[shade]);
  });
  Object.entries(HUES).forEach(([hue, ramp]) => {
    const values = rampFor(ramp, hue);
    SHADES.forEach((shade) => {
      vars[`--c-${hue}-${shade}`] = channels(values[shade]);
    });
  });
  return vars;
};

const token = (name) => `rgb(var(--c-${name}) / <alpha-value>)`;

const rampTokens = (hue) =>
  Object.fromEntries(SHADES.map((shade) => [shade, token(`${hue}-${shade}`)]));

// Solid fills sit under white text, so from 500 up they keep one value in both
// themes instead of turning light.
const fillRamp = (hue, ramp) => ({
  ...rampTokens(hue),
  ...Object.fromEntries(SHADES.slice(5).map((shade) => [shade, ramp[shade]])),
});

const solid = (name, value, strong) => ({
  DEFAULT: value,
  soft: token(`${name}-soft`),
  strong,
  tint: token(`${name}-tint`),
});
const brandFill = solid("brand", LIGHT.brand, LIGHT["brand-strong"]);
const lecturerFill = solid("lecturer", LIGHT.lecturer, LIGHT["lecturer-strong"]);

const fills = {
  slate: fillRamp("slate", SLATE_LIGHT),
  ...Object.fromEntries(
    Object.entries(HUES).map(([hue, ramp]) => [hue, fillRamp(hue, ramp)])
  ),
  brand: brandFill,
  danger: {
    DEFAULT: LIGHT.danger,
    soft: token("danger-soft"),
    strong: LIGHT["danger-strong"],
  },
  accent: { course: brandFill, lecturer: lecturerFill },
};

const accentTokens = (name) => ({
  DEFAULT: token(name),
  soft: token(`${name}-soft`),
  strong: token(`${name}-strong`),
  tint: token(`${name}-tint`),
});

const themeColors = {
  slate: rampTokens("slate"),
  ...Object.fromEntries(Object.keys(HUES).map((hue) => [hue, rampTokens(hue)])),
  surface: token("surface"),
  "surface-raised": token("surface-raised"),
  "surface-sunken": token("surface-sunken"),
  muted: token("muted"),
  "muted-strong": token("muted-strong"),
  // Dark-mode meter fills and solid lecturer tiles; the latter take dark ink.
  "brand-line": "#4fd1a1",
  "lecturer-line": "#c3b1fb",
  "purple-ink": "#2a1460",
  // Bright accent for the main action and star on a banner; always under `ink` text.
  lime: "#c9f26b",
  ink: "#14201a",
  hero: {
    DEFAULT: token("hero"),
    soft: "#c4e0d5",
    lecturer: token("hero-lecturer"),
    "lecturer-ink": token("hero-lecturer-ink"),
  },
  score: {
    high: token("score-high"),
    "high-ink": token("score-high-ink"),
    mid: token("score-mid"),
    "mid-ink": token("score-mid-ink"),
    low: token("score-low"),
    "low-ink": token("score-low-ink"),
  },
  brand: accentTokens("brand"),
  danger: {
    DEFAULT: token("danger"),
    soft: token("danger-soft"),
    strong: token("danger-strong"),
  },
  accent: {
    course: accentTokens("brand"),
    lecturer: accentTokens("lecturer"),
  },
};

module.exports = {
  themeColors,
  fills,
  lightVariables: toVariables(LIGHT, SLATE_LIGHT, (ramp) => ramp),
  darkVariables: toVariables(DARK, SLATE_DARK, darkRamp),
};
