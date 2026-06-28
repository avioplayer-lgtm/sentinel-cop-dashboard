import { useLogisticsStore } from "../store/useLogisticsStore";
import { resources } from "../data/resources";
import { useAORStore } from "../store/useAORStore";

export default function LogisticsPanel() {

  const { selectedAOR } = useAORStore();

  const {
  logistics,
} = useLogisticsStore();
  const activeLogistics = logistics.filter((item) => {

    const resource = resources.find(
      (r) => r.id === item.resourceId
    );

    return (
      resource &&
      resource.aorId === selectedAOR.id
    );

  });

  if (activeLogistics.length === 0) {
    return null;
  }

  const average = (
    key: keyof typeof activeLogistics[number]
  ) => {

    const total =
      activeLogistics.reduce(
        (sum, item) =>
          sum + Number(item[key]),
        0
      );

    return Math.round(
      total / activeLogistics.length
    );

  };

  return (

    <div
      className="
      bg-slate-900
      border
      border-slate-800
      rounded-xl
      p-4
      mb-4
      "
    >

      <h3 className="font-semibold mb-3">
        Logistics Status
      </h3>

      <div className="space-y-2 text-sm">

        <p>
          Fuel: {average("fuel")}%
        </p>

        <p>
          Rations: {average("rations")}%
        </p>

        <p>
          Medical: {average("medical")}%
        </p>

        <p>
          Engineer Stores:
          {" "}
          {average("engineeringStores")}%
        </p>

        <p>
          Batteries:
          {" "}
          {average("batteries")}%
        </p>

        <p>
          Vehicle Serviceability:
          {" "}
          {average("vehicleServiceability")}%
        </p>

      </div>

    </div>

  );

}