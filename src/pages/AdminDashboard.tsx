import { Link } from "react-router-dom";

type AdminCard = {
  title: string;
  description: string;
  icon: "map" | "columns" | "resources" | "equipment" | "infra" | "intel" | "reports" | "settings";
  route?: string;
};

const adminCards: AdminCard[] = [
  {
    title: "Manage AORs",
    description:
      "Create and edit operational Areas of Responsibility.",
    icon: "map",
    route: "/admin/aors",
  },
  {
    title: "Manage Columns",
    description:
      "Deployment columns, commanders and current locations.",
    icon: "columns",
    route: "/admin/columns",
  },
  {
    title: "Manage Resources",
    description:
      "Personnel, vehicles and readiness.",
    icon: "resources",
  },
  {
    title: "Equipment Library",
    description:
      "Boats, JCBs, Bailey Bridges, generators, medical stores and engineering equipment.",
    icon: "equipment",
  },
  {
    title: "Infrastructure",
    description:
      "Bridges, helipads, camps, hospitals and logistics nodes.",
    icon: "infra",
  },
  {
    title: "Intelligence Sources",
    description:
      "Manage IMD, Flood Hub, CWC, Google News, X and Bhuvan sources.",
    icon: "intel",
  },
  {
    title: "Reports",
    description:
      "Generate operational reports.",
    icon: "reports",
  },
  {
    title: "System Settings",
    description:
      "Application configuration.",
    icon: "settings",
  },
];

function AdminIcon({
  icon,
}: {
  icon: AdminCard["icon"];
}) {
  const commonProps = {
    className: "h-8 w-8",
    fill: "none",
    stroke: "currentColor",
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    strokeWidth: 1.8,
    viewBox: "0 0 24 24",
  };

  if (icon === "map") {
    return (
      <svg {...commonProps}>
        <path d="M9 18 3 21V6l6-3 6 3 6-3v15l-6 3-6-3Z" />
        <path d="M9 3v15" />
        <path d="M15 6v15" />
      </svg>
    );
  }

  if (icon === "columns") {
    return (
      <svg {...commonProps}>
        <path d="M4 18h16" />
        <path d="M6 18V8l6-4 6 4v10" />
        <path d="M9 18v-6h6v6" />
      </svg>
    );
  }

  if (icon === "resources") {
    return (
      <svg {...commonProps}>
        <path d="M8 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z" />
        <path d="M2 21a6 6 0 0 1 12 0" />
        <path d="M17 8h4" />
        <path d="M19 6v4" />
        <path d="M17 15h4" />
      </svg>
    );
  }

  if (icon === "equipment") {
    return (
      <svg {...commonProps}>
        <path d="M4 7h16v11H4z" />
        <path d="M8 7V5h8v2" />
        <path d="M4 12h16" />
        <path d="M10 15h4" />
      </svg>
    );
  }

  if (icon === "infra") {
    return (
      <svg {...commonProps}>
        <path d="M3 18h18" />
        <path d="M5 18V8h14v10" />
        <path d="M8 18v-4h8v4" />
        <path d="M7 8V5h10v3" />
      </svg>
    );
  }

  if (icon === "intel") {
    return (
      <svg {...commonProps}>
        <circle cx="12" cy="12" r="3" />
        <path d="M12 3v3" />
        <path d="M12 18v3" />
        <path d="M3 12h3" />
        <path d="M18 12h3" />
        <path d="m5 5 2 2" />
        <path d="m17 17 2 2" />
        <path d="m19 5-2 2" />
        <path d="m7 17-2 2" />
      </svg>
    );
  }

  if (icon === "reports") {
    return (
      <svg {...commonProps}>
        <path d="M6 3h9l3 3v15H6z" />
        <path d="M15 3v4h4" />
        <path d="M9 13h6" />
        <path d="M9 17h6" />
        <path d="M9 9h2" />
      </svg>
    );
  }

  return (
    <svg {...commonProps}>
      <circle cx="12" cy="12" r="3" />
      <path d="M12 2v3" />
      <path d="M12 19v3" />
      <path d="m4.93 4.93 2.12 2.12" />
      <path d="m16.95 16.95 2.12 2.12" />
      <path d="M2 12h3" />
      <path d="M19 12h3" />
      <path d="m4.93 19.07 2.12-2.12" />
      <path d="m16.95 7.05 2.12-2.12" />
    </svg>
  );
}

