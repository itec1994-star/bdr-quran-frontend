module.exports = {
  theme: {
    screens: {
      sm: "576px",
      md: "768px",
      lg: "992px",
      xl: "1200px",
      "2xl": "1400px",
    },

    fontFamily: {
      sans: ["'Baloo Bhaijaan 2'", "sans-serif"],
      alexandria: ["Alexandria", "sans-serif"],
    },

    extend: {
      colors: {
        primary: {
          DEFAULT: "#009EF7",
          light: "#F1FAFF",
        },

        brown: {
          DEFAULT: "#8C623C",
          300: "#C4A49B",
          500: "#897C72",
          light: "#F4ECE4",
        },

        secondary: "#F5F8FA",

        error: {
          DEFAULT: "#F1416C",
          light: "#FFF5F8",
        },

        warning: {
          DEFAULT: "#FFC700",
          light: "#FFF8DD",
        },

        success: {
          DEFAULT: "#50CD89",
          light: "#E8FFF3",
        },

        accent: {
          DEFAULT: "#7239EA",
          light: "#F8F5FF",
        },

        bronze: "#FF9838",

        silver: "#9E9E9E",

        gold: "#FFC700",

        platinum: "#73C8F0",

        rida: "#00a99d",

        slate: {
          100: "#F8FAFC",
          200: "#F1F5F9",
          300: "#CBD5E1",
          400: "#94A3B8",
          500: "#64748B",
          600: "#475569",
          700: "#334155",
          800: "#1E293B",
          900: "#0F172A",
        },
      },
      container: {
        center: true,
        padding: {
          DEFAULT: "1.5rem",
          sm: "1.5rem",
          md: "4rem",
        },
      },

      boxShadow: {
        custom: "0px 60px 100px 0px rgb(74 3 25 / 20%)",
        card: "0px 0px 30px 0px rgb(74 3 25 / 7%)",
      },
    },
  },

  plugins: [require("daisyui")],

  daisyui: {
    rtl: true,
    logs: false,
    themes: [
      {
        myTheme: {
          primary: "#009EF7",
          secondary: "#F5F8FA",
          accent: "#37CDBE",
          neutral: "#334155",
          "base-100": "#F8FAFC",
          info: "#7239EA",
          success: "#50CD89",
          warning: "#FFC700",
          error: "#F1416C",
          "base-content": "#1f2937",
        },
      },
    ],
  },

  safelist: [
    "text-warning",
    "bg-warning",
    "bg-error-light",
    "text-error",
    "text-success",
    // Dynamic gradient classes used in profile.js getRankClass()
    "bg-gradient-to-br",
    "from-amber-300",
    "to-amber-500",
    "from-slate-300",
    "to-slate-500",
    "from-orange-400",
    "to-orange-600",
    "from-success",
    "to-primary",
    "from-primary",
    "to-accent",
    "text-white",
  ],
};
