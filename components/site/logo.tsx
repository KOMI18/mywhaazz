import Link from "next/link";
import { cn } from "@/lib/utils";

export function LogoMark({ className, inverted }: { className?: string; inverted?: boolean }) {
  return (
    <svg viewBox="0 0 32 32" className={cn("size-8 shrink-0", className)} aria-hidden="true">
      <path d="M9 2h14a7 7 0 0 1 7 7v11a7 7 0 0 1-7 7H11l-7.2 3.7A1.2 1.2 0 0 1 2 29.6V9a7 7 0 0 1 7-7Z" className={inverted ? "fill-paper" : "fill-forest"} />
      <path d="M18.2 6.500 9.500 16.300h5.700l-1.500 6.700 8.800-9.900h-5.700z" className={inverted ? "fill-forest" : "fill-mango"} />
    </svg>
  );
}

export function Logo({ inverted }: { inverted?: boolean }) {
  return (
    <Link href="/" className={cn("inline-flex items-center gap-2.5 rounded-md font-display text-xl font-bold tracking-tight outline-offset-4", inverted ? "text-paper" : "text-ink")}>
      <LogoMark inverted={inverted} />
      Whaazz
    </Link>
  );
}
