import { cleanup, fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { afterEach, expect, it } from "vitest";
import { AppBar, AppBarTitle, AppShell, Crumbs, Rail, RailItem } from "./AppShell";

afterEach(cleanup);

it("shows a rail item's name and suffix apart, titled with both unless the title is cleared", () => {
  const { rerender } = render(
    <RailItem
      href="/project/WEB/board"
      icon={null}
      label="Website"
      suffix=" · WEB"
    />,
  );
  const link = screen.getByRole("link");
  expect(screen.getByText("Website")).toBeTruthy();
  expect(screen.getByText("· WEB", { normalizer: (text) => text.trim() })).toBeTruthy();
  expect(link.getAttribute("title")).toBe("Website · WEB");

  rerender(
    <RailItem
      href="/project/WEB/board"
      icon={null}
      label="Website"
      suffix=" · WEB"
      title=""
    />,
  );
  expect(screen.getByRole("link").hasAttribute("title")).toBe(false);
});

it("names the page with the last breadcrumb as its heading and hides the separators", () => {
  const { container } = render(
    <Crumbs items={[{ label: "Website · WEB", href: "/project/WEB" }, { label: "Settings" }]} />,
  );

  expect(screen.getByRole("heading", { level: 1, name: "Settings" })).toBeTruthy();
  expect(screen.getByRole("link", { name: "Website · WEB" })).toBeTruthy();
  expect(screen.getByRole("navigation", { name: "Breadcrumb" }).textContent).toBe("Website · WEBSettings");
  expect(container.querySelector("svg")?.getAttribute("aria-hidden")).toBe("true");
});

function renderShell() {
  render(
    <AppShell
      rail={
        <Rail head="Tracklite">
          <RailItem
            href="/my-issues"
            icon={null}
            label="My issues"
          />
          <button
            type="button"
            aria-haspopup="dialog">
            New project
          </button>
          <button type="button">Sam Lee</button>
        </Rail>
      }>
      <AppBar>
        <AppBarTitle>My issues</AppBarTitle>
      </AppBar>
    </AppShell>,
  );
  return screen.getByRole("button", { name: "Open menu" });
}

async function openDrawer(menuButton: HTMLElement) {
  fireEvent.click(menuButton);
  const drawer = await screen.findByRole("dialog", { name: "Menu" });
  expect(menuButton.getAttribute("aria-expanded")).toBe("true");
  return within(drawer);
}

async function expectClosed(menuButton: HTMLElement) {
  await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
  expect(menuButton.getAttribute("aria-expanded")).toBe("false");
}

it("C44: the view header's Open menu shows the sidebar as a drawer, which Close menu, Escape, a link or a dialog button closes", async () => {
  const menuButton = renderShell();
  expect(menuButton.getAttribute("aria-expanded")).toBe("false");

  let drawer = await openDrawer(menuButton);
  expect(drawer.getByRole("complementary", { name: "Sidebar" })).toBeTruthy();
  fireEvent.click(drawer.getByRole("button", { name: "Sam Lee" }));
  expect(screen.getByRole("dialog", { name: "Menu" })).toBeTruthy();
  fireEvent.click(drawer.getByRole("button", { name: "Close menu" }));
  await expectClosed(menuButton);

  drawer = await openDrawer(menuButton);
  fireEvent.keyDown(drawer.getByRole("button", { name: "Close menu" }), { key: "Escape" });
  await expectClosed(menuButton);

  drawer = await openDrawer(menuButton);
  fireEvent.click(drawer.getByRole("link", { name: "My issues" }));
  await expectClosed(menuButton);

  drawer = await openDrawer(menuButton);
  fireEvent.click(drawer.getByRole("button", { name: "New project" }));
  await expectClosed(menuButton);
});
