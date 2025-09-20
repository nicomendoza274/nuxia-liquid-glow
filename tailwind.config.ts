import type { Config } from "tailwindcss";

export default {
  darkMode: ["class"],
  content: ["./pages/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./app/**/*.{ts,tsx}", "./src/**/*.{ts,tsx}"],
  prefix: "",
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      fontFamily: {
        'poppins': ['Poppins', 'sans-serif'],
        'lato': ['Lato', 'sans-serif'],
      },
      scale: {
        '102': '1.02',
      },
      colors: {
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        
        /* NUXIA Brand Colors */
        "deep-space": "hsl(var(--deep-space))",
        "abyss-blue": "hsl(var(--abyss-blue))",
        "neon-sky": "hsl(var(--neon-sky))",
        "aqua-pulse": "hsl(var(--aqua-pulse))",
        "magenta-spark": "hsl(var(--magenta-spark))",
        
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      keyframes: {
        "accordion-down": {
          from: {
            height: "0",
          },
          to: {
            height: "var(--radix-accordion-content-height)",
          },
        },
        "accordion-up": {
          from: {
            height: "var(--radix-accordion-content-height)",
          },
          to: {
            height: "0",
          },
        },
        "aurora-flow": {
          "0%, 100%": { transform: "translateX(-10%) translateY(-5%) rotate(0deg)" },
          "25%": { transform: "translateX(5%) translateY(-10%) rotate(90deg)" },
          "50%": { transform: "translateX(10%) translateY(5%) rotate(180deg)" },
          "75%": { transform: "translateX(-5%) translateY(10%) rotate(270deg)" },
        },
        "aurora-flow-2": {
          "0%, 100%": { transform: "translateX(5%) translateY(10%) rotate(45deg)" },
          "25%": { transform: "translateX(-10%) translateY(5%) rotate(135deg)" },
          "50%": { transform: "translateX(-5%) translateY(-10%) rotate(225deg)" },
          "75%": { transform: "translateX(10%) translateY(-5%) rotate(315deg)" },
        },
        "float-3d": {
          "0%, 100%": { transform: "translateY(0px) rotateX(0deg) rotateY(0deg)" },
          "25%": { transform: "translateY(-10px) rotateX(2deg) rotateY(1deg)" },
          "50%": { transform: "translateY(-5px) rotateX(0deg) rotateY(2deg)" },
          "75%": { transform: "translateY(-15px) rotateX(-1deg) rotateY(-1deg)" },
        },
        "morph-3d": {
          "0%, 100%": { 
            borderRadius: "60% 40% 30% 70% / 60% 30% 70% 40%",
            transform: "perspective(1000px) rotateX(0deg) rotateY(0deg) rotateZ(0deg)"
          },
          "25%": { 
            borderRadius: "30% 60% 70% 40% / 50% 60% 30% 60%",
            transform: "perspective(1000px) rotateX(5deg) rotateY(15deg) rotateZ(2deg)"
          },
          "50%": { 
            borderRadius: "50% 60% 30% 60% / 30% 60% 70% 40%",
            transform: "perspective(1000px) rotateX(-3deg) rotateY(30deg) rotateZ(-1deg)"
          },
          "75%": { 
            borderRadius: "60% 40% 60% 30% / 60% 30% 60% 40%",
            transform: "perspective(1000px) rotateX(2deg) rotateY(45deg) rotateZ(3deg)"
          },
        },
        "scroll-x": {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-100%)" }
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
        "aurora-flow": "aurora-flow 25s ease-in-out infinite",
        "aurora-flow-2": "aurora-flow-2 30s ease-in-out infinite reverse",
        "float-3d": "float-3d 6s ease-in-out infinite",
        "morph-3d": "morph-3d 8s ease-in-out infinite",
        "scroll-infinite": "scroll-x 30s linear infinite",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
} satisfies Config;
