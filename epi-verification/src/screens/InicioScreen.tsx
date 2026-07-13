import { EPIS } from "../data/epis";
import { EPI_ICONS, CameraIcon, ArrowRightIcon, ShieldIcon } from "../components/icons";
import { PersonFigure } from "../components/PersonFigure";
import { StepIndicator } from "../components/StepIndicator";

export function InicioScreen({ onStart }: { onStart: () => void }) {
  return (
    <div className="grid min-h-0 flex-1 grid-cols-1 lg:grid-cols-[420px_1fr]">
      {/* left panel */}
      <div className="relative flex flex-col justify-between overflow-hidden bg-gradient-to-br from-blue-800 via-blue-700 to-blue-600 p-10">
        <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-white/5" />
        <div className="pointer-events-none absolute -left-16 bottom-10 h-56 w-56 rounded-full bg-white/5" />

        <div className="relative z-10 mx-auto flex w-full max-w-[260px] items-center justify-center rounded-3xl bg-blue-600/60 p-8 shadow-xl ring-1 ring-white/10">
          <PersonFigure tone="hero" className="h-64 w-64" />
        </div>

        <div className="relative z-10 mt-10 text-center">
          <h1 className="text-4xl font-bold leading-tight text-white">
            Verificação
            <br />
            de EPI
          </h1>
          <p className="mx-auto mt-4 max-w-xs text-sm leading-relaxed text-blue-100">
            Sistema automatizado de verificação de equipamentos de proteção
            individual por câmera inteligente.
          </p>
        </div>

        <div className="relative z-10 mt-10">
          <StepIndicator current="inicio" />
        </div>
      </div>

      {/* right panel */}
      <div className="flex flex-col overflow-y-auto bg-white px-10 py-8">
        <div className="flex justify-end">
          <button
            type="button"
            className="flex items-center gap-1.5 text-sm font-medium text-slate-500 transition hover:text-slate-700"
          >
            <ArrowRightIcon className="h-4 w-4" />
            Admin
          </button>
        </div>

        <div className="mx-auto flex w-full max-w-xl flex-1 flex-col justify-center py-4">
          <span className="inline-flex w-fit items-center gap-2 rounded-full bg-blue-50 px-4 py-1.5 text-xs font-semibold text-blue-700">
            <ShieldIcon className="h-3.5 w-3.5" />
            ÁREA DE ACESSO RESTRITO
          </span>

          <h2 className="mt-5 text-3xl font-bold text-slate-900">
            Pronto para iniciar?
          </h2>
          <p className="mt-2 text-slate-500">
            Posicione-se em frente à câmera e toque no botão abaixo. O sistema
            verificará seus EPIs automaticamente.
          </p>

          <div className="mt-7 rounded-2xl border border-slate-200 bg-slate-50/60 p-5">
            <p className="text-xs font-semibold tracking-wide text-slate-400">
              {EPIS.length} EQUIPAMENTOS ATIVOS PARA VERIFICAÇÃO
            </p>
            <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {EPIS.map((epi) => {
                const Icon = EPI_ICONS[epi.id];
                return (
                  <div
                    key={epi.id}
                    className="flex flex-col items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-4 text-center shadow-sm"
                  >
                    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-50 text-blue-600">
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="text-sm font-semibold text-slate-800">
                      {epi.nome}
                    </span>
                    <span className="text-xs leading-tight text-slate-400">
                      {epi.descricao}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          <button
            type="button"
            onClick={onStart}
            className="mt-7 flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-blue-600 to-blue-500 py-4 text-base font-semibold text-white shadow-lg shadow-blue-500/30 transition hover:from-blue-700 hover:to-blue-600 active:scale-[0.99]"
          >
            <CameraIcon className="h-5 w-5" />
            Iniciar Verificação
          </button>
        </div>
      </div>
    </div>
  );
}
