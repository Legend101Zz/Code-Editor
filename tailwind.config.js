/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        "editor-bg": "#141419",
        "editor-sidebar": "#1c1c24",
        "editor-accent": "#a855f7",
        "editor-accent-2": "#ec4899",
        "editor-highlight": "#7928ca",
        "editor-border": "#2d2d3d",
        "editor-text": "#e2e8f0",
        "editor-text-dim": "#94a3b8",
        "editor-gradient-from": "#6d28d9",
        "editor-gradient-to": "#db2777",
      },
      backgroundImage: {
        "gradient-primary": "linear-gradient(135deg, #6d28d9 0%, #db2777 100%)",
        "gradient-secondary":
          "linear-gradient(135deg, #7928ca 0%, #ff0080 100%)",
        "gradient-dark": "linear-gradient(135deg, #1c1c24 0%, #242430 100%)",
      },
      boxShadow: {
        neon: "0 0 10px rgba(168, 85, 247, 0.5)",
        "neon-strong": "0 0 15px rgba(168, 85, 247, 0.7)",
      },
      animation: {
        "pulse-slow": "pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        glow: "glow 2s ease-in-out infinite alternate",
        typewriter: "typewriter 4s steps(40) 1s forwards",
        blink: "blink 1s step-end infinite",
      },
      keyframes: {
        glow: {
          "0%": { boxShadow: "0 0 5px rgba(168, 85, 247, 0.5)" },
          "100%": { boxShadow: "0 0 20px rgba(236, 72, 153, 0.7)" },
        },
        typewriter: {
          from: { width: "0" },
          to: { width: "100%" },
        },
        blink: {
          "50%": { borderColor: "transparent" },
        },
      },
    },
  },
  plugins: [],
};
