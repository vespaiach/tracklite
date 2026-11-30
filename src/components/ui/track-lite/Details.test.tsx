import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, expect, it } from "vitest";
import { DetailsSection, StatTile, StatTiles } from "./Details";
import { StatusIcon } from "./Status";

afterEach(cleanup);

it("C35: DetailsSection is a region named by its heading; StatTiles lead with the total; a StatTile hides its icon from its link name", () => {
  render(
    <DetailsSection title="Issues">
      <StatTiles
        label="Open issues"
        value={4}>
        <StatTile
          href="/project/WEB/list?status=backlog"
          label="Backlog, 3 issues. Open list view"
          icon={<StatusIcon status="backlog" />}
          name="Backlog"
          count={3}
        />
      </StatTiles>
    </DetailsSection>,
  );

  const section = screen.getByRole("region", { name: "Issues" });
  expect(section.textContent).toBe("IssuesOpen issues4Backlog3");
  const tile = screen.getByRole("link", { name: "Backlog, 3 issues. Open list view" });
  expect(tile.querySelector("svg[aria-label='Backlog']")?.closest("[aria-hidden='true']")).toBeTruthy();
});