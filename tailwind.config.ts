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
        // Dark base — near-black with blue-grey panels
        base: {
          DEFAULT: "#05060A",
          900: "#05060A",
          850: "#070910",
          800: "#0A0E14",
          750: "#0E131C",
          700: "#121925",
          panel: "#0C111A",
        },
        // Blue-grey panel strokes / hairlines
        grid: {
          DEFAULT: "#1B2435",
          soft: "#141B28",
          line: "#222D42",
          bright: "#2E3C57",
        },
        ink: {
          DEFAULT: "#C7D2E2",
          dim: "#8A99B3",
          faint: "#5A6880",
          ghost: "#3A4660",
        },
        // Primary technical accent — radar cyan / signal blue
        signal: {
          DEFAULT: "#3DD6E8",
          400: "#5FE3F2",
          500: "#3DD6E8",
          600: "#22B6C8",
          glow: "#3DD6E8",
        },
        // SAR interferogram wrapped-phase cyclic anchors (data-viz only)
        phase: {
          a: "#3a0ca3",
          b: "#4361ee",
          c: "#4cc9f0",
          d: "#80ffdb",
          e: "#ffd166",
          f: "#ef476f",
        },
        // LST / thermal — inferno/magma
        thermal: {
          900: "#0B0726",
          800: "#3B0F70",
          700: "#7E2482",
          600: "#B5367A",
          500: "#E55064",
          400: "#F77F4E",
          300: "#FEB72E",
          200: "#FCFDBF",
        },
        // NDVI — muted greens
        ndvi: {
          900: "#13261A",
          700: "#22452E",
          500: "#3C7A4E",
          400: "#5FA86E",
          300: "#86C98E",
        },
        // InSAR deformation — diverging red <-> blue
        defo: {
          uplift: "#E23B5A", // positive / uplift -> warm
          uplift2: "#F2738A",
          neutral: "#E8EDF5",
          subside2: "#5AA9F0",
          subside: "#2D6FD6", // negative / subsidence -> cool
        },
        warn: "#FFB020",
        danger: "#FF4D5E",
        ok: "#3DD6A0",
      },
      fontFamily: {
        sans: ["var(--font-sans)", "ui-sans-serif", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "SFMono-Regular", "monospace"],
      },
      fontSize: {
        "2xs": ["0.625rem", { lineHeight: "0.875rem", letterSpacing: "0.08em" }],
      },
      letterSpacing: {
        tele: "0.18em",
        wider2: "0.28em",
      },
      maxWidth: {
        content: "1180px",
      },
      boxShadow: {
        panel: "0 1px 0 0 rgba(255,255,255,0.02) inset, 0 0 0 1px rgba(34,45,66,0.6)",
        glow: "0 0 0 1px rgba(61,214,232,0.25), 0 0 24px -6px rgba(61,214,232,0.35)",
        thermal: "0 0 28px -8px rgba(247,127,78,0.45)",
      },
      backgroundImage: {
        "phase-wrap":
          "linear-gradient(90deg,#3a0ca3 0%,#4361ee 18%,#4cc9f0 34%,#80ffdb 50%,#ffd166 66%,#ef476f 82%,#3a0ca3 100%)",
        "thermal-ramp":
          "linear-gradient(90deg,#0B0726 0%,#3B0F70 18%,#7E2482 36%,#B5367A 52%,#E55064 66%,#F77F4E 80%,#FEB72E 92%,#FCFDBF 100%)",
        "ndvi-ramp":
          "linear-gradient(90deg,#13261A 0%,#22452E 30%,#3C7A4E 60%,#5FA86E 82%,#86C98E 100%)",
        "defo-ramp":
          "linear-gradient(90deg,#2D6FD6 0%,#5AA9F0 28%,#E8EDF5 50%,#F2738A 72%,#E23B5A 100%)",
      },
      keyframes: {
        sweep: {
          "0%": { transform: "rotate(0deg)" },
          "100%": { transform: "rotate(360deg)" },
        },
        scanline: {
          "0%": { transform: "translateY(-100%)" },
          "100%": { transform: "translateY(100%)" },
        },
        flicker: {
          "0%,100%": { opacity: "1" },
          "50%": { opacity: "0.55" },
        },
        ticker: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        dash: {
          to: { strokeDashoffset: "-1000" },
        },
      },
      animation: {
        sweep: "sweep 8s linear infinite",
        scanline: "scanline 6s linear infinite",
        flicker: "flicker 2.4s ease-in-out infinite",
        ticker: "ticker 40s linear infinite",
        dash: "dash 30s linear infinite",
      },
    },
  },
  plugins: [],
};

export default config;
