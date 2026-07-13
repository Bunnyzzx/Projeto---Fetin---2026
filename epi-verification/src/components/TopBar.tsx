import { useEffect, useState } from "react";
import { ClockIcon, ShieldIcon, WifiIcon } from "./icons";

const dateFormatter = new Intl.DateTimeFormat("pt-BR", {
  weekday: "short",
  day: "2-digit",
  month: "short",
  year: "numeric",
});

const timeFormatter = new Intl.DateTimeFormat("pt-BR", {
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
});

export function TopBar({ terminal = "04" }: { terminal?: string }) {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <header className="flex items-center justify-between border-b border-slate-200 bg-white px-6 py-3 text-sm">
      <div className="flex items-center gap-2 text-slate-800">
        <ShieldIcon className="h-5 w-5 text-blue-600" />
        <span className="font-semibold tracking-tight">
          PPE VERIFICATION SYSTEM <span className="text-slate-400">·</span>{" "}
          TERMINAL {terminal}
        </span>
      </div>
      <div className="flex items-center gap-5 text-slate-500">
        <span className="flex items-center gap-1.5">
          <WifiIcon className="h-4 w-4 text-emerald-500" />
          Conectado
        </span>
        <span className="flex items-center gap-1.5">
          <ClockIcon className="h-4 w-4" />
          {timeFormatter.format(now)}
        </span>
        <span className="text-slate-400">
          {dateFormatter.format(now)}
        </span>
      </div>
    </header>
  );
}
