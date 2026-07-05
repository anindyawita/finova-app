import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#0A0E27",
        foreground: "#FFFFFF",
        primary: {
          DEFAULT: "#00F0FF", // Cyan
          glow: "rgba(0, 240, 255, 0.5)",
        },
        secondary: {
          DEFAULT: "#B24BF3", // Magenta/Purple
          glow: "rgba(178, 75, 243, 0.5)",
        },
        accent: {
          DEFAULT: "#FFD166", // Gold
          glow: "rgba(255, 209, 102, 0.5)",
        },
        surface: {
          DEFAULT: "rgba(18, 22, 58, 0.7)",
          light: "rgba(30, 36, 80, 0.8)",
        }
      },
      boxShadow: {
        'neon-cyan': '0 0 10px rgba(0, 240, 255, 0.5), 0 0 20px rgba(0, 240, 255, 0.3)',
        'neon-purple': '0 0 10px rgba(178, 75, 243, 0.5), 0 0 20px rgba(178, 75, 243, 0.3)',
        'neon-gold': '0 0 10px rgba(255, 209, 102, 0.5), 0 0 20px rgba(255, 209, 102, 0.3)',
        'glass': '0 4px 30px rgba(0, 0, 0, 0.5)',
      },
      backgroundImage: {
        'glass-gradient': 'linear-gradient(135deg, rgba(255, 255, 255, 0.1), rgba(255, 255, 255, 0))',
        'city': "url('/bg-city.jpg')",
      },
      animation: {
        'pulse-glow': 'pulse-glow 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'glitch': 'glitch 1s linear infinite',
      },
      keyframes: {
        'pulse-glow': {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '.7', transform: 'scale(1.02)' },
        },
        'glitch': {
          '2%, 64%': { transform: 'translate(2px,0) skew(0deg)' },
          '4%, 60%': { transform: 'translate(-2px,0) skew(0deg)' },
          '62%': { transform: 'translate(0,0) skew(5deg)' },
        }
      }
    },
  },
  plugins: [],
};
export default config;
