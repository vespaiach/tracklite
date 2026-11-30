import { type ComponentProps, type ReactNode, useEffect, useId, useRef } from "react";
import { FocusScope } from "react-aria";
import { cx } from "./cx";

export type DialogBackdropProps = { onClose?: () => void; top?: boolean; children: ReactNode };

export function DialogBackdrop({ onClose, top, children }: DialogBackdropProps) {
  const backdrop = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const element = backdrop.current;
    if (!onClose || !element) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    const onMouseDown = (event: MouseEvent) => {
      if (event.target === element) onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    element.addEventListener("mousedown", onMouseDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      element.removeEventListener("mousedown", onMouseDown);
    };
  }, [onClose]);
  return (
    <div
      ref={backdrop}
      className={cx(
        "fixed inset-0 z-50 grid justify-items-center overflow-y-auto bg-scrim p-4 font-sans text-ui text-ink",
        top ? "items-start pt-[10vh]" : "items-center",
      )}>
      <FocusScope
        contain
        restoreFocus
        autoFocus>
        {children}
      </FocusScope>
    </div>
  );
}

const panel = "relative w-full rounded-lg border border-line bg-raised shadow-modal";

const foot = "flex items-center gap-2 border-t border-line px-5 py-3";

export type DialogProps = {
  open: boolean;
  onClose: () => void;
  title: string;
  children?: ReactNode;
  actions?: ReactNode;
  role?: "dialog" | "alertdialog";
};

export function Dialog({ open, onClose, title, children, actions, role = "dialog" }: DialogProps) {
  const titleId = useId();
  if (!open) return null;
  const semantics = { role, "aria-modal": true, "aria-labelledby": titleId };
  return (
    <DialogBackdrop onClose={onClose}>
      <div
        {...semantics}
        className={cx(panel, "max-w-[440px]")}>
        <div className="grid gap-1.5 p-5">
          <h2
            id={titleId}
            className="m-0 font-sans text-heading text-ink">
            {title}
          </h2>
          {children && <div className="grid gap-4 text-ui text-ink-secondary">{children}</div>}
        </div>
        {actions && <div className={cx(foot, "justify-end")}>{actions}</div>}
      </div>
    </DialogBackdrop>
  );
}

export type AppDialogProps = {
  open: boolean;
  onClose: () => void;
  head?: ReactNode;
  children: ReactNode;
  foot?: ReactNode;
  label: string;
};

export function AppDialog({ open, onClose, head, children, foot: footer, label }: AppDialogProps) {
  if (!open) return null;
  return (
    <DialogBackdrop
      top
      onClose={onClose}>
      <div
        role="dialog"
        aria-modal="true"
        aria-label={label}
        className={cx(panel, "max-w-[640px]")}>
        {head && (
          <div className="flex items-center gap-2 border-b border-line px-5 py-3 text-caption text-ink-tertiary [&_b]:font-medium [&_b]:text-ink">
            {head}
          </div>
        )}
        <div className="grid gap-3 px-5 py-4">{children}</div>
        {footer && (
          <div className={cx(foot, "[&>.react-aria-Select]:mr-auto [&>.react-aria-Select]:min-w-0")}>
            {footer}
          </div>
        )}
      </div>
    </DialogBackdrop>
  );
}

export function TitleInput({ className, ...rest }: ComponentProps<"input">) {
  return (
    <input
      className={cx(
        "m-0 w-full border-0 bg-transparent p-0 font-sans text-title text-ink outline-none placeholder:text-ink-faint",
        className,
      )}
      {...rest}
    />
  );
}