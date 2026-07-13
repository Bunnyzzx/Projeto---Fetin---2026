import type { Step } from "../types";
import { CheckIcon } from "./icons";

const STEPS: { id: Step; label: string }[] = [
  { id: "inicio", label: "Início" },
  { id: "verificacao", label: "Verificação" },
  { id: "acesso", label: "Acesso" },
];

export function StepIndicator({
  current,
  variant = "onColor",
}: {
  current: Step;
  variant?: "onColor" | "onWhite";
}) {
  const currentIndex = STEPS.findIndex((s) => s.id === current);
  const onWhite = variant === "onWhite";

  return (
    <div className="flex items-center justify-center gap-2">
      {STEPS.map((step, index) => {
        const isDone = index < currentIndex;
        const isActive = index === currentIndex;

        const pillClass = onWhite
          ? isActive
            ? "bg-blue-600 text-white"
            : isDone
              ? "bg-slate-100 text-slate-500"
              : "bg-white text-slate-300 ring-1 ring-inset ring-slate-200"
          : isActive
            ? "bg-white text-blue-700"
            : isDone
              ? "bg-white/20 text-white"
              : "bg-white/10 text-white/60";

        const lineClass = onWhite ? "bg-slate-200" : "bg-white/30";

        return (
          <div key={step.id} className="flex items-center gap-2">
            <div
              className={[
                "flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold transition-colors",
                pillClass,
              ].join(" ")}
            >
              {isDone ? (
                <CheckIcon className="h-3.5 w-3.5" />
              ) : (
                <span
                  className={[
                    "flex h-4 w-4 items-center justify-center rounded-full text-[10px]",
                    isActive ? "" : "border border-current",
                  ].join(" ")}
                >
                  {index + 1}
                </span>
              )}
              {step.label}
            </div>
            {index < STEPS.length - 1 && (
              <span className={`h-px w-6 ${lineClass}`} />
            )}
          </div>
        );
      })}
    </div>
  );
}
