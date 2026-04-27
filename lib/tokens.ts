export const tokens = {
  brand: {
    50:  "#F6F0FB",
    100: "#EBDDF5",
    200: "#D7BBEB",
    300: "#BC8FDC",
    400: "#9c4dcc",
    500: "#8633B8",
    600: "#6a1b9a",
    700: "#581585",
    800: "#46106B",
    900: "#350C50",
  },
  warmBg: "#faf6f1",
  brandGradient: "linear-gradient(135deg,#6a1b9a,#9c4dcc)",
  heroGradient: "linear-gradient(90deg,#6a1b9a 0%,#8633B8 50%,#9c4dcc 100%)",
  canvas:
    "radial-gradient(1200px 800px at 0% 0%, #F6F0FB 0%, transparent 60%), radial-gradient(1000px 700px at 100% 100%, #FBEFFF 0%, transparent 60%), #faf6f1",
  bands: {
    presale:   { tile: "#EBDDF5", icon: "#6a1b9a" },
    risk:      { tile: "#D1FAE5", icon: "#10B981" },
    financial: { tile: "#FDE68A", icon: "#D97706" },
    service:   { tile: "#FECACA", icon: "#DC2626" },
    strategy:  { tile: "#E0CCEF", icon: "#581585" },
  },
  semantic: {
    success: { fg: "#16A34A", bg: "#DCFCE7" },
    warning: { fg: "#F59E0B", bg: "#FEF3C7" },
    danger:  { fg: "#EF4444", bg: "#FEE2E2" },
  },
} as const;

export type BandKey = keyof typeof tokens.bands;
