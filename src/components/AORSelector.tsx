import { aors } from "../data/aors";
import { useAORStore } from "../store/useAORStore";

export default function AORSelector() {
  const {
    selectedAOR,
    setAOR,
  } = useAORStore();

  return (
    <select
      value={selectedAOR.id}
      onChange={(e) =>
        setAOR(Number(e.target.value))
      }
      className="
      bg-slate-900
      text-white
      border
      border-slate-700
      rounded
      px-2
      py-1
      "
    >
      {aors.map((aor) => (
        <option
          key={aor.id}
          value={aor.id}
        >
          {aor.name}
        </option>
      ))}
    </select>
  );
}