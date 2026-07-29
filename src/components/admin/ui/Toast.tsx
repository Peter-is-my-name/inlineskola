"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import { Check, AlertCircle, X } from "lucide-react";
import { cn } from "@/lib/utils";

/*
  Krátke potvrdenia akcií („Uloženo", „Publikováno").

  Zámerne strieda len dva tóny — úspech a chyba. Viac druhov by nútilo
  používateľa rozlišovať odtiene, čo pri nástroji na obsah nie je potrebné.
  Hlásenie má `role="status"`, takže ho prečíta aj odčítavač obrazovky.
*/
type Tone = "success" | "error";
type Toast = { id: number; tone: Tone; message: string };

const ToastContext = createContext<{
  show: (message: string, tone?: Tone) => void;
} | null>(null);

export function useToast() {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error("useToast musí byť vnútri <ToastProvider>");
  return ctx;
}

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([]);

  const show = useCallback((message: string, tone: Tone = "success") => {
    setToasts((prev) => [...prev, { id: Date.now() + Math.random(), tone, message }]);
  }, []);

  return (
    <ToastContext.Provider value={{ show }}>
      {children}
      <div
        role="status"
        aria-live="polite"
        className="pointer-events-none fixed bottom-5 right-5 z-50 flex flex-col items-end gap-2"
      >
        {toasts.map((t) => (
          <ToastItem
            key={t.id}
            toast={t}
            onDone={() =>
              setToasts((prev) => prev.filter((x) => x.id !== t.id))
            }
          />
        ))}
      </div>
    </ToastContext.Provider>
  );
}

function ToastItem({ toast, onDone }: { toast: Toast; onDone: () => void }) {
  useEffect(() => {
    const timer = setTimeout(onDone, 4000);
    return () => clearTimeout(timer);
  }, [onDone]);

  const jeUspech = toast.tone === "success";

  return (
    <div
      className={cn(
        "pointer-events-auto flex items-center gap-2.5 rounded-[10px] border-[1.5px] px-4 py-2.5 text-[14px] font-semibold shadow-[0_14px_30px_-16px_rgba(0,0,0,0.5)]",
        "motion-safe:animate-[toast-in_180ms_ease-out]",
        jeUspech
          ? "border-foreground bg-cta-green text-foreground"
          : "border-cat-pink bg-white text-cat-pink",
      )}
    >
      {jeUspech ? (
        <Check className="size-4 shrink-0" strokeWidth={2.5} />
      ) : (
        <AlertCircle className="size-4 shrink-0" />
      )}
      {toast.message}
      <button
        type="button"
        onClick={onDone}
        aria-label="Zavřít"
        className="ml-1 opacity-50 transition-opacity hover:opacity-100"
      >
        <X className="size-3.5" />
      </button>
    </div>
  );
}
