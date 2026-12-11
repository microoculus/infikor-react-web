"use client";
import React, { useState, useRef, useEffect } from "react";
import worldMapPaths from "./worldMapPaths.json";

const ACTIVE_COUNTRIES = new Set([
  "BJ", "GE", "GH", "MD", "UZ", "ML", "MY", "NE", "CI", "CM", "KG",
  "SN", "TM", "TJ", "TG", "AE", "IN", "AZ", "UA", "QA", "OM", "BF",
  "CF", "CG", "GA", "GN", "MU", "MR", "CD", "TD", "MG", "BH",
]);

const SELECT_POINTS = [
  { name: "Ukraine", left: 55.6, top: 34.11 },
  { name: "Uzbekistan", left: 64.16, top: 38.66 },
  { name: "Moldova", left: 54.73, top: 35.31 },
  { name: "Georgia", left: 58.88, top: 38.92 },
  { name: "Turkmenistan", left: 63.33, top: 40.82 },
  { name: "Tajikistan", left: 66.56, top: 41.13 },
  { name: "Kyrgyzstan", left: 67.52, top: 39.41 },
  { name: "Azerbaijan", left: 60.03, top: 40.2 },
  { name: "India", left: 68.39, top: 51.2 },
  { name: "Malaysia", left: 75.17, top: 61.6 },
  { name: "Bahrain", left: 60.86, top: 49.12 },
  { name: "UAE", left: 61.84, top: 50.54 },
  { name: "Qatar", left: 61.02, top: 49.65 },
  { name: "Senegal", left: 42.67, top: 55.66 },
  { name: "Ivory Coast", left: 45.18, top: 59.97 },
  { name: "Mali", left: 45.87, top: 54.6 },
  { name: "Niger", left: 49.3, top: 54.52 },
  { name: "Benin", left: 47.44, top: 58.77 },
  { name: "Togo", left: 47.06, top: 59.74 },
  { name: "Cameroon", left: 50.15, top: 61.38 },
  { name: "Oman", left: 63.5, top: 51.5 },
  { name: "Burkina Faso", left: 46.5, top: 56.5 },
  { name: "Central African Republic", left: 53.5, top: 60.5 },
  { name: "Congo", left: 52.5, top: 64.5 },
  { name: "Gabon", left: 51.5, top: 66.0 },
  { name: "Guinea", left: 44.5, top: 57.5 },
  { name: "Mauritius", left: 61.5, top: 77.5 },
  { name: "Madagascar", left: 60.0, top: 75.5 },
  { name: "Mauritania", left: 41.5, top: 53.5 },
  { name: "DR Congo", left: 55.5, top: 63.5 },
  { name: "Chad", left: 52.5, top: 57.5 },
];

const WorldMap = () => {
  const outerRef = useRef(null);
  const warningTimerRef = useRef(null);
  const [zoomState, setZoomState] = useState({ scale: 1, tx: 0, ty: 0 });
  const [showZoomWarning, setShowZoomWarning] = useState(false);

  const minScale = 1;
  const maxScale = 5;

  useEffect(() => {
    const outer = outerRef.current;
    if (!outer) return;

    const handleWheel = (e) => {
      if (!e.ctrlKey && !e.metaKey) {
        setShowZoomWarning(true);
        if (warningTimerRef.current) clearTimeout(warningTimerRef.current);
        warningTimerRef.current = setTimeout(() => {
          setShowZoomWarning(false);
        }, 1500);
        return;
      }

      if (e.cancelable) e.preventDefault();
      setShowZoomWarning(false);

      const delta = e.deltaY > 0 ? -0.3 : 0.3;
      const rect = outer.getBoundingClientRect();
      const mouseX = e.clientX - rect.left;
      const mouseY = e.clientY - rect.top;

      setZoomState((prev) => {
        const nextScale = Math.min(maxScale, Math.max(minScale, prev.scale + delta));
        if (nextScale <= 1) {
          return { scale: 1, tx: 0, ty: 0 };
        }
        if (nextScale === prev.scale) return prev;
        const zoomFactor = nextScale / prev.scale;
        return {
          scale: nextScale,
          tx: mouseX - (mouseX - prev.tx) * zoomFactor,
          ty: mouseY - (mouseY - prev.ty) * zoomFactor,
        };
      });
    };

    outer.addEventListener("wheel", handleWheel, { passive: false });
    return () => {
      outer.removeEventListener("wheel", handleWheel);
      if (warningTimerRef.current) clearTimeout(warningTimerRef.current);
    };
  }, []);

  const countryEntries = Object.entries(worldMapPaths);

  return (
    <div
      ref={outerRef}
      className="relative w-full overflow-hidden bg-white select-none"
    >
      {/* Ctrl + scroll zoom hint */}
      {showZoomWarning && (
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-30">
          <div className="bg-black/80 text-white px-3 py-2 rounded text-sm shadow-md">
            Use Ctrl + scroll to zoom
          </div>
        </div>
      )}

      {/* Exact SVG + Percentage Markers matching already-ui/js/map-render.js */}
      <div
        className="relative w-full origin-top-left transition-transform duration-200 ease-out"
        style={{
          transform: `translate(${zoomState.tx}px, ${zoomState.ty}px) scale(${zoomState.scale})`,
        }}
      >
        <svg
          viewBox="0 0 900 445"
          className="w-full h-auto block"
          role="img"
          aria-label="INFIKOR Global Presence Map"
        >
          {countryEntries.map(([code, country]) => {
            const isActive = ACTIVE_COUNTRIES.has(code);
            return (
              <g key={code} data-code={code}>
                <path
                  d={country.path}
                  data-name={country.name || code}
                  data-code={code}
                  fill={isActive ? "#3F4083" : "#e1e1e1"}
                  stroke="#ffffff"
                  strokeWidth={0.4}
                  className="transition-colors duration-150"
                />
              </g>
            );
          })}
        </svg>

        {SELECT_POINTS.map((point, idx) => (
          <div
            key={`${point.name}-${idx}`}
            className="absolute text-center pointer-events-auto cursor-pointer group hover:z-20"
            style={{
              left: `${point.left}%`,
              top: `${point.top}%`,
              transform: `scale(${1 / zoomState.scale})`,
              transformOrigin: "bottom center",
            }}
          >
            <svg
              width="35"
              height="44"
              viewBox="0 0 35 44"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="w-[10px] sm:w-[14px] h-[13px] sm:h-[18px] absolute bottom-0 left-0 -ml-[5px] sm:-ml-[7px] fill-[#6597ff] origin-bottom transition-all duration-100 ease-out group-hover:scale-150 group-hover:-mt-2.5"
            >
              <path d="M17.5 0C27.165 2.73813e-07 35 7.83502 35 17.5C34.9998 30.9797 17.5 43.9863 17.5 43.9863C17.5 43.9863 0.000172748 31.2161 0 17.5C0 7.83502 7.83502 0 17.5 0ZM17.5 11.8242C14.3654 11.8242 11.8242 14.3654 11.8242 17.5C11.8243 20.6345 14.3655 23.1758 17.5 23.1758C20.6345 23.1758 23.1757 20.6345 23.1758 17.5C23.1758 14.3654 20.6346 11.8242 17.5 11.8242Z" />
            </svg>
            <div className="hidden group-hover:block absolute bottom-[26px] left-1/2 -translate-x-1/2 whitespace-nowrap bg-white text-[#141724] text-xs font-medium px-2 py-0.5 rounded shadow-md border border-slate-200 pointer-events-none">
              {point.name}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default WorldMap;
