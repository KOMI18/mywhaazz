import { Logo } from "@/components/site/logo";
import { Wax } from "@/components/site/wax";

export function AuthShell({ children, aside }: { children: React.ReactNode; aside: React.ReactNode }) {
  return (
    <div className="grid min-h-dvh bg-paper text-ink lg:grid-cols-[1fr_minmax(0,46%)]">
      <div className="flex flex-col px-5 py-6 sm:px-10">
        <Logo />
        <main className="mx-auto flex w-full max-w-md flex-1 flex-col justify-center py-10">{children}</main>
      </div>
      <aside className="relative hidden overflow-hidden bg-forest text-paper lg:block">
        <Wax id="wax-auth" className="absolute inset-0 size-full opacity-[0.08]" />
        <div className="relative flex h-full flex-col justify-end p-12 xl:p-16">{aside}</div>
      </aside>
    </div>
  );
}

export const asideTitle = "max-w-[14ch] font-display text-5xl font-bold leading-[1.03] tracking-[-0.035em] text-balance xl:text-6xl";
