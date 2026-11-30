import { ChevronDown, CircleAlert, Eye, EyeOff } from "lucide-react";
import { type ComponentProps, type ReactNode, useId, useState } from "react";
import { cx } from "./cx";

const control = cx(
  "m-0 block w-full rounded-sm border font-sans text-ui text-ink placeholder:text-ink-faint",
  "focus:border-accent focus:ring-1 focus:ring-accent focus:outline-none",
  "aria-invalid:border-danger aria-invalid:ring-1 aria-invalid:ring-danger",
  "disabled:cursor-not-allowed disabled:border-line disabled:bg-hover disabled:text-ink-faint",
);

export type InputProps = ComponentProps<"input"> & { icon?: ReactNode };

export function Input({ className, icon, ...rest }: InputProps) {
  const input = (
    <input
      className={cx(
        control,
        "h-input",
        icon ? "border-line bg-subtle pr-2.5 pl-8" : "border-line-strong bg-raised px-2.5",
        !icon && className,
      )}
      {...rest}
    />
  );
  if (!icon) return input;
  return (
    <span className={cx("relative block", className)}>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-2 left-2.5 flex text-ink-tertiary">
        {icon}
      </span>
      {input}
    </span>
  );
}

export function Textarea({ className, ...rest }: ComponentProps<"textarea">) {
  return (
    <textarea
      className={cx(control, "resize-y border-line-strong bg-raised px-2.5 py-2", className)}
      {...rest}
    />
  );
}

export function Select({ className, children, ...rest }: ComponentProps<"select">) {
  return (
    <span className={cx("relative block", className)}>
      <select
        className={cx(
          control,
          "h-input cursor-pointer appearance-none border-line-strong bg-raised pr-8 pl-2.5",
        )}
        {...rest}>
        {children}
      </select>
      <ChevronDown
        aria-hidden="true"
        className="pointer-events-none absolute top-2 right-2 size-4 text-ink-tertiary"
      />
    </span>
  );
}

export function PasswordInput({ className, ...rest }: Omit<ComponentProps<"input">, "type">) {
  const [shown, setShown] = useState(false);
  return (
    <span
      className={cx(
        "flex h-input items-center rounded-sm border border-line-strong bg-raised pr-1 pl-2.5",
        "focus-within:border-accent focus-within:ring-1 focus-within:ring-accent",
        "has-aria-invalid:border-danger has-aria-invalid:ring-1 has-aria-invalid:ring-danger",
        "has-disabled:border-line has-disabled:bg-hover",
        className,
      )}>
      <input
        type={shown ? "text" : "password"}
        className="m-0 h-full min-w-0 flex-1 border-0 bg-transparent p-0 font-sans text-ui text-ink outline-none placeholder:text-ink-faint disabled:cursor-not-allowed disabled:text-ink-faint"
        {...rest}
      />
      <button
        type="button"
        aria-label={shown ? "Hide password" : "Show password"}
        disabled={rest.disabled}
        onClick={() => setShown(!shown)}
        className={cx(
          "m-0 inline-flex size-control-sm cursor-pointer items-center justify-center rounded-xs border-0 p-0",
          "focus-visible:shadow-focus focus-visible:outline-none disabled:cursor-not-allowed disabled:text-ink-faint",
          shown ? "bg-hover text-ink-secondary" : "bg-transparent text-ink-tertiary hover:bg-hover",
        )}>
        {shown ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
      </button>
    </span>
  );
}

export function FieldHelp({ children, id }: { children: ReactNode; id?: string }) {
  return (
    <p
      id={id}
      className="m-0 text-caption text-ink-tertiary">
      {children}
    </p>
  );
}

export function FieldError({ children, id }: { children: ReactNode; id?: string }) {
  return (
    <p
      id={id}
      className="m-0 flex items-center gap-1 text-caption text-danger">
      <CircleAlert className="size-3.5 shrink-0" />
      {children}
    </p>
  );
}

export type FieldControlProps = { id: string; "aria-invalid"?: true; "aria-describedby"?: string };

export type FieldProps = {
  label: string;
  error?: string;
  help?: ReactNode;
  aside?: ReactNode;
  children: (props: FieldControlProps) => ReactNode;
  className?: string;
};

export function Field({ label, error, help, aside, children, className }: FieldProps) {
  const id = useId();
  const errorId = `${id}-err`;
  const helpId = `${id}-help`;
  const labelElement = (
    <label
      htmlFor={id}
      className="text-caption font-medium text-ink-secondary">
      {label}
    </label>
  );
  return (
    <div className={cx("grid gap-1.5", className)}>
      {aside ? (
        <div className="flex items-center justify-between">
          {labelElement}
          {aside}
        </div>
      ) : (
        labelElement
      )}
      {children(
        error
          ? { id, "aria-invalid": true, "aria-describedby": errorId }
          : help
            ? { id, "aria-describedby": helpId }
            : { id },
      )}
      {error ? (
        <FieldError id={errorId}>{error}</FieldError>
      ) : (
        help && <FieldHelp id={helpId}>{help}</FieldHelp>
      )}
    </div>
  );
}