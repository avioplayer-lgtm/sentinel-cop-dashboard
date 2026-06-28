import { getRiskColor } from "../utils/riskEngine";

interface DistrictRank {
  district: string;
  score: number;
}

interface Props {
  rankedDistricts: DistrictRank[];
}

export default function TopRiskDistrictsPanel({
  rankedDistricts,
}: Props) {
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
        Top Risk Districts
      </h3>

      {rankedDistricts.map(
        (item, index) => (
          <div
            key={item.district}
            className="
            flex
            justify-between
            items-center
            py-1
            text-sm
            "
          >
            <span>
              {index + 1}. {item.district}
            </span>

            <div className="flex gap-2 items-center">
              <span
                className={
                  getRiskColor(
                    item.score
                  )
                }
              >
                {item.score}
              </span>

              <span>
                {item.score > 75
                  ? "🔴"
                  : item.score > 50
                  ? "🟠"
                  : item.score > 25
                  ? "🟡"
                  : "🟢"}
              </span>
            </div>
          </div>
        )
      )}
    </div>
  );
}