import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Brand purple — anchored to mevak: #6a1b9a primary, #9c4dcc light
        brand: {
          50:  "#F6F0FB",
          100: "#EBDDF5",
          200: "#D7BBEB",
          300: "#BC8FDC",
          400: "#9c4dcc",  // mevak --purple-light
          500: "#8633B8",
          600: "#6a1b9a",  // mevak --purple (primary)
          700: "#581585",
          800: "#46106B",
          900: "#350C50",
        },
        // Ink — mevak text scale (#1a1a2e / #555 / #666) + warm-tinted line
        ink: {
          DEFAULT: "#1a1a2e",
          soft:    "#555555",
          mute:    "#666666",
          line:    "#EBE3F2", // ~10% purple, matches mevak --card-border
        },
        // Page background — mevak warm cream
        canvas: {
          DEFAULT: "#faf6f1",
          soft:    "#FFFFFF",
        },
        // Lifecycle band tones (kept; lightly retoned to sit on cream)
        band: {
          presale:       "#EBDDF5",
          presaleIcon:   "#6a1b9a",
          risk:          "#D1FAE5",
          riskIcon:      "#10B981",
          financial:     "#FDE68A",
          financialIcon: "#D97706",
          service:       "#FECACA",
          serviceIcon:   "#DC2626",
          strategy:      "#E0CCEF",
          strategyIcon:  "#581585",
        },
      },
      fontFamily: {
        sans:  ["'Work Sans'", "Inter", "system-ui", "-apple-system", "sans-serif"],
        serif: ["Newsreader", "Georgia", "Cambria", "Times New Roman", "serif"],
      },
      borderRadius: {
        card: "16px", // mevak --radius
        btn:  "8px",  // mevak --radius-sm
        tile: "10px",
      },
      boxShadow: {
        // All shadows tinted with mevak's primary purple instead of neutral gray
        card:      "0 4px 20px rgba(106,27,154,0.04)",
        cardHover: "0 8px 32px rgba(106,27,154,0.08)",
        cta:       "0 8px 32px rgba(106,27,154,0.35)",
        ring:      "0 0 0 4px rgba(106,27,154,0.18)",
      },
      backgroundImage: {
        // mevak primary gradient — used on CTAs, step circles, gradient text
        "brand-gradient": "linear-gradient(135deg, #6a1b9a, #9c4dcc)",
        canvas:
          "radial-gradient(1200px 800px at 0% 0%, #F6F0FB 0%, transparent 60%), radial-gradient(1000px 700px at 100% 100%, #FBEFFF 0%, transparent 60%), #faf6f1",
        hero:
          "linear-gradient(90deg, #6a1b9a 0%, #8633B8 50%, #9c4dcc 100%)",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(6px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.35s ease-out both",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};

export default config;