function AdminDashboard() {
  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <header className="border-b border-slate-800 bg-slate-950 px-6 py-5">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-cyan-400">
              Sentinel COP
            </p>

            <h1 className="mt-2 text-3xl font-bold">
              Administration Command Console
            </h1>

            <p className="mt-2 max-w-3xl text-sm text-slate-400">
              Configure operational areas, assets, infrastructure and intelligence inputs from one controlled workspace.
            </p>
          </div>

          <div className="grid grid-cols-3 gap-3 text-center text-xs">
            <div className="border border-slate-800 bg-slate-900 px-4 py-3">
              <p className="text-slate-500">Modules</p>
              <p className="mt-1 text-lg font-bold text-cyan-300">08</p>
            </div>

            <div className="border border-slate-800 bg-slate-900 px-4 py-3">
              <p className="text-slate-500">Mode</p>
              <p className="mt-1 text-lg font-bold text-emerald-300">Live</p>
            </div>

            <div className="border border-slate-800 bg-slate-900 px-4 py-3">
              <p className="text-slate-500">Access</p>
              <p className="mt-1 text-lg font-bold text-amber-300">Ops</p>
            </div>
          </div>
        </div>
      </header>

      <main className="px-6 py-6">
        <section className="mb-5 flex items-center justify-between border border-slate-800 bg-slate-900 px-4 py-3">
          <div>
            <p className="text-sm font-semibold text-slate-200">
              Administration Modules
            </p>
            <p className="text-xs text-slate-500">
              Select a control surface to manage Sentinel COP operational data.
            </p>
          </div>

          <div className="hidden text-xs uppercase tracking-[0.22em] text-slate-500 sm:block">
            Command Registry
          </div>
        </section>

        <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {adminCards.map((card) => (
            <article
              key={card.title}
              className="group flex min-h-64 flex-col justify-between border border-slate-800 bg-slate-900 p-5 transition hover:border-cyan-700 hover:bg-slate-900/80"
            >
              <div>
                <div className="mb-5 flex items-center justify-between">
                  <div className="flex h-14 w-14 items-center justify-center border border-cyan-900 bg-slate-950 text-cyan-300">
                    <AdminIcon icon={card.icon} />
                  </div>

                  <span className="border border-slate-700 px-2 py-1 text-[10px] uppercase tracking-[0.2em] text-slate-500">
                    Active
                  </span>
                </div>

                <h2 className="text-lg font-bold text-slate-100">
                  {card.title}
                </h2>

                <p className="mt-3 text-sm leading-6 text-slate-400">
                  {card.description}
                </p>
              </div>

              {card.route ? (
                <Link
                  to={card.route}
                  className="mt-6 flex h-10 w-full items-center justify-between border border-slate-700 bg-slate-950 px-4 text-sm font-semibold text-cyan-300 transition group-hover:border-cyan-600 group-hover:text-cyan-200"
                >
                  <span>Open</span>
                  <span aria-hidden="true">-&gt;</span>
                </Link>
              ) : (
                <button
                  type="button"
                  className="mt-6 flex h-10 w-full items-center justify-between border border-slate-700 bg-slate-950 px-4 text-sm font-semibold text-cyan-300 transition group-hover:border-cyan-600 group-hover:text-cyan-200"
                >
                  <span>Open</span>
                  <span aria-hidden="true">-&gt;</span>
                </button>
              )}
            </article>
          ))}
        </section>
      </main>
    </div>
  );
}

export default AdminDashboard;
