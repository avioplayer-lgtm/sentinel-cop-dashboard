import { useEffect, useMemo, useRef, useState } from "react";
import {
  operationalFeedCategories,
  type OperationalFeedCategory,
  type OperationalFeedEvent,
  type OperationalFeedSeverity,
  useOperationalFeedStore,
} from "../store/useOperationalFeedStore";

const severityStyles: Record<
  OperationalFeedSeverity,
  string
> = {
  Critical:
    "border-red-700 bg-red-950 text-red-200",
  High:
    "border-orange-700 bg-orange-950 text-orange-200",
  Medium:
    "border-amber-700 bg-amber-950 text-amber-200",
  Low:
    "border-emerald-700 bg-emerald-950 text-emerald-200",
};

const categoryStyles: Record<
  OperationalFeedCategory,
  string
> = {
  Flood: "text-cyan-300",
  Weather: "text-sky-300",
  Mission: "text-emerald-300",
  Logistics: "text-amber-300",
  "Law & Order": "text-red-300",
  Traffic: "text-orange-300",
  Infrastructure: "text-violet-300",
  Intelligence: "text-fuchsia-300",
};

function formatTimestamp(timestamp: string) {
  return new Intl.DateTimeFormat("en-IN", {
    day: "2-digit",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).format(new Date(timestamp));
}

function eventMatchesSearch(
  event: OperationalFeedEvent,
  searchTerm: string
) {
  const value = searchTerm
    .trim()
    .toLowerCase();

  if (!value) {
    return true;
  }

  return [
    event.title,
    event.description,
    event.source,
    event.category,
    event.severity,
  ].some((field) =>
    field.toLowerCase().includes(value)
  );
}

function OperationalFeed({
  compact = false,
}: {
  compact?: boolean;
}) {
  const { events } =
    useOperationalFeedStore();

  const [searchTerm, setSearchTerm] =
    useState("");
  const [categoryFilter, setCategoryFilter] =
    useState<OperationalFeedCategory | "All">(
      "All"
    );

  const feedRef =
    useRef<HTMLDivElement | null>(null);

  const filteredEvents = useMemo(
    () =>
      events
        .filter((event) =>
          categoryFilter === "All"
            ? true
            : event.category === categoryFilter
        )
        .filter((event) =>
          eventMatchesSearch(
            event,
            searchTerm
          )
        )
        .sort(
          (a, b) =>
            new Date(b.timestamp).getTime() -
            new Date(a.timestamp).getTime()
        ),
    [events, categoryFilter, searchTerm]
  );

  useEffect(() => {
    feedRef.current?.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }, [filteredEvents.length]);

  return (
    <section
      className={`flex h-full flex-col border border-slate-800 bg-slate-900 text-white ${
        compact ? "min-h-0" : "min-h-[520px]"
      }`}
    >
      <header className="border-b border-slate-800 px-4 py-4">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-cyan-400">
              Sentinel COP
            </p>
            <h2 className="mt-1 text-xl font-bold">
              Operational Feed
            </h2>
            <p className="mt-1 text-xs text-slate-500">
              Persisted multi-source event stream ordered by latest activity.
            </p>
          </div>

          <div className="grid gap-2 sm:grid-cols-[1fr_220px] lg:w-[560px]">
            <input
              value={searchTerm}
              onChange={(event) =>
                setSearchTerm(
                  event.target.value
                )
              }
              placeholder="Search events, sources or severity"
              className="h-10 border border-slate-700 bg-slate-950 px-3 text-sm outline-none placeholder:text-slate-600 focus:border-cyan-600"
            />

            <select
              value={categoryFilter}
              onChange={(event) =>
                setCategoryFilter(
                  event.target
                    .value as OperationalFeedCategory | "All"
                )
              }
              className="h-10 border border-slate-700 bg-slate-950 px-3 text-sm outline-none focus:border-cyan-600"
            >
              <option value="All">
                All Categories
              </option>
              {operationalFeedCategories.map(
                (category) => (
                  <option
                    key={category}
                    value={category}
                  >
                    {category}
                  </option>
                )
              )}
            </select>
          </div>
        </div>
      </header>

      <div className="grid grid-cols-2 border-b border-slate-800 bg-slate-950 px-4 py-3 text-xs sm:grid-cols-4">
        <div>
          <p className="uppercase tracking-[0.18em] text-slate-500">
            Events
          </p>
          <p className="mt-1 font-bold text-cyan-300">
            {filteredEvents.length}
          </p>
        </div>
        <div>
          <p className="uppercase tracking-[0.18em] text-slate-500">
            Critical
          </p>
          <p className="mt-1 font-bold text-red-300">
            {
              filteredEvents.filter(
                (event) =>
                  event.severity === "Critical"
              ).length
            }
          </p>
        </div>
        <div>
          <p className="uppercase tracking-[0.18em] text-slate-500">
            Sources
          </p>
          <p className="mt-1 font-bold text-amber-300">
            {
              new Set(
                filteredEvents.map(
                  (event) => event.source
                )
              ).size
            }
          </p>
        </div>
        <div>
          <p className="uppercase tracking-[0.18em] text-slate-500">
            Mode
          </p>
          <p className="mt-1 font-bold text-emerald-300">
            Live
          </p>
        </div>
      </div>

      <div
        ref={feedRef}
        className="flex-1 space-y-3 overflow-y-auto p-4"
      >
        {filteredEvents.map((event) => (
          <article
            key={event.id}
            className="border border-slate-800 bg-slate-950 p-4 transition hover:border-cyan-900"
          >
            <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className={`border px-2 py-1 text-[11px] font-bold uppercase tracking-[0.14em] ${severityStyles[event.severity]}`}
                  >
                    {event.severity}
                  </span>
                  <span
                    className={`text-xs font-semibold uppercase tracking-[0.18em] ${categoryStyles[event.category]}`}
                  >
                    {event.category}
                  </span>
                </div>

                <h3 className="mt-3 text-base font-bold text-slate-100">
                  {event.title}
                </h3>

                <p className="mt-2 text-sm leading-6 text-slate-400">
                  {event.description}
                </p>
              </div>

              <time className="shrink-0 font-mono text-xs text-slate-500">
                {formatTimestamp(event.timestamp)}
              </time>
            </div>

            <div className="mt-4 grid gap-2 border-t border-slate-800 pt-3 text-xs text-slate-500 sm:grid-cols-3">
              <p>
                Source:{" "}
                <span className="text-slate-300">
                  {event.source}
                </span>
              </p>
              <p>
                Lat:{" "}
                <span className="font-mono text-cyan-300">
                  {event.latitude.toFixed(4)}
                </span>
              </p>
              <p>
                Lng:{" "}
                <span className="font-mono text-cyan-300">
                  {event.longitude.toFixed(4)}
                </span>
              </p>
            </div>
          </article>
        ))}

        {filteredEvents.length === 0 && (
          <div className="border border-dashed border-slate-700 bg-slate-950 p-6 text-sm text-slate-400">
            No operational events match the current filters.
          </div>
        )}
      </div>
    </section>
  );
}

export default OperationalFeed;
