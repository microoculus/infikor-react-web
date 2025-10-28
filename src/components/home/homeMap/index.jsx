"use client";

import React from "react";
import { VectorMap } from "@react-jvectormap/core";
import { worldMill } from "@react-jvectormap/world";
import markerIcon from "../../../../public/img/home/map-point.svg";
import "./worldMap.css";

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

// Convert to jVectorMap marker format
const markers = selectPoint.map((point) => {
  const [lat, lon] = point.location.split(",").map(Number);
  return {
    name: point.name,
    latLng: [lat, lon],
  };
});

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
];

export default function WorldMap() {
  // Fill the hovered country region
  const regionFillValues = {};
  selectedRegions.forEach((code) => {
    regionFillValues[code] = "var(--bg-primary)"; // uses their CSS variable colour
  });

  return (
    <div className="map-container">
      <VectorMap
        map={worldMill}
        backgroundColor="#fff"
        zoomOnScroll={false}
        containerStyle={{
          width: "100%",
          height: "100%",
        }}
        regionStyle={{
          initial: {
            fill: "#e1e1e1",
            "fill-opacity": 1,
            stroke: "#FFFFFF",
            "stroke-width": 0.5,
            strokeOpacity: 1,
          },
          hover: {
            fill: "#e1e1e1",
            "fill-opacity": 1,
            cursor: "default",
          },
          // selected: { fill: "#444" ,'fill-opacity': 1,},
          // selectedHover:{
          //   fill: "#444" ,'fill-opacity': 1,
          // }
        }}
        series={{
          regions: [
            {
              values: regionFillValues,
              attribute: "fill",
            },
          ],
        }}
        markers={markers}
        markerStyle={{
          initial: {
            image: markerIcon.src,
            fill: "#6597ff",
            r: 6,
            cursor: "pointer",
            "image-opacity": 1,
          },
          // hover: {
          //   fill: "var(--bg-primary)",
          //   transform: "scale(1.5)",
          //   "image-opacity": 1,
          // },
        }}
        onRender={(map) => (mapRef.current = map)}
        onRegionTipShow={(e) => e.preventDefault()}
        onRegionOver={(e) => e.preventDefault()}
        onMarkerTipShow={(_, label, index) => {
          label.html(`<strong>${markers[index].name}</strong>`);
        }}
      />
    </div>
  );
}
