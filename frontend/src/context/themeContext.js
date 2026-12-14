import { createContext, useContext, useEffect, useState } from "react";

const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem("comfy_theme") || "light";
  });

  useEffect(()=>{
    document.documentElement.className = theme;
    localStorage.setItem("comfy_theme", theme)
  },[theme])

  const toggleTheme = () => {
    setTheme((prevtheme) => (prevtheme === "light" ? "dark" : "light"));
  };

  return (
    <ThemeContext.Provider value={{ toggleTheme, theme }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useThemeContext = () =>{
    return useContext(ThemeContext)
}