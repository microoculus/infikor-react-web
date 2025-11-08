"use client";
import React, { useState, useRef, useEffect } from "react";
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
  const [position, setPosition] = useState({ coordinates: [0, 10], zoom: 1 });
  const [tooltip, setTooltip] = useState({ show: false, name: "", x: 0, y: 0 });
  const [showZoomWarning, setShowZoomWarning] = useState(false);
  const [warningTimer, setWarningTimer] = useState(null);
  const mapContainerRef = useRef(null);

  //Below func Prevent the zoom in & zoom out behaviour browser while over the map
  useEffect(() => {
    const handleWheel = (e) => {
      if (e.ctrlKey || e.metaKey) e.preventDefault();
    };

    const container = mapContainerRef.current;
    if (container) {
      container.addEventListener("wheel", handleWheel, { passive: false });
    }

    return () => {
      if (container) {
        container.removeEventListener("wheel", handleWheel);
      }
    };
  }, []);

  //Show tooltip while hover over marker
  const handleMarkerEnter = (name, event) => {
    const rect = event.currentTarget.getBoundingClientRect();
    setTooltip({
      show: true,
      name: name,
      x: rect.left + rect.width / 2,
      y: rect.top - 10,
    });
  };

  //hide tooltip while hover over marker
  const handleMarkerLeave = () => {
    setTooltip({ show: false, name: "", x: 0, y: 0 });
  };

  const handleWheel = (event) => {
    if (!event.ctrlKey && !event.metaKey) {
      event.preventDefault();
      event.stopPropagation();
      setShowZoomWarning(true);

      if (warningTimer) {
        clearTimeout(warningTimer);
      }

      const timer = setTimeout(() => {
        setShowZoomWarning(false);
      }, 2000);

      setWarningTimer(timer);
      return false;
    }
  };

  const markers = selectPoint.map((point) => {
    const [lat, lng] = point.location
      .split(",")
      .map((coord) => parseFloat(coord.trim()));
    return {
      name: point.name,
      coordinates: [lng, lat],
    };
  });

  return (
    <>
      <div
        className="relative w-full h-full bg-white overflow-hidden"
        ref={mapContainerRef}
        onWheel={handleWheel}
      >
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
        >
          <ZoomableGroup
            zoom={1}
            center={position.coordinates}
            onMoveEnd={()=>{}}
            filterZoomEvent={(evt) => {
              return evt.ctrlKey || evt.metaKey;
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
                        },
                        hover: {
                          fill: isSelected ? "#3F4083" : "#e1e1e1",
                          outline: "none",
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

            {markers.map((marker, index) => (
              <Marker key={index} coordinates={marker.coordinates}>
                <g
                  onMouseEnter={(e) => handleMarkerEnter(marker.name, e)}
                  onMouseLeave={handleMarkerLeave}
                  className="cursor-pointer hover:scale-135 !transition-hover !duration-200"
                >
                  <svg
                    width="10"
                    height="15"
                    viewBox="0 0 35 44"
                    x="-5"
                    y="-12"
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
            ))}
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
