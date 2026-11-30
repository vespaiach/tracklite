import { TriangleAlert } from "lucide-react";
import type { ReactNode } from "react";
import { LogoMark } from "./Logo";

export function CrashState({ title, children }: { title: string; children: ReactNode }) {
  return (
    <main className="grid min-h-screen place-items-center bg-sidebar px-4 py-10 font-sans text-ink">
      <div className="grid w-full max-w-[440px] justify-items-center gap-4 text-center">
        <LogoMark className="size-8" />
        <span className="grid size-12 place-items-center rounded-full bg-danger-soft text-danger">
          <TriangleAlert
            aria-hidden="true"
            className="size-6"
          />
        </span>
        <h1 className="m-0 font-sans text-title text-ink">{title}</h1>
        {children}
      </div>
    </main>
  );
}

export function Countdown({ label, left, total }: { label: string; left: number; total: number }) {
  return (
    <div className="grid w-full gap-2">
      <p className="m-0 text-ui font-medium">{label}</p>
      <div
        aria-hidden="true"
        className="h-1 w-full overflow-hidden rounded-full bg-hover">
        <div
          className="h-full rounded-full bg-accent transition-[width] duration-1000 ease-linear motion-reduce:transition-none"
          style={{ width: `${(left / total) * 100}%` }}
        />
      </div>
    </div>
  );
}

export function CrashNote({ children }: { children: ReactNode }) {
  return <p className="m-0 text-ui text-ink-secondary">{children}</p>;
}