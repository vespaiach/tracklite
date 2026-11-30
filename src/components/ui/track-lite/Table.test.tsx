import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, expect, it } from "vitest";
import { Table } from "./Table";

afterEach(cleanup);

it("Table with columns fixes its layout and gives each column its width, in order", () => {
  render(
    <Table
      aria-label="Members"
      columns={{ name: "40%", joined: "120px" }}>
      <tbody>
        <tr>
          <td>Sam Lee</td>
          <td>Jan 12</td>
        </tr>
      </tbody>
    </Table>,
  );

  const table = screen.getByRole("table", { name: "Members" });
  expect(table.className).toContain("table-fixed");
  expect([...table.querySelectorAll("col")].map((col) => col.style.width)).toEqual(["40%", "120px"]);
});