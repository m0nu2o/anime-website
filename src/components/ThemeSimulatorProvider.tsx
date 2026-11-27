"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { Sun, Sunset, CloudRain, Cpu, Activity, Orbit } from "lucide-react";

export type WeatherState = "sun" | "neural" | "attractor" | "blackhole" | "neuro" | "quantum" | "day" | "sunset" | "night" | "cloudy" | "rain";

interface ThemeConfig {
  name: string;
  label: string;
  subLabel: string;
  icon: React.ReactNode;
  bgGradient: string;
  textColor: string;
  accentColor: string;
  primaryColor: string;
  primaryHover: string;
  primaryGlow: string;
  fontFamily: string;
  cardBg: string;
  ambientIntensity: number;
}

export const THEME_CONFIGS: Record<string, ThemeConfig> = {
  sun: {
    name: "sun",
    label: "Solar Amber",
    subLabel: "Warm Gold & Dark Caramel",
    icon: <Sun size={15} />,
    bgGradient: "radial-gradient(circle at 50% 12%, #2d1804 0%, #180c02 55%, #0a0400 100%)",
    textColor: "#fffbeb",
    accentColor: "#fcd34d",
    primaryColor: "#f59e0b",
    primaryHover: "#d97706",
    primaryGlow: "rgba(245, 158, 11, 0.45)",
    fontFamily: "'Outfit', -apple-system, sans-serif",
    cardBg: "rgba(38, 18, 4, 0.85)",
    ambientIntensity: 0.75,
  },
  neural: {
    name: "neural",
    label: "Tokyo Night",
    subLabel: "Electric Cyan & Deep Navy",
    icon: <Cpu size={15} />,
    bgGradient: "radial-gradient(circle at 50% 12%, #0b2238 0%, #061524 55%, #02070e 100%)",
    textColor: "#f0f9ff",
    accentColor: "#38bdf8",
    primaryColor: "#0ea5e9",
    primaryHover: "#0284c7",
    primaryGlow: "rgba(14, 165, 233, 0.45)",
    fontFamily: "'Plus Jakarta Sans', -apple-system, sans-serif",
    cardBg: "rgba(11, 30, 48, 0.85)",
    ambientIntensity: 0.70,
  },
  attractor: {
    name: "attractor",
    label: "Sakura Crimson",
    subLabel: "Cherry Blossom & Ruby Glow",
    icon: <Sunset size={15} />,
    bgGradient: "radial-gradient(circle at 50% 12%, #330d25 0%, #1c0615 55%, #0a0108 100%)",
    textColor: "#fff1f2",
    accentColor: "#fb7185",
    primaryColor: "#f43f5e",
    primaryHover: "#e11d48",
    primaryGlow: "rgba(244, 63, 94, 0.45)",
    fontFamily: "'Syne', -apple-system, sans-serif",
    cardBg: "rgba(40, 12, 30, 0.85)",
    ambientIntensity: 0.65,
  },
  blackhole: {
    name: "blackhole",
    label: "Midnight Violet",
    subLabel: "Deep OLED Violet & Obsidian",
    icon: <Orbit size={15} />,
    bgGradient: "radial-gradient(circle at 50% 12%, #180d32 0%, #0d061c 55%, #05020a 100%)",
    textColor: "#f8fafc",
    accentColor: "#d8b4fe",
    primaryColor: "#a855f7",
    primaryHover: "#9333ea",
    primaryGlow: "rgba(168, 85, 247, 0.45)",
    fontFamily: "'Inter', -apple-system, sans-serif",
    cardBg: "rgba(18, 10, 34, 0.85)",
    ambientIntensity: 0.55,
  },
  neuro: {
    name: "neuro",
    label: "Emerald Aurora",
    subLabel: "Mint Jade & Deep Forest Dark",
    icon: <Activity size={15} />,
    bgGradient: "radial-gradient(circle at 50% 12%, #07291e 0%, #041711 55%, #010a07 100%)",
    textColor: "#f0fdf4",
    accentColor: "#4ade80",
    primaryColor: "#10b981",
    primaryHover: "#059669",
    primaryGlow: "rgba(16, 185, 129, 0.45)",
    fontFamily: "'Space Grotesk', -apple-system, sans-serif",
    cardBg: "rgba(6, 36, 26, 0.85)",
    ambientIntensity: 0.50,
  },
  quantum: {
    name: "quantum",
    label: "Cyberpunk Neon",
    subLabel: "High-Contrast Magenta & Aqua",
    icon: <CloudRain size={15} />,
    bgGradient: "radial-gradient(circle at 50% 12%, #260a1e 0%, #120417 55%, #08000d 100%)",
    textColor: "#ffffff",
    accentColor: "#22d3ee",
    primaryColor: "#ec4899",
    primaryHover: "#db2777",
    primaryGlow: "rgba(236, 72, 153, 0.45)",
    fontFamily: "'JetBrains Mono', monospace, sans-serif",
    cardBg: "rgba(32, 10, 28, 0.85)",
    ambientIntensity: 0.60,
  },
};

// Aliases for backward compatibility
THEME_CONFIGS.day = THEME_CONFIGS.neural;
THEME_CONFIGS.sunset = THEME_CONFIGS.attractor;
THEME_CONFIGS.night = THEME_CONFIGS.blackhole;
THEME_CONFIGS.cloudy = THEME_CONFIGS.neuro;
THEME_CONFIGS.rain = THEME_CONFIGS.quantum;

