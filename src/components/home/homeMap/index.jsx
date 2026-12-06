"use client";
import React, { useState, useRef, useEffect, useMemo, useCallback } from "react";
import {
  ComposableMap,
  Geographies,
  Geography,
  Marker,
  ZoomableGroup,
} from "react-simple-maps";
import geoUrl from "../../../../public/customMap.json";

const selectPoint = [
  { name: "Ukraine", location: "50.114687906787, 33.16482829110131" },
  { name: "Uzbekistan", location: "41.27591750084923, 63.712846154016646" },
  { name: "Moldova", location: "47.463859406102195, 28.607046020868175" },
  { name: "Georgia", location: "42.0445685267651, 43.43380923444077" },
  { name: "Turkmenistan", location: "38.551232202706984, 59.06616343674675" },
  { name: "Tajikistan", location: "38.27171179762379, 71.79446191497216" },
  { name: "Kyrgyzstan", location: "41.101704977167195, 74.6168329610401" },
  { name: "Azerbaijan", location: "40.156485051004225, 47.961332697002334" },
  { name: "India", location: "21.655599402369393, 79.3058341153714" },
  { name: "Malaysia", location: "4.235939604958576, 102.60955428661981" },
  { name: "Bahrain", location: "26.001187988891164, 50.54060547980693" },
  { name: "UAE", location: "23.155614821835886, 54.234681085765395" },
  { name: "Qatar", location: "25.23889277522003, 51.242274455395915" },
  { name: "Senegal", location: "13.993633930871244, -13.860811496775224" },
  { name: "Ivory Coast", location: "7.348321043662224, -5.002832168544935" },
  { name: "Mali", location: "16.975262232808745, -1.436719000642068" },
  { name: "Niger", location: "16.841523407954774, 9.589796950723832" },
  { name: "Benin", location: "9.42771199830017, 2.4024492306100926" },
  { name: "Togo", location: "8.44928124061455, 1.134364517993469" },
  { name: "Cameroon", location: "5.28565780728903, 12.860675298876155" },
];

const selectedRegions = [
  "BJ",
  "GE",
  "GH",
  "MD",
  "UZ",
  "ML",
  "MY",
  "NE",
  "CI",
  "CM",
  "KG",
  "SN",
  "TM",
  "TJ",
  "TG",
  "AE",
  "IN",
  "AZ",
  "UA",
  "QA",
  "BH",
];

// ISO_A2 code mapping for countries that might have different codes
const countryCodeMap = {
  GHA: "GH", 
  CIV: "CI", 
  BEN: "BJ", 
  TGO: "TG", 
  NER: "NE", 
  MLI: "ML", 
  SEN: "SN", 
  CMR: "CM", 
  MYS: "MY", 
  IND: "IN", 
  ARE: "AE", 
  QAT: "QA", 
  BHR: "BH", 
  UKR: "UA", 
  MDA: "MD", 
  GEO: "GE", 
  AZE: "AZ", 
  UZB: "UZ", 
  TKM: "TM", 
  TJK: "TJ", 
  KGZ: "KG", 
};

