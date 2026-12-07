export const palette = {
    night: "#15122E",
    dusk: "#2a2452",
    cream: "#fff7ec",
    ember: "#ff7a45",
    orchid: "#9b6bff",
    lagoon: "#2ec4b6",
    honey: "#ffc857",
    berry: "#c2477f",
    sky: "#7cc8ff",
    alert: "#e5484d",
    navy: "#29254F",
    gold: "#FFC247",
} as const;

// ---------------------------------------------------------------------------
// Depth scale (the warmth meter), cool to warm.
// Colour is never the only signal: always pair with a flame count and a label.
// ---------------------------------------------------------------------------
export const depth = {
    1: { color: palette.sky, label: "Warm-up", hint: "Light and fun", flames: 1 },
    2: { color: palette.honey, label: "Open up", hint: "A bit personal", flames: 2 },
    3: { color: palette.ember, label: "Deep", hint: "Real talk", flames: 3 },
    4: { color: palette.berry, label: "Raw", hint: "Very honest", flames: 4 },
} as const;

export type DepthLevel = keyof typeof depth;

export const depthColor = (level: DepthLevel): string => depth[level].color;

// ---------------------------------------------------------------------------
// Semantic colours (use these in components, never the raw palette)
// ---------------------------------------------------------------------------
export const darkColors = {
    background: palette.night,
    foreground: palette.cream,
    card: palette.dusk,
    surface: palette.dusk,
    muted: "#1e1a40",
    mutedForeground: "rgba(255, 247, 236, 0.7)",
    border: "rgba(255, 247, 236, 0.1)",

    primary: palette.ember, // the one main action per screen
    primaryForeground: palette.night, // text on Ember is always Night
    accent: palette.orchid,
    accentForeground: palette.night,

    success: palette.lagoon,
    warning: palette.honey,
    destructive: palette.alert, // report and block only
    safe: palette.lagoon, // safety, privacy, anonymity
    helper: palette.orchid, // the Mediator and anything it says

    overlay: "rgba(0, 0, 0, 0.6)",
} as const;

export const lightColors = {
    background: palette.cream,
    foreground: palette.night,
    card: "#ffffff",
    surface: "#f3eadb",
    muted: "#efe4d2",
    mutedForeground: "rgba(21, 18, 46, 0.65)",
    border: "rgba(21, 18, 46, 0.12)",

    primary: palette.ember,
    primaryForeground: palette.night,
    accent: palette.orchid,
    accentForeground: palette.night,

    success: "#0f8f84",
    warning: palette.honey,
    destructive: palette.alert,
    safe: "#0f8f84",
    helper: "#6a3fe0",

    overlay: "rgba(0, 0, 0, 0.45)",
} as const satisfies Record<keyof typeof darkColors, string>;

export type ColorScheme = "dark" | "light";

export const getColors = (scheme: ColorScheme | null | undefined) =>
    scheme === "light" ? lightColors : darkColors;

/** Default export for existing code. Dark is the default mode. */
export const colors = darkColors;

// ---------------------------------------------------------------------------
// Spacing (8-point grid)
// ---------------------------------------------------------------------------
export const spacing = {
    0: 0,
    1: 4,
    2: 8,
    3: 12,
    4: 16,
    5: 20,
    6: 24,
    7: 28,
    8: 32,
    9: 36,
    10: 40,
    11: 44,
    12: 48,
    13: 52,
    14: 56,
    15: 60,
    16: 64,
    18: 72,
    20: 80,
    24: 96,
    30: 120,
} as const;

// ---------------------------------------------------------------------------
// Radius (large and soft)
// ---------------------------------------------------------------------------
export const radius = {
    sm: 8,
    md: 12,
    lg: 16,
    xl: 20,
    "2xl": 24,
    "3xl": 28,
    "4xl": 32,
    pill: 9999,
} as const;

// ---------------------------------------------------------------------------
// Typography
// Font keys must match the names loaded with expo-font.
// ---------------------------------------------------------------------------
export const fonts = {
    sans: "sans-regular",
    sansLight: "sans-light",
    sansMedium: "sans-medium",
    sansSemibold: "sans-semibold",
    sansBold: "sans-bold",
    display: "display-bold", // Fraunces: headlines and game cards
    displayItalic: "display-italic",
} as const;

export const fontSize = {
    caption: { size: 12, lineHeight: 16 },
    label: { size: 14, lineHeight: 18 },
    body: { size: 17, lineHeight: 24 },
    heading: { size: 22, lineHeight: 28 },
    title: { size: 28, lineHeight: 34 },
    display: { size: 34, lineHeight: 40 },
    card: { size: 32, lineHeight: 40 }, // the Game Night card text
} as const;

/** Game card text may shrink to fit, but never below this size. */
export const minCardFontSize = 24;

// ---------------------------------------------------------------------------
// Touch targets and motion
// ---------------------------------------------------------------------------
export const touch = {
    min: spacing[12], // 48: minimum for any tappable element
    primary: spacing[14], // 56: primary buttons
    gameNight: spacing[16], // 64: key Game Night actions
} as const;

export const motion = {
    fast: 150,
    base: 250,
    slow: 400, // common actions never exceed this
    splash: 2000,
} as const;

// ---------------------------------------------------------------------------
// Glow (soft light instead of hard shadows)
// Note: Android cannot colour elevation shadows. Use a gradient or blurred
// view for strong glows on Android.
// ---------------------------------------------------------------------------
export const glow = (color: string, strength: number = 0.5, radiusPx: number = 24) =>
    ({
        shadowColor: color,
        shadowOpacity: strength,
        shadowRadius: radiusPx,
        shadowOffset: { width: 0, height: 0 },
        elevation: 0,
    }) as const;

// ---------------------------------------------------------------------------
// Component tokens
// ---------------------------------------------------------------------------
export const components = {
    tabBar: {
        height: spacing[18],
        horizontalInset: spacing[5],
        radius: spacing[8],
        iconFrame: spacing[12],
        itemPaddingVertical: spacing[2],
        iconSize: spacing[6],
        activeBackground: "rgba(255, 122, 69, 0.2)", // Ember at 20%
        inactiveColor: "#ACA7CB",
    },
    screen: {
        horizontalPadding: spacing[6],
        sectionGap: spacing[6],
    },
    button: {
        height: touch.primary,
        radius: radius.pill,
        horizontalPadding: spacing[6],
    },
    chip: {
        height: spacing[10],
        radius: radius.pill,
        horizontalPadding: spacing[4],
    },
    input: {
        radius: radius["2xl"],
        padding: spacing[4],
        multilineMinHeight: 160,
    },
    card: {
        radius: radius["3xl"],
        padding: spacing[5],
    },
    avatar: {
        sm: spacing[10],
        md: spacing[14],
        lg: spacing[20],
        xl: spacing[30],
    },
    gameCard: {
        radius: radius["4xl"],
        padding: spacing[8],
        minHeight: 320,
        borderWidth: 2,
    },
    depthOption: {
        height: spacing[16],
        radius: radius["2xl"],
    },
    chat: {
        bubbleMaxWidth: "78%",
        bubbleRadius: radius["3xl"],
        inputHeight: spacing[12],
    },
    modal: {
        radius: radius["4xl"],
        maxHeight: "85%",
    },
} as const;

// ---------------------------------------------------------------------------
// Theme
// ---------------------------------------------------------------------------
export const theme = {
    palette,
    depth,
    colors,
    darkColors,
    lightColors,
    spacing,
    radius,
    fonts,
    fontSize,
    touch,
    motion,
    components,
} as const;

export type Theme = typeof theme;
