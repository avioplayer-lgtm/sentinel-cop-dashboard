import { useEventLogStore } from "../store/useEventLogStore";

export default function OperationalTimeline() {

  const { events } =
    useEventLogStore();

  return (

    <div>

      <h2 className="font-semibold">
        Operational Timeline
      </h2>

      {events.length === 0 ? (

        <p className="text-slate-400 mt-2">
          No recent operational activity.
        </p>

      ) : (

        <div className="mt-2 space-y-2">

          {events.map((event) => (

            <div
              key={event.id}
              className="
                bg-slate-900
                border
                border-slate-800
                rounded-lg
                p-2
              "
            >

              <div
                className="
                  flex
                  justify-between
                  text-xs
                  text-slate-400
                "
              >
                <span>{event.type}</span>
                <span>{event.time}</span>
              </div>

              <p className="text-sm mt-1">
                {event.message}
              </p>

            </div>

          ))}

        </div>

      )}

    </div>

  );

}