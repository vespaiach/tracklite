import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, expect, it } from "vitest";
import { SignedOutLayout } from "./SignedOut";

afterEach(cleanup);

it("SignedOutLayout shows the logo in its banner and the page in its main card", () => {
  render(<SignedOutLayout>content</SignedOutLayout>);

  const banner = screen.getByRole("banner");
  expect(banner.textContent).toBe("Tracklite");
  expect(banner.querySelector("svg")?.getAttribute("aria-hidden")).toBe("true");
  expect(screen.getByRole("main").textContent).toBe("content");
});