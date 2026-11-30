import { ChevronDown, ChevronRight, ChevronsUpDown, Plus } from "lucide-react";
import {
  type ComponentProps,
  type CSSProperties,
  createContext,
  type ReactNode,
  type Ref,
  use,
  useState,
} from "react";
import {
  Button as AriaButton,
  Menu as AriaMenu,
  MenuItem as AriaMenuItem,
  Autocomplete,
  Input,
  type Key,
  ListBox,
  ListBoxItem,
  MenuTrigger,
  Popover,
  SearchField,
  Select,
  type Selection,
  Separator,
  SubmenuTrigger,
  useFilter,
} from "react-aria-components";
import { cx } from "./cx";
import { Avatar } from "./Avatar";
import { buttonClass } from "./Button";

export const popClass =
  "box-border min-w-[220px] rounded-md border border-line bg-raised p-1 font-sans text-ui text-ink shadow-modal outline-none";

function itemClass(danger?: boolean) {
  return cx(
    "m-0 flex h-control w-full cursor-pointer items-center gap-2 rounded-xs border-0 bg-transparent px-2",
    "text-left font-sans text-ui whitespace-nowrap outline-none",
    "hover:bg-hover data-focused:bg-hover data-open:bg-hover",
    "data-disabled:cursor-default data-disabled:opacity-45 data-disabled:hover:bg-transparent",
    danger ? "text-danger" : "text-ink-body data-focused:text-ink aria-selected:text-ink",
  );
}

const listClass = "outline-none";

const searchClass = "-mx-1 -mt-1 mb-1 flex h-9 items-center border-b border-line px-3";

const searchInputClass =
  "m-0 min-w-0 flex-1 border-0 bg-transparent p-0 font-sans text-ui text-ink outline-none placeholder:text-ink-faint";

type PickLook = { empty?: boolean; multi?: boolean; still?: boolean };

function pickClass({ empty, multi, still }: PickLook = {}) {
  return cx(
    "m-0 flex w-full rounded-sm border-0 bg-transparent px-2 text-left font-sans text-ui outline-none focus-visible:shadow-focus",
    multi ? "min-h-control items-start gap-1 py-1" : "h-control items-center gap-2",
    still ? "cursor-default" : "cursor-pointer hover:bg-hover aria-expanded:bg-hover",
    empty ? "text-ink-tertiary" : "text-ink",
  );
}

function Pop({ className, ...rest }: ComponentProps<"div">) {
  return (
    <div
      role="listbox"
      className={cx(popClass, className)}
      {...rest}
    />
  );
}

function Check() {
  return (
    <span
      aria-hidden="true"
      className="ml-auto text-caption text-accent-text">
      ✓
    </span>
  );
}

const railTriggerClass = cx(
  "m-0 flex h-control-lg w-full min-w-0 cursor-pointer items-center gap-2 rounded-sm border-0 bg-transparent px-2",
  "text-left font-sans text-ui font-medium text-ink outline-none hover:bg-hover aria-expanded:bg-hover focus-visible:shadow-focus",
);

export type MenuProps = {
  label: string;
  icon?: ReactNode;
  text?: ReactNode;
  variant?: "ghost" | "secondary" | "rail";
  selectedKey?: Key;
  onAction: (key: Key) => void;
  children: ReactNode;
  id?: string;
  "aria-describedby"?: string;
  ref?: Ref<HTMLButtonElement>;
};

const MenuActionContext = createContext<(key: Key) => void>(() => {});

export function Menu({
  label,
  icon,
  text,
  variant = "ghost",
  selectedKey,
  onAction,
  children,
  id,
  "aria-describedby": describedBy,
  ref,
}: MenuProps) {
  const rail = variant === "rail";
  return (
    <MenuActionContext value={onAction}>
      <MenuTrigger>
        <AriaButton
          ref={ref}
          id={id}
          aria-label={label}
          aria-describedby={describedBy}
          className={
            rail ? railTriggerClass : buttonClass({ tone: variant, size: "sm", icon: text === undefined })
          }>
          {text ?? icon}
          {rail && (
            <ChevronsUpDown
              aria-hidden="true"
              className="ml-auto size-3.5 shrink-0 text-ink-tertiary"
            />
          )}
        </AriaButton>
        <Popover
          placement={rail ? "top" : "bottom end"}
          className={rail ? "w-(--trigger-width)" : undefined}>
          <AriaMenu
            aria-label={label}
            className={cx(popClass, rail && "min-w-0")}
            {...(selectedKey === undefined
              ? { onAction }
              : {
                  selectionMode: "single",
                  disallowEmptySelection: true,
                  selectedKeys: [selectedKey],
                  onSelectionChange: (keys: Selection) => {
                    if (keys !== "all") for (const key of keys) onAction(key);
                  },
                })}>
            {children}
          </AriaMenu>
        </Popover>
      </MenuTrigger>
    </MenuActionContext>
  );
}

