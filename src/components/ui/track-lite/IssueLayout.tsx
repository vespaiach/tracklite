import { type ComponentProps, type ReactNode, useId, useLayoutEffect, useRef } from "react";
import { cx } from "./cx";
import { textButtonClass } from "./Button";

export function IssueLayout({ title, main, side }: { title: ReactNode; main: ReactNode; side: ReactNode }) {
  return (
    <div className="grid min-h-full grid-cols-1 font-sans lg:grid-cols-[minmax(0,1fr)_var(--spacing-panel)] lg:grid-rows-[auto_1fr]">
      <div className="row-start-2 min-w-0 max-w-[760px] px-4 pt-6 md:px-8 lg:col-start-1 lg:row-start-1 lg:pt-8">
        {title}
      </div>
      <aside
        aria-label="Issue fields"
        className="row-start-1 grid content-start gap-0.5 border-b border-line bg-canvas p-4 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:border-b-0 lg:border-l">
        {side}
      </aside>
      <div className="row-start-3 flex min-w-0 max-w-[760px] flex-col gap-8 px-4 pt-4 pb-6 md:px-8 lg:col-start-1 lg:row-start-2">
        {main}
      </div>
    </div>
  );
}

export function IssueSideFoot({ children }: { children: ReactNode }) {
  return (
    <div className="mt-3 flex flex-col items-start gap-6 border-t border-line pt-4 [&_time]:font-mono">
      {children}
    </div>
  );
}

export function IssueEmpty({
  children,
  action,
  onAction,
}: {
  children: ReactNode;
  action?: string;
  onAction?: () => void;
}) {
  return (
    <p className="m-0 font-sans text-ui text-ink-tertiary">
      {children}
      {action && (
        <>
          {" "}
          <button
            type="button"
            onClick={onAction}
            className={textButtonClass}>
            {action}
          </button>
        </>
      )}
    </p>
  );
}

export function IssueSection({
  title,
  action,
  children,
}: {
  title: string;
  action?: ReactNode;
  children: ReactNode;
}) {
  const headingId = useId();
  return (
    <section
      aria-labelledby={headingId}
      className="flex flex-col gap-3">
      <div className="flex min-h-7 items-center justify-between gap-2">
        <h2
          id={headingId}
          className="m-0 font-sans text-heading text-ink">
          {title}
        </h2>
        {action}
      </div>
      {children}
    </section>
  );
}

const titleType = "font-sans text-title-lg text-ink";

export function IssueTitle({ children }: { children: ReactNode }) {
  return <h1 className={cx("m-0", titleType)}>{children}</h1>;
}

export function IssueTitleInput({ className, ...rest }: ComponentProps<"textarea">) {
  const ref = useRef<HTMLTextAreaElement>(null);

  useLayoutEffect(() => {
    fitHeightToContent(ref.current);
  });

  useLayoutEffect(() => {
    const refit = () => fitHeightToContent(ref.current);
    window.addEventListener("resize", refit);
    return () => window.removeEventListener("resize", refit);
  }, []);

  return (
    <textarea
      rows={1}
      className={cx(
        titleType,
        "-mx-1.5 my-0 block w-[calc(100%+12px)] resize-none overflow-hidden rounded-sm border-0 bg-transparent px-1.5 py-0.5",
        "hover:bg-hover focus:bg-canvas focus:shadow-focus focus:outline-none aria-invalid:shadow-[0_0_0_1px_var(--color-danger)]",
        className,
      )}
      {...rest}
      ref={ref}
    />
  );
}

function fitHeightToContent(textarea: HTMLTextAreaElement | null) {
  if (!textarea) return;
  textarea.style.height = "auto";
  textarea.style.height = `${textarea.scrollHeight}px`;
}

export function Meta({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="grid min-h-8 grid-cols-[84px_minmax(0,1fr)] items-start gap-2 py-1">
      <div className="pt-1 font-sans text-caption text-ink-tertiary">{label}</div>
      <div className="flex min-w-0 flex-wrap gap-1 [&>.react-aria-Select]:min-w-0 [&>.react-aria-Select]:flex-1">
        {children}
      </div>
    </div>
  );
}

export function Prose({ className, ...rest }: ComponentProps<"div">) {
  return (
    <div
      className={cx("tl-prose", className)}
      {...rest}
    />
  );
}

export function Mention({ children, title }: { children: ReactNode; title?: string }) {
  return (
    <span
      className="tl-mention"
      title={title}>
      {children}
    </span>
  );
}

export function IssueLink({ children, href = "#" }: { children: ReactNode; href?: string }) {
  return (
    <a
      href={href}
      className="tl-issue-link">
      {children}
    </a>
  );
}

export type EditorProps = {
  value: string;
  mono?: boolean;
  invalid?: boolean;
  overlay?: ReactNode;
  onChange: (value: string) => void;
  placeholder?: string;
  tools?: ReactNode;
  submit?: ReactNode;
  textarea?: Omit<ComponentProps<"textarea">, "value" | "onChange" | "placeholder">;
};

export function Editor({
  value,
  mono,
  invalid,
  overlay,
  onChange,
  placeholder,
  tools,
  submit,
  textarea,
}: EditorProps) {
  return (
    <div className={cx("tl-editor", mono && "tl-editor--mono", invalid && "tl-editor--invalid")}>
      <div className="tl-editor__field">
        <textarea
          rows={3}
          {...textarea}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder={placeholder}
        />
        {overlay}
      </div>
      <div className="tl-editor__bar">
        <div className="tl-editor__tools">{tools}</div>
        <div className="tl-editor__submit">{submit}</div>
      </div>
    </div>
  );
}

export function EditorNotice({ children }: { children: ReactNode }) {
  return (
    <div
      role="alert"
      className="tl-editor__notice">
      {children}
    </div>
  );
}

export function EditorTool({
  label,
  children,
  onClick,
}: {
  label: string;
  children: ReactNode;
  onClick?: () => void;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      onClick={onClick}
      className="tl-editor-tool">
      {children}
    </button>
  );
}

export function Feed({ children }: { children: ReactNode }) {
  return <div className="tl-feed">{children}</div>;
}

export function FeedItem({ mark, children }: { mark?: ReactNode; children: ReactNode }) {
  return (
    <div className="tl-feed-item">
      <span className="tl-feed-item__mark">{mark ?? <span className="tl-feed-item__dot" />}</span>
      {children}
    </div>
  );
}

export function FeedLine({ children }: { children: ReactNode }) {
  return <div className="tl-feed-line">{children}</div>;
}

export function FeedTime({ children, className }: { children: ReactNode; className?: string }) {
  return <span className={cx("tl-feed-time", className)}>{children}</span>;
}

export type CommentProps = {
  id?: string;
  highlighted?: boolean;
  avatar: ReactNode;
  author: string;
  time: ReactNode;
  edited?: ReactNode;
  actions?: ReactNode;
  children: ReactNode;
};

export function Comment({ id, highlighted, avatar, author, time, edited, actions, children }: CommentProps) {
  return (
    <article
      id={id}
      className={cx("tl-comment", highlighted && "tl-comment--highlighted")}>
      <div className="tl-comment__head">
        {avatar}
        <b>{author}</b>
        <FeedTime>{time}</FeedTime>
        {edited && <span className="tl-comment__edited">{edited}</span>}
        {actions && <span className="tl-comment__actions">{actions}</span>}
      </div>
      {children}
    </article>
  );
}

export function CommentList({ children }: { children: ReactNode }) {
  return <div className="tl-comments">{children}</div>;
}