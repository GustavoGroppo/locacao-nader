import { useEffect, useState } from "react";
import { Cookie } from "lucide-react";
import type { LegalDocType } from "./LegalModals";

const STORAGE_KEY = "nader_cookie_consent_v1";

interface CookieBannerProps {
  forceOpen?: boolean;
  onCloseForce?: () => void;
  onOpenLegal: (doc: LegalDocType) => void;
}

export function CookieBanner({ forceOpen, onCloseForce, onOpenLegal }: CookieBannerProps) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (!saved) {
        setVisible(true);
      }
    } catch {
      setVisible(true);
    }
  }, []);

  useEffect(() => {
    if (forceOpen) setVisible(true);
  }, [forceOpen]);

  const handleChoice = (choice: "all" | "essential") => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          preference: choice,
          updatedAt: new Date().toISOString(),
        }),
      );
    } catch {
      // ignore storage errors
    }
    setVisible(false);
    onCloseForce?.();
  };

  if (!visible) return null;

  return (
    <aside
      aria-label="Aviso de Cookies e Privacidade"
      className="fixed bottom-16 sm:bottom-4 left-4 right-4 sm:left-6 sm:right-auto sm:max-w-lg z-40 bg-[#121212] text-white border border-white/15 rounded-xl shadow-2xl p-4 sm:p-5"
    >
      <div className="flex items-start gap-3">
        <div className="h-9 w-9 rounded-lg bg-brand/15 text-brand flex items-center justify-center shrink-0 mt-0.5">
          <Cookie className="h-5 w-5" />
        </div>
        <div className="flex-1 text-xs leading-relaxed text-white/80">
          <p className="font-display text-sm uppercase text-white tracking-wide mb-1">
            Uso de Cookies e Privacidade
          </p>
          <p>
            Utilizamos cookies essenciais para o funcionamento do site e cookies de desempenho para
            medir campanhas (Google Ads). Consulte nossa{" "}
            <button
              type="button"
              onClick={() => onOpenLegal("privacidade")}
              className="text-brand underline hover:brightness-110 cursor-pointer"
            >
              Política de Privacidade
            </button>
            .
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => handleChoice("all")}
              className="bg-brand text-black font-display uppercase tracking-wider text-xs px-4 py-2 rounded-lg font-bold hover:brightness-110 transition cursor-pointer"
            >
              Aceitar Todos
            </button>
            <button
              type="button"
              onClick={() => handleChoice("essential")}
              className="bg-white/10 text-white font-display uppercase tracking-wider text-xs px-3.5 py-2 rounded-lg hover:bg-white/20 transition cursor-pointer"
            >
              Apenas Essenciais
            </button>
          </div>
        </div>
      </div>
    </aside>
  );
}
