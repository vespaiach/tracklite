import { type ComponentProps, type ReactNode, useId } from "react";
import { cx } from "./cx";
import { FieldError } from "./Field";
import { Avatar, type AvatarMember } from "./Avatar";

export function SettingsLayout({
  children,
  wide,
  medium,
  compact,
}: {
  children: ReactNode;
  wide?: boolean;
  medium?: boolean;
  compact?: boolean;
}) {
  return (
    <main
      className={cx(
        "tl-settings",
        wide && "tl-settings--wide",
        medium && "tl-settings--medium",
        compact && "tl-settings--compact",
      )}>
      {children}
    </main>
  );
}

export function SettingsSection({
  title,
  count,
  status,
  action,
  ruled,
  children,
}: {
  title: string;
  count?: number;
  status?: ReactNode;
  action?: ReactNode;
  ruled?: boolean;
  children: ReactNode;
}) {
  const titleId = useId();
  return (
    <section
      aria-labelledby={titleId}
      className={cx("tl-settings__section", ruled && "tl-settings__section--ruled")}>
      <div className="tl-settings__section-head">
        <h2
          id={titleId}
          className="tl-settings__title">
          {title}
          {count != null && <span className="tl-settings__count">{count}</span>}
        </h2>
        {status}
        {action && <div className="tl-settings__section-action">{action}</div>}
      </div>
      {children}
    </section>
  );
}

export function SettingsGrid({ children }: { children: ReactNode }) {
  return <div className="tl-settings__grid">{children}</div>;
}

export function SettingsInline({ children }: { children: ReactNode }) {
  return <div className="tl-settings__inline">{children}</div>;
}

export function SettingsEmpty({
  children,
  action,
  onAction,
}: {
  children: ReactNode;
  action?: string;
  onAction?: () => void;
}) {
  return (
    <p className="tl-settings__empty">
      {children}
      {action && (
        <>
          {" "}
          <button
            type="button"
            onClick={onAction}
            className="tl-settings__empty-action">
            {action}
          </button>
        </>
      )}
    </p>
  );
}

export function SettingsList({ label, children }: { label: string; children: ReactNode }) {
  return (
    <ul
      aria-label={label}
      className="tl-settings__list">
      {children}
    </ul>
  );
}

export function SettingsRow({ children }: { children: ReactNode }) {
  return <li className="tl-settings__row">{children}</li>;
}

export function SettingsCell({ children }: { children: ReactNode }) {
  return <span className="tl-settings__cell">{children}</span>;
}

export function SettingsRowActions({ children }: { children: ReactNode }) {
  return <span className="tl-settings__row-actions">{children}</span>;
}

export function SettingsIdentity({ member, name }: { member: AvatarMember; name: string }) {
  return (
    <div className="tl-settings__identity">
      <Avatar
        member={member}
        size={28}
      />
      <span className="tl-settings__name">{name}</span>
    </div>
  );
}

export type SettingsFormProps = Omit<ComponentProps<"form">, "title"> & { title?: string };

export function SettingsForm({ title, children, className, ...rest }: SettingsFormProps) {
  const titleId = useId();
  return (
    <form
      noValidate
      aria-labelledby={title ? titleId : undefined}
      className={cx("tl-settings__form", title && "tl-settings__form--section", className)}
      {...rest}>
      {title && (
        <h2
          id={titleId}
          className="tl-settings__title">
          {title}
        </h2>
      )}
      {children}
    </form>
  );
}

export function SettingsActions({ children }: { children: ReactNode }) {
  return <div className="tl-settings__actions">{children}</div>;
}

export function FactList({
  children,
  note,
  split,
  stacked,
}: {
  children: ReactNode;
  note?: ReactNode;
  split?: boolean;
  stacked?: boolean;
}) {
  return (
    <div>
      <dl className={cx("tl-facts", split && "tl-facts--split", stacked && "tl-facts--stacked")}>
        {children}
      </dl>
      {note && <p className="tl-facts__note">{note}</p>}
    </div>
  );
}

export function Fact({ label, mono, children }: { label: string; mono?: boolean; children: ReactNode }) {
  return (
    <div className="tl-fact">
      <dt className="tl-fact__label">{label}</dt>
      <dd className={cx("tl-fact__value", mono && "tl-fact__value--mono")}>{children}</dd>
    </div>
  );
}

export function FormStatus({ children }: { children: ReactNode }) {
  return (
    <p
      role="status"
      className="tl-form-status">
      {children}
    </p>
  );
}

export function WarningNote({ children }: { children: ReactNode }) {
  return (
    <p
      role="status"
      className="tl-warning tl-warning--note">
      {children}
    </p>
  );
}

export function FormError({ children }: { children: ReactNode }) {
  return (
    <div
      role="alert"
      className="tl-form-error">
      <FieldError>{children}</FieldError>
    </div>
  );
}