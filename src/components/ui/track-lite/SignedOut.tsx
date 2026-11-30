import { CircleAlert, Mail } from "lucide-react";
import type { ComponentProps, ReactNode } from "react";
import { Link } from "../../leave-guard";
import { buttonClass, type ButtonTone } from "./Button";
import { cx } from "./cx";
import { Logo } from "./Logo";

export function SignedOutLayout({ children }: { children: ReactNode }) {
  return (
    <div className="grid min-h-screen place-items-center bg-sidebar px-4 py-10 font-sans text-ink">
      <div className="grid w-full max-w-[400px] gap-6">
        <header className="flex justify-center">
          <Logo size="signed-out" />
        </header>
        <main className="grid gap-5 rounded-lg border border-line bg-raised p-6 shadow-card sm:p-8">
          {children}
        </main>
      </div>
    </div>
  );
}

export function SignedOutForm(props: ComponentProps<"form">) {
  return (
    <form
      noValidate
      className="grid gap-5"
      {...props}
    />
  );
}

export function SignedOutHeading({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <div className="grid gap-1.5">
      <h1 className="m-0 font-sans text-title text-ink">{title}</h1>
      {children && <p className="m-0 text-ui text-ink-secondary">{children}</p>}
    </div>
  );
}

export function SignedOutFields({ children }: { children: ReactNode }) {
  return <div className="grid gap-4">{children}</div>;
}

export function SignedOutFormError({ children }: { children: ReactNode }) {
  return (
    <div
      role="alert"
      className="flex items-start gap-2 rounded-sm border border-danger/30 bg-danger-soft px-3 py-2 text-ui text-danger">
      <CircleAlert
        aria-hidden="true"
        className="mt-0.5 size-4 shrink-0"
      />
      <span>{children}</span>
    </div>
  );
}

export function SignedOutStatus({ children }: { children: ReactNode }) {
  return (
    <div
      role="status"
      className="flex items-start gap-2 rounded-sm bg-accent-soft px-3 py-2 text-ui text-ink">
      <Mail
        aria-hidden="true"
        className="mt-0.5 size-4 shrink-0 text-accent-text"
      />
      <span>{children}</span>
    </div>
  );
}

export function SignedOutMessage({
  title,
  text,
  children,
}: {
  title?: string;
  text?: string;
  children?: ReactNode;
}) {
  return (
    <>
      {title ? (
        <SignedOutHeading title={title}>{text}</SignedOutHeading>
      ) : (
        text && <p className="m-0 text-ui text-ink">{text}</p>
      )}
      {children}
    </>
  );
}

export function SignedOutValue({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="grid gap-1.5">
      <span className="text-caption font-medium text-ink-secondary">{label}</span>
      <p className="m-0 text-ui text-ink">{children}</p>
    </div>
  );
}

export function SignedOutLink({
  href,
  caption,
  children,
}: {
  href: string;
  caption?: boolean;
  children: ReactNode;
}) {
  const link = (
    <Link
      href={href}
      className={cx(
        "rounded-xs text-link no-underline hover:underline focus-visible:shadow-focus focus-visible:outline-none",
        caption && "text-caption",
      )}>
      {children}
    </Link>
  );
  if (caption) return link;
  return <p className="m-0 text-center text-ui">{link}</p>;
}

export function SignedOutButtonLink({
  href,
  tone = "secondary",
  children,
}: {
  href: string;
  tone?: ButtonTone;
  children: ReactNode;
}) {
  return (
    <Link
      href={href}
      className={buttonClass({ tone, size: "lg", block: true })}>
      {children}
    </Link>
  );
}