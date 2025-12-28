"use client";
import { useContext } from "react";
import { ThemeContext } from "../contexts/ThemeContext";

const Page = () => {
  const { theme, toggleTheme } = useContext(ThemeContext);

  return (
    <div>
      <p>Current theme: {theme}</p>
      <button onClick={toggleTheme}>Toggle</button>
    </div>
  );
};

export default Page;
