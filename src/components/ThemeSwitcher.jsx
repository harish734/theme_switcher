import React, { useEffect, useState } from "react";

export const ThemeSwitcher = (props) => {
  const [theme, setTheme] = useState("light");

  const toggleBtn = () => {
    setTheme(theme === "light" ? "dark" : "light");
  };

  useEffect(() => {
    document.body.style.backgroundColor =
      theme === "light" ? props.bg1 : props.bg2;
  }, [theme, props.bg1, props.bg2]);

  return (
    <div className="container">
      <h1 style={{ color: theme === "light" ? props.color1 : props.color2 }}>
        Theme Color Switcher
      </h1>
      <button onClick={toggleBtn}>
        Switch to <span>{theme === "light" ? "dark" : "light"}</span> Mode
      </button>
    </div>
  );
};
