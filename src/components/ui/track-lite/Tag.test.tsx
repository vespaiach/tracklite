import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, expect, it } from "vitest";
import { labelColors } from "../../../contract/projects";
import { LabelTag } from "./Tag";

afterEach(cleanup);

it("REQ-021: LabelTag draws each of the 8 label colours with its own fill and ink", () => {
  for (const color of labelColors) {
    render(<LabelTag color={color}>{`${color} label`}</LabelTag>);
    const tag = screen.getByText(`${color} label`);
    expect(tag.classList).toContain(`bg-label-${color}-bg`);
    expect(tag.classList).toContain(`text-label-${color}-ink`);
  }
});