export type MenuItemProps = {
  id: string;
  danger?: boolean;
  icon?: ReactNode;
  checked?: boolean;
  disabled?: boolean;
  children: string;
};

export function MenuItem({ id, danger, icon, checked, disabled, children }: MenuItemProps) {
  return (
    <AriaMenuItem
      id={id}
      textValue={children}
      isDisabled={disabled}
      className={itemClass(danger)}>
      {({ isSelected }) => (
        <>
          {icon && (
            <span
              aria-hidden="true"
              className={cx("flex shrink-0", !danger && "text-ink-tertiary")}>
              {icon}
            </span>
          )}
          {children}
          {(isSelected || checked) && <Check />}
        </>
      )}
    </AriaMenuItem>
  );
}

const phoneWidth = 480;

export function MenuSubmenu({ label, children }: { label: string; children: ReactNode }) {
  const onAction = use(MenuActionContext);
  return (
    <SubmenuTrigger>
      <AriaMenuItem
        textValue={label}
        className={itemClass()}>
        {label}
        <span
          aria-hidden="true"
          className="ml-auto flex text-ink-tertiary">
          <ChevronRight size={14} />
        </span>
      </AriaMenuItem>
      <Popover placement={window.innerWidth < phoneWidth ? "bottom end" : "end top"}>
        <AriaMenu
          aria-label={label}
          className={popClass}
          onAction={(key) => onAction(key)}>
          {children}
        </AriaMenu>
      </Popover>
    </SubmenuTrigger>
  );
}

export function MenuSep() {
  return <Separator className="-mx-1 my-1 h-px border-0 bg-line" />;
}

export type PickerSearch = {
  label: string;
  placeholder?: string;
  filter?: (textValue: string, input: string) => boolean;
};

export type PickerProps = {
  label: string;
  selectedKey: Key;
  value: ReactNode;
  empty?: boolean;
  onChange: (key: Key) => void;
  search?: PickerSearch;
  emptyNote?: ReactNode;
  children: ReactNode;
  "aria-describedby"?: string;
};

export function Picker({
  label,
  selectedKey,
  value,
  empty,
  onChange,
  search,
  emptyNote,
  children,
  "aria-describedby": describedBy,
}: PickerProps) {
  const { contains } = useFilter({ sensitivity: "base" });
  const list = (
    <ListBox
      aria-label={label}
      className={listClass}>
      {children}
    </ListBox>
  );
  return (
    <Select
      aria-label={label}
      aria-describedby={describedBy}
      value={selectedKey}
      allowsEmptyCollection={emptyNote !== undefined}
      onChange={(key) => {
        if (key !== null) onChange(key);
      }}>
      <AriaButton className={pickClass({ empty })}>
        {value}
        <PickCaret />
      </AriaButton>
      <Popover
        placement="bottom start"
        className={popClass}>
        {search ? (
          <Autocomplete filter={search.filter ?? contains}>
            <SearchField
              aria-label={search.label}
              autoFocus
              className={searchClass}>
              <Input
                placeholder={search.placeholder}
                className={searchInputClass}
              />
            </SearchField>
            {list}
          </Autocomplete>
        ) : (
          list
        )}
        <PopNote>{emptyNote}</PopNote>
      </Popover>
    </Select>
  );
}

export function PickerItem({ id, textValue, children }: { id: Key; textValue: string; children: ReactNode }) {
  return (
    <ListBoxItem
      id={id}
      textValue={textValue}
      className={itemClass()}>
      {({ isSelected }) => (
        <>
          {children}
          {isSelected && <Check />}
        </>
      )}
    </ListBoxItem>
  );
}

function PickCaret() {
  return (
    <span
      aria-hidden="true"
      className="ml-auto flex h-5 flex-none items-center text-ink-tertiary">
      <ChevronDown size={12} />
    </span>
  );
}

