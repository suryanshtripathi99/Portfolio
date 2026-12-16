import React from "react";
import "./GridBackground.css";

export default function GridBackground({ children }) {
  return (
    <div className="grid-gradient-bg">
      {children}
    </div>
  );
}