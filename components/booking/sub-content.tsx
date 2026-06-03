import { cn } from "@/lib/utils";
import { Label } from "../ui/label";

export function FieldLabel({ children }: { children: React.ReactNode }) {
  return (
    <Label className="text-[11px] font-semibold uppercase tracking-widest text-zinc-500">
      {children}
    </Label>
  );
}

export function StepTabs({
  step,
}: {
  step: number;
}) {
  const tabs = ["Informations", "Configuration", "Disponibilités"];
  return (
    <div className="flex gap-1 rounded-xl border border-zinc-800 bg-[#0a0a12] p-1 mb-6">
      {tabs.map((label, i) => {
        const n = i + 1;
        const isActive = step === n;
        const isDone = step > n;
        return (
          <div
            key={n}
            className={cn(
              "flex-1 rounded-[9px] px-3 py-2 text-center text-xs font-semibold tracking-wide transition-all select-none",
              isActive &&
                "bg-[#13131e] text-white shadow border border-zinc-800",
              isDone && "text-emerald-500",
              !isActive && !isDone && "text-zinc-600"
            )}
          >
            {label}
          </div>
        );
      })}
    </div>
  );
}