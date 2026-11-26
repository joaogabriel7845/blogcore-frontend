import { createContext, useEffect, useState } from "react";

export const ThemeContext = createContext();

export function ThemeProvider({ children }) {

  const [isDark, setIsDark] = useState(() => JSON.parse(localStorage.getItem('theme')) || false);

  useEffect(() => {
    localStorage.setItem('theme', isDark)
  }, [isDark])

  const theme = {

    bg: isDark ? "bg-[#121212]" : "bg-[#F4F7F5]",
    bgCard: isDark ? "bg-[#121212]/30" : "bg-[#F4F7F5]/30",
    bgHeader: isDark ? "bg-[#121212]" : "bg-white",
    
    button: isDark ? "bg-[#1C1C1C]" : "bg-[#E5E5E5]",
    buttonUnfollow: isDark ? "bg-[#E5E5E5] text-black" : "bg-[#252525] text-[#F0F0F0]",
    buttonHover: isDark ? "hover:bg-neutral-800" : "hover:bg-neutral-300",
    buttonModal: "bg-[#252525]",

    text: isDark ? "text-[#F0F0F0]" : "text-black",
    textHover: isDark ? "text-[#F0F0F0]/80" : "text-black/60",
    
    border: isDark ? "border-white/15" : "border-black/20",
    borderHover: isDark ? "hover:border-white/15" : "hover:border-black/20"
  };

  return (
    <ThemeContext.Provider value={{ isDark, setIsDark, theme }}>
      {children}
    </ThemeContext.Provider>
  );
}