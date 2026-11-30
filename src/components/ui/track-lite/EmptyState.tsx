import { CircleAlert, RefreshCw } from "lucide-react";
import type { ReactNode } from "react";
import { Button } from "./Button";

export type EmptyStateProps = {
  icon: ReactNode;
  title: string;
  heading?: "h1" | "h2";
  children?: ReactNode;
  actions?: ReactNode;
};

export function EmptyState({ icon, title, heading: Heading = "h2", children, actions }: EmptyStateProps) {
  return (
    <div className="grid justify-items-center gap-2 px-4 py-10 text-center font-sans">
      <span
        aria-hidden="true"
        className="mb-1 flex text-ink-faint [&_svg]:size-8">
        {icon}
      </span>
      <Heading className="m-0 font-sans text-heading text-ink">{title}</Heading>
      {children && <div className="mb-2 max-w-[320px] text-ui text-ink-secondary">{children}</div>}
      {actions && <div className="flex gap-2">{actions}</div>}
    </div>
  );
}

export function FailedState({ children, onRetry }: { children: ReactNode; onRetry: () => void }) {
  return (
    <div
      role="alert"
      className="grid justify-items-center gap-2 rounded-md border border-dashed border-line-strong px-4 py-6 text-center font-sans">
      <CircleAlert
        aria-hidden="true"
        className="size-6 text-danger"
      />
      <p className="m-0 text-ui font-medium text-ink">{children}</p>
      <Button
        size="sm"
        onClick={onRetry}>
        <RefreshCw
          aria-hidden="true"
          className="size-3.5"
        />
        Try again
      </Button>
    </div>
  );
}