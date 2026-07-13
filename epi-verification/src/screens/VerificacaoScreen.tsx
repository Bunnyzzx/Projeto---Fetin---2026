import { useEffect, useMemo, useState } from "react";
import { EPIS, TARGET_CONFIDENCE } from "../data/epis";
import { EPI_ICONS, ArrowLeftIcon, CheckIcon } from "../components/icons";
import { PersonFigure } from "../components/PersonFigure";
import { StepIndicator } from "../components/StepIndicator";
import type { EpiDetection } from "../types";

const TOTAL_MS = 3200;
const TICK_MS = 60;

export function VerificacaoScreen({
  onBack,
  onComplete,
}: {
  onBack: () => void;
  onComplete: () => void;
}) {
  const [progress, setProgress] = useState(0);
  const done = progress >= 100;

  useEffect(() => {
    const steps = TOTAL_MS / TICK_MS;
    let tick = 0;
    const id = setInterval(() => {
      tick += 1;
      setProgress(Math.min(100, Math.round((tick / steps) * 100)));
      if (tick >= steps) clearInterval(id);
    }, TICK_MS);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    if (!done) return;
    const id = setTimeout(onComplete, 1400);
    return () => clearTimeout(id);
  }, [done, onComplete]);

  const detections: EpiDetection[] = useMemo(() => {
    const step = 100 / EPIS.length;
    return EPIS.map((epi, index) => {
      const threshold = index * step;
      const target = TARGET_CONFIDENCE[epi.id] ?? 90;
      const ratio = Math.min(1, Math.max(0, (progress - threshold) / step));
      return {
        ...epi,
        detectado: ratio > 0,
        confianca: Math.round(target * ratio),
      };
    });
  }, [progress]);

  const detectedCount = detections.filter((d) => d.detectado).length;
  const detectedZones = detections.filter((d) => d.detectado).map((d) => d.id);

  return (
    <div className="flex min-h-0 flex-1 flex-col bg-white">
      {/* progress header */}
      <div className="flex items-center gap-4 border-b border-slate-200 px-6 py-3">
        <button
          type="button"
          onClick={onBack}
          className="flex items-center gap-1.5 text-sm font-medium text-slate-500 hover:text-slate-700"
        >
          <ArrowLeftIcon className="h-4 w-4" />
          Voltar
        </button>
        <div className="h-2 flex-1 overflow-hidden rounded-full bg-slate-100">
          <div
            className="h-full rounded-full bg-gradient-to-r from-blue-500 to-blue-600 transition-all duration-150 ease-linear"
            style={{ width: `${progress}%` }}
          />
        </div>
        <span className="w-10 text-right text-sm font-bold text-blue-600">
          {progress}%
        </span>
        <span className="text-sm text-slate-400">
          {detectedCount}/{EPIS.length} detectados
        </span>
      </div>

      <div className="grid min-h-0 flex-1 grid-cols-1 lg:grid-cols-[1fr_320px]">
        {/* camera viewport */}
        <div className="relative m-6 flex items-center justify-center overflow-hidden rounded-3xl bg-slate-950">
          <div className="pointer-events-none absolute inset-6 rounded-2xl">
            <Corner className="left-0 top-0" />
            <Corner className="right-0 top-0 -scale-x-100" />
            <Corner className="bottom-0 left-0 -scale-y-100" />
            <Corner className="bottom-0 right-0 -scale-x-100 -scale-y-100" />
          </div>
          <PersonFigure
            tone="scan"
            detectedZones={detectedZones}
            className="h-[420px] w-[420px]"
          />

          {done && (
            <div className="absolute bottom-8 left-1/2 flex -translate-x-1/2 items-center gap-2 rounded-full bg-emerald-500/95 px-5 py-2.5 text-sm font-semibold text-white shadow-lg">
              <CheckIcon className="h-4 w-4" />
              Todos os equipamentos verificados!
            </div>
          )}
        </div>

        {/* sidebar */}
        <div className="flex flex-col gap-4 overflow-y-auto border-t border-slate-200 px-6 py-6 lg:border-l lg:border-t-0">
          <div>
            <p className="text-xs font-semibold tracking-wide text-slate-400">
              POSIÇÃO CORRETA
            </p>
            <div className="mt-2 flex items-center justify-center rounded-2xl bg-slate-900 py-6">
              <PersonFigure tone="mini" className="h-28 w-28" />
            </div>
          </div>

          <div className="flex flex-col gap-3">
            {detections.map((epi) => {
              const Icon = EPI_ICONS[epi.id];
              return (
                <div
                  key={epi.id}
                  className="rounded-xl border border-slate-200 p-3"
                >
                  <div className="flex items-center gap-3">
                    <span
                      className={[
                        "flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-colors",
                        epi.detectado
                          ? "bg-emerald-50 text-emerald-600"
                          : "bg-slate-100 text-slate-400",
                      ].join(" ")}
                    >
                      <Icon className="h-4.5 w-4.5" />
                    </span>
                    <span className="flex-1 text-sm font-semibold text-slate-800">
                      {epi.nome}
                    </span>
                    <span
                      className={[
                        "text-sm font-bold tabular-nums",
                        epi.detectado ? "text-emerald-600" : "text-slate-300",
                      ].join(" ")}
                    >
                      {epi.confianca}%
                    </span>
                  </div>
                  <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-slate-100">
                    <div
                      className="h-full rounded-full bg-emerald-500 transition-all duration-150 ease-linear"
                      style={{ width: `${epi.confianca}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <div className="border-t border-slate-100 py-4">
        <StepIndicator current="verificacao" variant="onWhite" />
      </div>
    </div>
  );
}

function Corner({ className }: { className: string }) {
  return (
    <span
      className={`absolute h-8 w-8 border-l-2 border-t-2 border-white/40 ${className}`}
    />
  );
}
