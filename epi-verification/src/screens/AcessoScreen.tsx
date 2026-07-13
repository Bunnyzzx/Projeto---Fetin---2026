import { useEffect, useState } from "react";
import { EPIS, TARGET_CONFIDENCE } from "../data/epis";
import { EPI_ICONS, CheckIcon, ArrowRightIcon } from "../components/icons";
import { StepIndicator } from "../components/StepIndicator";

const dateFormatter = new Intl.DateTimeFormat("pt-BR", {
  day: "2-digit",
  month: "long",
  year: "numeric",
});

const timeFormatter = new Intl.DateTimeFormat("pt-BR", {
  hour: "2-digit",
  minute: "2-digit",
});

export function AcessoScreen({ onContinue }: { onContinue: () => void }) {
  const [accessTime] = useState(() => new Date());

  useEffect(() => {
    document.title = "Acesso Liberado · PPE Verification System";
  }, []);

  return (
    <div className="grid min-h-0 flex-1 grid-cols-1 lg:grid-cols-[420px_1fr]">
      {/* left panel */}
      <div className="relative flex flex-col justify-between overflow-hidden bg-gradient-to-br from-emerald-800 via-emerald-700 to-emerald-600 p-10">
        <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-white/5" />
        <div className="pointer-events-none absolute -left-16 bottom-10 h-56 w-56 rounded-full bg-white/5" />

        <div className="relative z-10 flex flex-1 items-center justify-center">
          <div className="flex h-40 w-40 items-center justify-center rounded-full bg-white/10 ring-8 ring-white/10">
            <div className="flex h-28 w-28 items-center justify-center rounded-full bg-white">
              <CheckIcon className="h-14 w-14 text-emerald-600" />
            </div>
          </div>
        </div>

        <div className="relative z-10 text-center">
          <h1 className="text-4xl font-bold leading-tight text-white">
            Acesso
            <br />
            Liberado
          </h1>
          <p className="mx-auto mt-4 max-w-xs text-sm leading-relaxed text-emerald-100">
            Todos os equipamentos de proteção individual foram verificados
            com sucesso.
          </p>
        </div>

        <div className="relative z-10 mt-10">
          <StepIndicator current="acesso" />
        </div>
      </div>

      {/* right panel */}
      <div className="flex flex-col overflow-y-auto bg-white px-10 py-8">
        <div className="mx-auto flex w-full max-w-xl flex-1 flex-col justify-center py-4">
          <span className="inline-flex w-fit items-center gap-2 rounded-full bg-emerald-50 px-4 py-1.5 text-xs font-semibold text-emerald-700">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
            {EPIS.length}/{EPIS.length} EQUIPAMENTOS VERIFICADOS
          </span>

          <h2 className="mt-5 text-3xl font-bold text-slate-900">
            Todos os EPIs confirmados
          </h2>
          <p className="mt-2 text-slate-500">
            O registro foi salvo automaticamente com data, hora e nível de
            confiança de cada equipamento.
          </p>

          <div className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {EPIS.map((epi) => {
              const Icon = EPI_ICONS[epi.id];
              return (
                <div
                  key={epi.id}
                  className="flex flex-col items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-4 text-center shadow-sm"
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="text-sm font-semibold text-slate-800">
                    {epi.nome}
                  </span>
                  <span className="text-xs font-bold text-emerald-600">
                    {TARGET_CONFIDENCE[epi.id]}%
                  </span>
                </div>
              );
            })}
          </div>

          <div className="mt-7 flex items-center justify-between rounded-2xl border border-slate-200 bg-slate-50/60 p-5">
            <div>
              <p className="text-xs font-semibold tracking-wide text-slate-400">
                HORÁRIO DE ACESSO
              </p>
              <p className="mt-1 text-base font-semibold text-slate-800">
                {timeFormatter.format(accessTime)} —{" "}
                {dateFormatter.format(accessTime)}
              </p>
            </div>
            <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-700">
              Acesso válido
            </span>
          </div>

          <button
            type="button"
            onClick={onContinue}
            className="mt-7 flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-emerald-600 to-emerald-500 py-4 text-base font-semibold text-white shadow-lg shadow-emerald-500/30 transition hover:from-emerald-700 hover:to-emerald-600 active:scale-[0.99]"
          >
            Continuar para a área
            <ArrowRightIcon className="h-5 w-5" />
          </button>
        </div>
      </div>
    </div>
  );
}