const WorldMap = () => {
  const [mounted, setMounted] = useState(false);
  const [position, setPosition] = useState({ coordinates: [0, 10], zoom: 1 });
  const [tooltip, setTooltip] = useState({ show: false, name: "", x: 0, y: 0 });
  const [showZoomWarning, setShowZoomWarning] = useState(false);
  const warningTimerRef = useRef(null);
  const mapContainerRef = useRef(null);
  const [isDragging, setIsDragging] = useState(false);
  
  useEffect(() => {
    setMounted(true);
  }, []);
  
  // Zoom constraints
  const minZoom = 0.8;
  const maxZoom = 8;
  const zoomStep = 0.5;

  // Handle wheel events: Ctrl+scroll to zoom, normal scroll shows warning without trapping user
  useEffect(() => {
    if (!mounted) return;

    const container = mapContainerRef.current;
    if (!container) return;

    const handleWheelEvent = (e) => {
      if (e.ctrlKey || e.metaKey) {
        // Prevent default browser zoom so map can zoom smoothly
        if (e.cancelable) {
          e.preventDefault();
        }
      } else {
        // Show "Use Ctrl + scroll to zoom" overlay
        setShowZoomWarning(true);

        if (warningTimerRef.current) {
          clearTimeout(warningTimerRef.current);
        }

        warningTimerRef.current = setTimeout(() => {
          setShowZoomWarning(false);
        }, 2000);
      }
    };

    container.addEventListener("wheel", handleWheelEvent, { passive: false });

    return () => {
      container.removeEventListener("wheel", handleWheelEvent);
      if (warningTimerRef.current) {
        clearTimeout(warningTimerRef.current);
      }
    };
  }, [mounted]);

  //Show tooltip while hover over marker
  const handleMarkerEnter = useCallback((name, event) => {
    const rect = event.currentTarget.getBoundingClientRect();
    setTooltip({
      show: true,
      name: name,
      x: rect.left + rect.width / 2,
      y: rect.top - 10,
    });
  }, []);

  //hide tooltip while hover over marker
  const handleMarkerLeave = useCallback(() => {
    setTooltip({ show: false, name: "", x: 0, y: 0 });
  }, []);

  // Zoom control functions
  const handleZoomIn = useCallback(() => {
    setPosition(prev => ({
      ...prev,
      zoom: Math.min(prev.zoom + zoomStep, maxZoom)
    }));
  }, [zoomStep, maxZoom]);

  const handleZoomOut = useCallback(() => {
    setPosition(prev => ({
      ...prev,
      zoom: Math.max(prev.zoom - zoomStep, minZoom)
    }));
  }, [zoomStep, minZoom]);

  const handleResetZoom = useCallback(() => {
    setPosition({
      coordinates: [0, 10],
      zoom: 1
    });
  }, []);

  // Handle zoom move end with bounds checking
  // const handleMoveEnd = useCallback((position) => {
  //   setPosition(prevPosition => ({
  //     coordinates: position.coordinates,
  //     zoom: Math.min(Math.max(position.zoom, minZoom), maxZoom)
  //   }));
  // }, [minZoom, maxZoom]);

  // Handle map move start (for dragging)
  // const handleMoveStart = useCallback(() => {
  //   // Optional: Add any logic needed when dragging starts
  //   setIsDragging(true);
  // }, []);

  // Calculate marker size based on zoom level
  const getMarkerSize = useCallback((baseSize = 10) => {
    const scaleFactor = Math.max(0.6, Math.min(1.4, 1 / Math.pow(position.zoom, 0.3)));
    return baseSize * scaleFactor;
  }, [position.zoom]);

  // Memoize markers to prevent unnecessary recalculations
  const markers = useMemo(() => 
    selectPoint.map((point) => {
      const [lat, lng] = point.location
        .split(",")
        .map((coord) => parseFloat(coord.trim()));
      return {
        name: point.name,
        coordinates: [lng, lat],
      };
    }), []
  );

  if (!mounted) {
    return (
      <div className="relative w-full h-[500px] bg-slate-50 rounded-lg border border-slate-200/60 flex items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <div className="w-8 h-8 rounded-full border-2 border-[#3F4083] border-t-transparent animate-spin" />
          <span className="text-xs text-slate-400 font-medium tracking-wide">Loading interactive map...</span>
        </div>
      </div>
    );
  }

  return (
    <>
      <div
        className="relative w-full h-full bg-white overflow-hidden"
        ref={mapContainerRef}
      >
        {/* Zoom Controls */}
        <div className="absolute top-4 right-4 z-40 flex flex-col space-y-2">
          <button
            onClick={handleZoomIn}
            disabled={position.zoom >= maxZoom}
            className="bg-white hover:bg-gray-50 disabled:bg-gray-200 disabled:cursor-not-allowed shadow-lg border border-gray-300 rounded-lg p-3 transition-all duration-200 hover:shadow-xl active:scale-95"
            title="Zoom In"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="11" cy="11" r="8"/>
              <path d="M21 21l-4.35-4.35"/>
              <line x1="11" y1="8" x2="11" y2="14"/>
              <line x1="8" y1="11" x2="14" y2="11"/>
            </svg>
          </button>
          <button
            onClick={handleZoomOut}
            disabled={position.zoom <= minZoom}
            className="bg-white hover:bg-gray-50 disabled:bg-gray-200 disabled:cursor-not-allowed shadow-lg border border-gray-300 rounded-lg p-3 transition-all duration-200 hover:shadow-xl active:scale-95"
            title="Zoom Out"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="11" cy="11" r="8"/>
              <path d="M21 21l-4.35-4.35"/>
              <line x1="8" y1="11" x2="14" y2="11"/>
            </svg>
          </button>
          <button
            onClick={handleResetZoom}
            className="bg-white hover:bg-gray-50 shadow-lg border border-gray-300 rounded-lg p-3 transition-all duration-200 hover:shadow-xl active:scale-95"
            title="Reset Zoom"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M1 4v6h6"/>
              <path d="M23 20v-6h-6"/>
              <path d="M20.49 9A9 9 0 0 0 5.64 5.64L1 10m22 4l-4.64 4.36A9 9 0 0 1 3.51 15"/>
            </svg>
          </button>
          
          {/* Zoom Level Indicator */}
          <div className="bg-white shadow-lg border border-gray-300 rounded-lg px-3 py-2 text-xs font-medium text-gray-700">
            {Math.round(position.zoom * 100)}%
          </div>
        </div>

        {/* Warning message*/}
        {showZoomWarning && (
          <div className="absolute -top-1/12 inset-0 flex items-center justify-center pointer-events-none z-50">
            <div className="bg-gray-900 opacity-85 text-white px-3 py-1.5 rounded-sm text-sm max-sm:text-xs shadow-md">
              Use Ctrl + scroll to zoom
            </div>
          </div>
        )}

        {/* Main Map Wrapper Starts */}
        <ComposableMap
          projection="geoMercator"
          projectionConfig={{
            scale: 120,
            center: [0, 10],
          }}
          width={900}
          height={400}
          className="aspect-video"
          style={{
            touchAction: 'none'
          }}
        >
          <ZoomableGroup
            zoom={position.zoom}
            center={position.coordinates}
            // onMoveStart={handleMoveStart}
            // onMoveEnd={handleMoveEnd}
            filterZoomEvent={(evt) => {
              // Only filter wheel events for zoom, allow all other events (including drag)
              if (evt.type === 'wheel') {
                return evt.ctrlKey || evt.metaKey;
              }
              // Allow all non-wheel events (mouse drag, touch, etc.)
              return false;
            }}
          >
            <Geographies geography={geoUrl}>
              {({ geographies }) =>
                geographies.map((geo) => {
                  // Try multiple property fields for country code
                  const countryCode =
                    geo.properties.ISO_A2 ||
                    geo.properties.iso_a2 ||
                    geo.id ||
                    countryCodeMap[geo.properties.ISO_A3] ||
                    countryCodeMap[geo.properties.iso_a3];

                  const isSelected = selectedRegions.includes(countryCode);

                  return (
                    <Geography
                      key={geo.rsmKey}
                      geography={geo}
                      fill={isSelected ? "#3F4083" : "#e1e1e1"}
                      stroke="#ffffff"
                      strokeWidth={0.5}
                      style={{
                        default: {
                          fill: isSelected ? "#3F4083" : "#e1e1e1",
                          outline: "none",
                          transition: "all 0.2s ease-in-out",
                        },
                        hover: {
                          fill: isSelected ? "#3F4083" : "#e1e1e1",
                          outline: "none",
                          cursor: "default",
                        },
                        pressed: {
                          fill: isSelected ? "#3F4083" : "#e1e1e1",
                          outline: "none",
                        },
                      }}
                    />
                  );
                })
              }
            </Geographies>
            
            {/* Map markers Starts */}

            {markers.map((marker, index) => {
              const markerSize = getMarkerSize();
              const markerHeight = markerSize * 1.5;
              const offset = markerSize / 2;

              return (
                <Marker key={index} coordinates={marker.coordinates}>
                  <g
                    onMouseEnter={(e) => handleMarkerEnter(marker.name, e)}
                    onMouseLeave={handleMarkerLeave}
                    className="cursor-pointer transition-all duration-200"
                    style={{
                      transformOrigin: 'center',
                      transition: 'all 0.2s ease-out'
                    }}
                  >
                    <svg
                      width={markerSize}
                      height={markerHeight}
                      viewBox="0 0 35 44"
                      x={-offset}
                      y={-markerHeight + offset}
                      className="hover:scale-110 transition-transform duration-200"
                    >
                      <path
                        d="M17.5 0C27.165 2.73813e-07 35 7.83502 35 17.5C34.9998 30.9797 17.5 43.9863 17.5 43.9863C17.5 43.9863 0.000172748 31.2161 0 17.5C0 7.83502 7.83502 0 17.5 0ZM17.5 11.8242C14.3654 11.8242 11.8242 14.3654 11.8242 17.5C11.8243 20.6345 14.3655 23.1758 17.5 23.1758C20.6345 23.1758 23.1757 20.6345 23.1758 17.5C23.1758 14.3654 20.6346 11.8242 17.5 11.8242Z"
                        fill="#3b82f6"
                        stroke="#ffffff"
                        strokeWidth="1"
                      />
                    </svg>
                  </g>
                </Marker>
              );
            })}
            {/* Map markers Ends */}
          </ZoomableGroup>
        </ComposableMap>
        {/* Main Map Wrapper Ends */}

        {tooltip.show && (
          <div
            className="fixed bg-white text-black px-3 py-1 rounded-lg text-sm shadow-lg pointer-events-none z-50 transform -translate-x-1/2 -translate-y-full border border-gray-200"
            style={{
              left: `${tooltip.x}px`,
              top: `${tooltip.y}px`,
            }}
          >
            {tooltip.name}
            <div className="absolute left-1/2 bottom-0 transform -translate-x-1/2 translate-y-full">
              <div className="border-4 border-transparent border-t-white"></div>
            </div>
          </div>
        )}
      </div>
    </>
  );
};

export default WorldMap;
