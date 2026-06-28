import { useEffect, useState } from "react";
import { Marker, Popup } from "react-leaflet";

interface Props {
  start: [number, number];
  end: [number, number];
  icon: any;
  children: React.ReactNode;
}

export default function AnimatedMissionMarker({
  start,
  end,
  icon,
  children,
}: Props) {

  const [position, setPosition] =
    useState(start);

  useEffect(() => {

    let progress = 0;

    const interval =
      setInterval(() => {

        progress += 0.05;

        if (progress >= 1) {
          progress = 1;
          clearInterval(interval);
        }

        setPosition([
          start[0] +
            (end[0] - start[0]) *
              progress,

          start[1] +
            (end[1] - start[1]) *
              progress,
        ]);

      }, 40);

    return () =>
      clearInterval(interval);

  }, [start, end]);

  return (

    <Marker
      position={position}
      icon={icon}
    >
      <Popup>
        {children}
      </Popup>
    </Marker>

  );

}