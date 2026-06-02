export default function Footer() {
  return (
    <footer className="border-t border-slate-200/80 bg-slate-50/90 px-4 py-10 sm:px-6 lg:px-10">
      <div className="mx-auto flex max-w-[1240px] flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-sm font-bold text-slate-900">Ragathisri Digihub</p>
          <p className="mt-2 max-w-lg text-sm leading-6 text-slate-500">
            Empowering marketing teams with AI-powered campaigns, lead management, and growth analytics.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3">
          {[
            { label: "Features", href: "#features" },
            { label: "Workflow", href: "#workflow" },
            { label: "Get Started", href: "#get-started" },
          ].map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="text-sm font-medium text-slate-600 transition hover:text-slate-900"
            >
              {item.label}
            </a>
          ))}
        </div>
      </div>

      <div className="mt-10 border-t border-slate-200/80 pt-6 text-center text-xs text-slate-400">
        © 2026 Ragathisri Digihub. Built for modern AI marketing workflows.
      </div>
    </footer>
  );
}
