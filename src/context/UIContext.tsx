"use client";
import React, { createContext, useContext, useState } from "react";

const UIContext = createContext({
  isPinned: false,
  setIsPinned: (val: boolean) => {},
});

export const UIProvider = ({ children }: { children: React.ReactNode }) => {
  const [isPinned, setIsPinned] = useState(true);
  
  // Persist pinned state
  React.useEffect(() => {
    const saved = localStorage.getItem("sidebar-pinned");
    if (saved !== null) {
      setIsPinned(saved === "true");
    }
  }, []);

  const setPinned = (val: boolean) => {
    setIsPinned(val);
    localStorage.setItem("sidebar-pinned", String(val));
  };

  return (
    <UIContext.Provider value={{ isPinned, setIsPinned: setPinned }}>
      {children}
    </UIContext.Provider>
  );
};

export const useUI = () => useContext(UIContext);
