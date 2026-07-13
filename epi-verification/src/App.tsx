import { useCallback, useState } from "react";
import { TopBar } from "./components/TopBar";
import { InicioScreen } from "./screens/InicioScreen";
import { VerificacaoScreen } from "./screens/VerificacaoScreen";
import { AcessoScreen } from "./screens/AcessoScreen";
import type { Step } from "./types";

function App() {
  const [step, setStep] = useState<Step>("inicio");

  const goToInicio = useCallback(() => setStep("inicio"), []);
  const goToVerificacao = useCallback(() => setStep("verificacao"), []);
  const goToAcesso = useCallback(() => setStep("acesso"), []);

  return (
    <div className="flex h-screen flex-col bg-slate-950 text-slate-900">
      <TopBar />
      {step === "inicio" && <InicioScreen onStart={goToVerificacao} />}
      {step === "verificacao" && (
        <VerificacaoScreen onBack={goToInicio} onComplete={goToAcesso} />
      )}
      {step === "acesso" && <AcessoScreen onContinue={goToInicio} />}
    </div>
  );
}

export default App;