function PopNote({ children }: { children: ReactNode }) {
  return children && <p className="m-0 px-2 py-1.5 text-caption text-ink-tertiary">{children}</p>;
}

export function PickValue({ children }: { children: ReactNode }) {
  return <div className={pickClass({ still: true })}>{children}</div>;
}

export type MultiPickerProps = {
  label: string;
  selectedKeys: Key[];
  value: ReactNode;
  empty?: boolean;
  onToggle: (key: Key) => void;
  search: PickerSearch;
  createText?: (input: string) => string | undefined;
  onCreate?: (input: string) => void;
  emptyNote?: ReactNode;
  variant?: "pick" | "secondary";
  children: ReactNode;
  "aria-describedby"?: string;
};

const createKey = "_create";

export function MultiPicker({
  label,
  selectedKeys,
  value,
  empty,
  onToggle,
  search,
  createText,
  onCreate,
  emptyNote,
  variant = "pick",
  children,
  "aria-describedby": describedBy,
}: MultiPickerProps) {
  const { contains } = useFilter({ sensitivity: "base" });
  const [input, setInput] = useState("");
  const create = createText?.(input);
  return (
    <Select
      aria-label={label}
      aria-describedby={describedBy}
      selectionMode="multiple"
      value={selectedKeys}
      allowsEmptyCollection={emptyNote !== undefined}
      onOpenChange={(open) => {
        if (!open) setInput("");
      }}
      onChange={(keys) => {
        const added = keys.find((key) => !selectedKeys.includes(key));
        if (added === createKey) onCreate?.(input);
        else {
          const toggled = added ?? selectedKeys.find((key) => !keys.includes(key));
          if (toggled !== undefined) onToggle(toggled);
        }
      }}>
      {variant === "secondary" ? (
        <AriaButton
          className={buttonClass(
            { size: "sm" },
            "max-w-[300px] [&>:last-child]:min-w-0 [&>:last-child]:truncate",
          )}>
          {value}
        </AriaButton>
      ) : (
        <AriaButton className={pickClass({ empty, multi: true })}>
          <span className="flex min-h-5 min-w-0 flex-1 flex-wrap items-center gap-1">{value}</span>
          <PickCaret />
        </AriaButton>
      )}
      <Popover
        placement="bottom start"
        className={popClass}>
        <Autocomplete
          filter={(text, typed) => text === typed || (search.filter ?? contains)(text, typed)}
          inputValue={input}
          onInputChange={setInput}>
          <SearchField
            aria-label={search.label}
            autoFocus
            className={searchClass}>
            <Input
              placeholder={search.placeholder}
              className={searchInputClass}
            />
          </SearchField>
          <ListBox
            aria-label={label}
            className={listClass}>
            {children}
            {create && (
              <ListBoxItem
                id={createKey}
                textValue={input}
                aria-label={create}
                className={itemClass()}>
                <Plus
                  aria-hidden="true"
                  size={12}
                />
                {create}
              </ListBoxItem>
            )}
          </ListBox>
        </Autocomplete>
        <PopNote>{emptyNote}</PopNote>
      </Popover>
    </Select>
  );
}

export type MentionOption = { username: string; fullName: string; initials: string };

export type MentionListProps = {
  id: string;
  members: MentionOption[];
  active: number;
  empty: string;
  onChoose: (username: string) => void;
  style?: CSSProperties;
};

export function MentionList({ id, members, active, empty, onChoose, style }: MentionListProps) {
  return (
    <Pop
      id={id}
      aria-label="Mention a member"
      className="absolute z-5 w-[260px]"
      style={style}>
      {members.map((member, index) => (
        <button
          key={member.username}
          type="button"
          role="option"
          id={`${id}-${member.username}`}
          data-key={member.username}
          tabIndex={-1}
          aria-selected={index === active}
          onMouseDown={(event) => event.preventDefault()}
          onClick={() => onChoose(member.username)}
          className={cx(itemClass(), "aria-selected:bg-hover")}>
          <Avatar member={member} />
          {member.fullName}
          <span className="ml-auto font-mono text-micro font-normal text-ink-tertiary">
            {member.username}
          </span>
        </button>
      ))}
      {members.length === 0 && (
        <div
          role="status"
          className="flex h-control items-center px-2 whitespace-nowrap text-ink-tertiary">
          {empty}
        </div>
      )}
    </Pop>
  );
}