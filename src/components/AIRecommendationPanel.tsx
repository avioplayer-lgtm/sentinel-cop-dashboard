import type {
  AIRecommendation,
} from "../utils/aiRecommendations";

interface Props {
  recommendations: AIRecommendation[];
}

export default function AIRecommendationPanel({
  recommendations,
}: Props) {

  const getPriorityColor = (
    priority: number
  ) => {

    switch (priority) {

      case 1:
        return "text-red-400";

      case 2:
        return "text-orange-400";

      case 3:
        return "text-yellow-400";

      default:
        return "text-green-400";

    }

  };

  return (

    <div
      className="
      bg-slate-900
      border
      border-cyan-700
      rounded-xl
      p-4
      mb-4
      "
    >

      <h3
        className="
        font-semibold
        text-cyan-400
        mb-3
        "
      >
        AI Operations Officer
      </h3>

      {recommendations.map(
        (item) => (

          <div
            key={item.title}
            className="
            border-b
            border-slate-700
            py-2
            "
          >

            <p
              className={`font-semibold ${getPriorityColor(
                item.priority
              )}`}
            >
              PRIORITY {item.priority}
            </p>

            <p className="font-medium">
              {item.title}
            </p>

            <p
  className="
  text-sm
  text-slate-300
  "
>
  {item.action}
</p>

<p
  className="
  text-xs
  italic
  text-slate-500
  mt-1
  "
>
  Reason: {item.reason}
</p>

          </div>

        )
      )}

    </div>

  );

}