interface ThemeContextType {
  weather: string;
  setWeather: (w: string) => void;
  brightness: number;
  setBrightness: (b: number) => void;
  autoCycle: boolean;
  setAutoCycle: (a: boolean) => void;
  dataSaver: boolean;
  setDataSaver: (d: boolean) => void;
}

const ThemeContext = createContext<ThemeContextType>({
  weather: "blackhole",
  setWeather: () => {},
  brightness: 1.0,
  setBrightness: () => {},
  autoCycle: false,
  setAutoCycle: () => {},
  dataSaver: false,
  setDataSaver: () => {},
});

export const useThemeSimulator = () => useContext(ThemeContext);

export default function ThemeSimulatorProvider({ children }: { children: React.ReactNode }) {
  const [weather, setWeatherState] = useState<string>("blackhole");
  const [brightness, setBrightnessState] = useState<number>(1.0);
  const [autoCycle, setAutoCycle] = useState<boolean>(false);
  const [dataSaver, setDataSaverState] = useState<boolean>(false);

  // Apply CSS variables & dispatch theme morph event to 3D background
  const applyTheme = (w: string, b: number) => {
    const config = THEME_CONFIGS[w] || THEME_CONFIGS.blackhole;

    const root = document.documentElement;
    root.style.setProperty("--bg-gradient", config.bgGradient);
    root.style.setProperty("--text-color", config.textColor);
    root.style.setProperty("--text-main", config.textColor);
    root.style.setProperty("--accent-color", config.accentColor);
    root.style.setProperty("--accent", config.accentColor);
    root.style.setProperty("--primary", config.primaryColor);
    root.style.setProperty("--primary-hover", config.primaryHover);
    root.style.setProperty("--primary-glow", config.primaryGlow);
    root.style.setProperty("--font-family", config.fontFamily);
    root.style.setProperty("--card-bg", config.cardBg);
    root.style.setProperty("--site-brightness", String(b));

    // Update all glass tier variables so every surface changes with the theme
    root.style.setProperty("--glass-standard-bg", config.cardBg);
    root.style.setProperty("--glass-ambient-bg", config.cardBg.replace(/[\d.]+\)$/, "0.42)"));
    root.style.setProperty("--glass-elevated-bg", config.cardBg.replace(/[\d.]+\)$/, "0.88)"));
    root.style.setProperty("--glass-focus-bg", config.cardBg.replace(/[\d.]+\)$/, "0.95)"));
    root.style.setProperty("--glass-elevated-shadow", `0 24px 60px rgba(0,0,0,0.7), 0 0 28px ${config.primaryGlow}`);

    if (typeof document !== "undefined") {
      document.body.className = `theme-${config.name}`;
      document.documentElement.className = `theme-${config.name}`;
      document.body.style.fontFamily = config.fontFamily;
      document.body.style.color = config.textColor;
    }

    if (typeof window !== "undefined") {
      window.dispatchEvent(
        new CustomEvent("nextgen-intensity-change", {
          detail: { intensity: config.ambientIntensity * b },
        })
      );
      window.dispatchEvent(
        new CustomEvent("nextgen-theme-change", {
          detail: { theme: config.name },
        })
      );
    }
  };

  const setWeather = (w: string) => {
    setWeatherState(w);
    localStorage.setItem("theme_state", w);
    applyTheme(w, brightness);
  };

  const setBrightness = (b: number) => {
    setBrightnessState(b);
    localStorage.setItem("theme_brightness", String(b));
    applyTheme(weather, b);
  };

  const setDataSaver = (enabled: boolean) => {
    setDataSaverState(enabled);
    localStorage.setItem("eco_mode", String(enabled));
    if (typeof document !== "undefined") {
      if (enabled) {
        document.documentElement.classList.add("data-saver-mode");
      } else {
        document.documentElement.classList.remove("data-saver-mode");
      }
    }
    if (typeof window !== "undefined") {
      window.dispatchEvent(new CustomEvent("nextgen-data-saver", { detail: { enabled } }));
    }
  };

  useEffect(() => {
    const savedWeather = localStorage.getItem("theme_state") || "blackhole";
    const savedBrightness = localStorage.getItem("theme_brightness");
    const savedEco = localStorage.getItem("eco_mode") === "true";

    const w = THEME_CONFIGS[savedWeather] ? savedWeather : "blackhole";
    const b = savedBrightness ? parseFloat(savedBrightness) : 1.0;

    setWeatherState(w);
    setBrightnessState(b);
    setDataSaverState(savedEco);
    if (savedEco && typeof document !== "undefined") {
      document.documentElement.classList.add("data-saver-mode");
    }
    applyTheme(w, b);
  }, []);

  // 30-Second Morphing auto-cycle loop if enabled
  useEffect(() => {
    if (!autoCycle) return;
    const states = ["sun", "neural", "attractor", "blackhole", "neuro", "quantum"];
    const timer = setInterval(() => {
      setWeatherState((current) => {
        const curName = THEME_CONFIGS[current]?.name || "blackhole";
        const nextIdx = (states.indexOf(curName) + 1) % states.length;
        const next = states[nextIdx];
        localStorage.setItem("theme_state", next);
        applyTheme(next, brightness);
        return next;
      });
    }, 30000);

    return () => clearInterval(timer);
  }, [autoCycle, brightness]);

  return (
    <ThemeContext.Provider
      value={{
        weather,
        setWeather,
        brightness,
        setBrightness,
        autoCycle,
        setAutoCycle,
        dataSaver,
        setDataSaver,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
}
