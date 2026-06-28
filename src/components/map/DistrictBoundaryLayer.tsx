import { GeoJSON } from "react-leaflet";
import { useEffect, useState } from "react";
import { useAORStore } from "../../store/useAORStore";

import { districtRisk } from "../../data/districtRisk";

import {
  getDynamicFloodRisk,
} from "../../utils/dynamicFloodRisk";

import {
  calculateOverallRisk,
} from "../../utils/riskEngine";

export default function DistrictBoundaryLayer() {
  const { selectedAOR } = useAORStore();

  const [districtData, setDistrictData] =
    useState<any>(null);

  useEffect(() => {
    fetch("/indiaDistricts.geojson")
      .then((response) => response.json())
      .then((data) => {
        setDistrictData(data);
      });
  }, []);

  if (!districtData) return null;

  const filteredFeatures =
    districtData.features.filter(
      (feature: any) =>
        selectedAOR.districts.includes(
          feature.properties.shapeName
        )
    );

  const defaultStyle = (
    feature: any
  ) => {

    const district =
      feature.properties.shapeName;

    const risk =
      districtRisk[
        district as keyof typeof districtRisk
      ];

    if (!risk) {
      return {
        color: "#00ffff",
        fillColor: "#00ffff",
        weight: 2,
        fillOpacity: 0.25,
      };
    }

    const floodRisk =
      getDynamicFloodRisk(
        district
      );

    const score =
      calculateOverallRisk(
        floodRisk,
        risk.civilRisk,
        risk.routeRisk
      );

    let color = "#22c55e";

    if (score >= 75)
      color = "#ef4444";

    else if (score >= 50)
      color = "#f97316";

    else if (score >= 25)
      color = "#eab308";

    return {
      color,
      fillColor: color,
      weight: 2,
      fillOpacity: 0.25,
    };

  };

  const highlightFeature = (
    e: any
  ) => {

    const layer = e.target;

    layer.setStyle({
      weight: 5,
      color: "#00ffff",
      fillOpacity: 0.5,
    });

    layer.bringToFront();

  };

  const resetHighlight = (
    e: any
  ) => {

    const layer = e.target;

    layer.setStyle(
      defaultStyle(
        layer.feature
      )
    );

  };

  const onEachFeature = (
    feature: any,
    layer: any
  ) => {

    const district =
      feature.properties.shapeName;

    const risk =
      districtRisk[
        district as keyof typeof districtRisk
      ];

    if (!risk) return;

    const floodRisk =
      getDynamicFloodRisk(
        district
      );

    const overall =
      calculateOverallRisk(
        floodRisk,
        risk.civilRisk,
        risk.routeRisk
      );

    layer.bindPopup(`
      <b>${district}</b>
      <hr/>
      Flood : ${floodRisk}<br/>
      Civil : ${risk.civilRisk}<br/>
      Route : ${risk.routeRisk}<br/><br/>
      <b>Overall Risk : ${overall}</b>
    `);

    layer.on({
      mouseover: highlightFeature,
      mouseout: resetHighlight,
    });

  };

  return (
    <>
      {filteredFeatures.map(
        (
          feature: any,
          index: number
        ) => (
          <GeoJSON
            key={index}
            data={feature}
            style={defaultStyle}
            onEachFeature={onEachFeature}
          />
        )
      )}
    </>
  );

}