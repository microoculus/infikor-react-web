"use client";

import { createContext, useContext, useState } from "react";

const LoaderContext = createContext();

export function LoaderProvider({ children }) {
  const [isLoading, setLoading] = useState(true);
  const [showContent, setShowContent] = useState(false);

  //Useffect is used manage the fade-out and fade-in effect and loading of components
  const triggerLoader = () => {
    setLoading(true);
    setShowContent(false);
    let loadOff = setTimeout(() => {
      setLoading(false);
      setTimeout(() => setShowContent(true), 50);
    }, 300);
    return () => clearTimeout(loadOff);
  };

  return (
    <LoaderContext.Provider value={{ isLoading, showContent, triggerLoader }}>
      {children}
    </LoaderContext.Provider>
  );
}

//Custom hook for simply import context
export const useLoader = () => useContext(LoaderContext);
