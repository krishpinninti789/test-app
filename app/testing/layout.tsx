import React from "react";
import { ThemeContext, ThemeProvider } from "../contexts/ThemeContext";

const layout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div>
      <ThemeProvider>{children}</ThemeProvider>
    </div>
  );
};

export default layout;
