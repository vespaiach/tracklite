import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, expect, it } from "vitest";
import { Avatar, AvatarStack } from "./Avatar";

afterEach(cleanup);

const fill = (element: HTMLElement) => [...element.classList].find((name) => /^bg-label-\w+-bg$/.test(name));

const team = [
  { username: "alex", fullName: "Alex Kim", initials: "AK", deactivated: false },
  { username: "nina", fullName: "Nina Shah", initials: "NS", deactivated: false },
  { username: "jo", fullName: "Jo Park", initials: "JP", deactivated: true },
  { username: "sam", fullName: "Sam Lee", initials: "SL", deactivated: false },
  { username: "max", fullName: "Max Ito", initials: "MI", deactivated: false },
];

it("Avatar: a member's colour comes from their username, the same at every size and in a stack; deactivated is gray", () => {
  render(
    <>
      <Avatar member={team[0]} />
      <Avatar
        member={team[0]}
        size={28}
      />
      <AvatarStack members={team.slice(0, 2)} />
      <Avatar member={team[2]} />
    </>,
  );
  const [small, large, stacked] = screen.getAllByText("AK");
  expect(fill(small)).toMatch(/^bg-label-(orange|pink|green|purple|blue|yellow)-bg$/);
  expect(fill(large)).toBe(fill(small));
  expect(fill(stacked)).toBe(fill(small));
  expect(fill(screen.getByText("JP"))).toBe("bg-label-gray-bg");
});

it("Avatar without a member draws the unassigned circle with its title", () => {
  render(<Avatar title="Unassigned" />);
  const avatar = screen.getByTitle("Unassigned");
  expect(avatar.textContent).toBe("");
  expect(avatar.querySelector("svg")?.getAttribute("aria-hidden")).toBe("true");
});

function renderStack(count: number) {
  cleanup();
  const { container } = render(<AvatarStack members={team.slice(0, count)} />);
  const stack = container.firstElementChild as HTMLElement;
  return { stack, shown: [...stack.children].map((child) => child.textContent) };
}

it("REQ-025: an avatar stack shows up to 3 members then +N, titled with every full name and (deactivated)", () => {
  const one = renderStack(1);
  expect(one.shown).toEqual(["AK"]);
  expect(one.stack.title).toBe("Alex Kim");

  const three = renderStack(3);
  expect(three.shown).toEqual(["AK", "NS", "JP"]);
  expect(three.stack.title).toBe("Alex Kim, Nina Shah, Jo Park (deactivated)");

  const five = renderStack(5);
  expect(five.shown).toEqual(["AK", "NS", "JP", "+2"]);
  expect(five.stack.title).toBe("Alex Kim, Nina Shah, Jo Park (deactivated), Sam Lee, Max Ito");
});