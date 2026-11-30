import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { LinkTabs, Segmented, Tab, TabList, TabPanel, Tabs } from "./Segmented";

afterEach(cleanup);

it("Segmented checks the option matching the value and reports the chosen one", () => {
  const onChange = vi.fn();
  render(
    <Segmented
      name="view"
      options={[
        { value: "list", label: "List" },
        { value: "board", label: "Board" },
      ]}
      value="list"
      onChange={onChange}
    />,
  );
  expect((screen.getByLabelText("List") as HTMLInputElement).checked).toBe(true);
  expect((screen.getByLabelText("Board") as HTMLInputElement).checked).toBe(false);

  fireEvent.click(screen.getByLabelText("Board"));
  expect(onChange).toHaveBeenCalledWith("board");
});

it("LinkTabs marks the current tab with aria-current and shows each tab's icon hidden from screen readers", () => {
  render(
    <LinkTabs
      label="Project views"
      options={[
        { href: "/project/WEB", label: "Board", icon: <svg data-testid="board-icon" />, current: true },
        { href: "/project/WEB/list", label: "List", icon: <svg data-testid="list-icon" /> },
      ]}
    />,
  );
  expect(screen.getByRole("navigation", { name: "Project views" })).toBeTruthy();

  const board = screen.getByRole("link", { name: "Board" });
  expect(board.getAttribute("aria-current")).toBe("page");
  expect(screen.getByRole("link", { name: "List" }).hasAttribute("aria-current")).toBe(false);

  expect(screen.getByTestId("board-icon").closest("[aria-hidden='true']")).not.toBeNull();
});

it("C40: Tabs name each tab with its count and show only the chosen tab's panel", () => {
  render(
    <Tabs defaultSelectedKey="members">
      <TabList label="Members">
        <Tab
          id="members"
          count={5}>
          Members
        </Tab>
        <Tab
          id="invitations"
          count={2}>
          Invitations
        </Tab>
      </TabList>
      <TabPanel id="members">Member rows</TabPanel>
      <TabPanel id="invitations">Invitation rows</TabPanel>
    </Tabs>,
  );
  const members = screen.getByRole("tab", { name: "Members 5" });
  expect(members.getAttribute("aria-selected")).toBe("true");
  expect(screen.getByRole("tabpanel").textContent).toBe("Member rows");

  fireEvent.click(screen.getByRole("tab", { name: "Invitations 2" }));
  expect(screen.getByRole("tabpanel").textContent).toBe("Invitation rows");
  expect(members.getAttribute("aria-selected")).toBe("false");
});