import { cleanup, fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { useState } from "react";
import { afterEach, expect, it } from "vitest";
import { FilterPicker } from "./CommandMenu";
import { PickerItem } from "./Pop";

afterEach(cleanup);

const statusNames: Record<string, string> = { in_progress: "In Progress", in_review: "In Review" };

function StatusFilter() {
  const [chosen, setChosen] = useState<string[]>([]);
  return (
    <FilterPicker
      field="Status"
      values={chosen.map((key) => statusNames[key])}
      selectedKeys={chosen}
      onToggle={(key) =>
        setChosen((keys) =>
          keys.includes(String(key)) ? keys.filter((each) => each !== key) : [...keys, String(key)],
        )
      }
      onClear={() => setChosen([])}>
      {Object.entries(statusNames).map(([key, name]) => (
        <PickerItem
          key={key}
          id={key}
          textValue={name}>
          {name}
        </PickerItem>
      ))}
    </FilterPicker>
  );
}

function withoutHiddenSelect(element: HTMLElement) {
  const copy = element.cloneNode(true) as HTMLElement;
  for (const select of copy.querySelectorAll("select")) select.remove();
  return copy;
}

function ruleText() {
  return withoutHiddenSelect(screen.getByRole("group", { name: "Status filter", hidden: true })).textContent;
}

function trigger() {
  return screen.getByRole("button", { name: /^Status/, hidden: true });
}

it("with values it becomes a rule reading “is” or “is any of”, and its clear button clears it", async () => {
  render(<StatusFilter />);
  fireEvent.click(trigger());
  fireEvent.click(within(await screen.findByRole("listbox")).getByRole("option", { name: "In Progress" }));
  expect(ruleText()).toBe("StatusisIn Progress");

  fireEvent.click(within(screen.getByRole("listbox")).getByRole("option", { name: "In Review" }));
  expect(ruleText()).toBe("Statusis any ofIn Progress, In Review");

  fireEvent.keyDown(screen.getByRole("listbox"), { key: "Escape" });
  await waitFor(() => expect(screen.queryByRole("listbox")).toBeNull());
  fireEvent.click(screen.getByRole("button", { name: "Clear status filter" }));
  expect(ruleText()).toBe("Status");
});