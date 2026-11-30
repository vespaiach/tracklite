import { act, cleanup, fireEvent, screen, waitFor, within } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import type { ActionResult, Invitation, MemberRow } from "../../../../contract";
import { alex, sam } from "../../../../test/client-app";
import { refused, renderForm, sentFields } from "../../../../test/forms";
import { Members, type MembersActions } from "./Members";

afterEach(cleanup);

const admin: MemberRow = { ...sam, role: "admin", joinedAt: "2026-01-12T15:00:00.000Z" };
const alexRow: MemberRow = { ...alex, joinedAt: "2026-03-30T15:00:00.000Z" };
const jo: MemberRow = {
  username: "jo",
  fullName: "Jo Park",
  initials: "JP",
  deactivated: true,
  email: "jo@acme.com",
  role: "member",
  joinedAt: "2026-02-08T15:00:00.000Z",
};
const samSummary = { username: "sam", fullName: "Sam Lee", initials: "SL", deactivated: false };

function invitation(id: string, email: string, state: Invitation["state"], expiresAt: string): Invitation {
  return { id, email, state, expiresAt, invitedBy: samSummary };
}

const priya = invitation("inv-priya", "priya@acme.com", "pending", "2026-10-12T09:00:00.000Z");
const dev = invitation("inv-dev", "dev@acme.com", "bounced", "2026-10-10T09:00:00.000Z");
const lee = invitation("inv-lee", "lee@acme.com", "expired", "2026-09-30T09:00:00.000Z");

const lastAdmin = "There must be at least one admin.";
const sendFailed = "We couldn’t send the email. Try again.";

function ok<Data>(data: Data): ActionResult<Data> {
  return { ok: true, data };
}

function renewed(open: Invitation) {
  return ok({ ...open, state: "pending" as const, expiresAt: "2026-10-12T10:00:00.000Z" });
}

function stubActions(overrides: Partial<MembersActions> = {}) {
  return {
    createInvitation: vi.fn(async (form: FormData) =>
      ok(invitation("inv-new", String(form.get("email")), "pending", "2026-10-12T10:00:00.000Z")),
    ),
    resendInvitation: vi.fn(async ({ id }: { id: string }) =>
      renewed([priya, dev, lee].find((open) => open.id === id) ?? priya),
    ),
    revokeInvitation: vi.fn(async () => ok(null)),
    updateMember: vi.fn(async () => ok(null)),
    ...overrides,
  };
}

function renderMembers({
  invitations = [priya, dev, lee],
  members = [alexRow, jo, admin],
  ...overrides
}: Partial<MembersActions> & { invitations?: Invitation[]; members?: MemberRow[] } = {}) {
  const actions = stubActions(overrides);
  const view = renderForm(
    <Members
      you="sam"
      members={members}
      invitations={invitations}
      {...actions}
    />,
  );
  return { ...actions, view };
}

function table(name: string) {
  return screen.getByRole("table", { name });
}

function row(tableName: string, text: string | RegExp) {
  const rows = within(table(tableName)).getAllByRole("row");
  const found = rows.find((candidate) => within(candidate).queryByText(text));
  if (!found) throw new Error(`No row in ${tableName} with ${text}`);
  return found;
}

function showInvitations() {
  fireEvent.click(screen.getByRole("tab", { name: /^Invitations/ }));
}

function inviteDialog() {
  return screen.getByRole("dialog", { name: "Invite member" });
}

function emailField() {
  return within(inviteDialog()).getByLabelText("Email") as HTMLInputElement;
}

function invite(email: string) {
  if (!screen.queryByRole("dialog")) fireEvent.click(screen.getByRole("button", { name: "Invite member" }));
  fireEvent.change(emailField(), { target: { value: email } });
  fireEvent.click(within(inviteDialog()).getByRole("button", { name: "Send invitation" }));
}

async function openMenu(name: string) {
  fireEvent.click(screen.getByRole("button", { name: `Actions for ${name}` }));
  return screen.findByRole("menu");
}

async function choose(name: string, action: string) {
  const menu = await openMenu(name);
  fireEvent.click(within(menu).getByRole("menuitem", { name: action }));
}

function menuItems(menu: HTMLElement) {
  return within(menu)
    .getAllByRole("menuitem")
    .map((item) => item.textContent);
}

it("REQ-051.1, REQ-051, C40: an admin sees Members and Invitations tabs with counts, every member with username, email and role, You and (deactivated) by the name, and each open invitation with its state, sender, expiry, Resend and Revoke", () => {
  renderMembers();

  expect(screen.getByRole("tab", { name: "Members 3" }).getAttribute("aria-selected")).toBe("true");
  expect(screen.getByRole("tab", { name: "Invitations 3" })).toBeTruthy();
  const samRow = row("Members", /Sam Lee/);
  expect(within(samRow).getByText("You")).toBeTruthy();
  expect(within(samRow).getByText("@sam")).toBeTruthy();
  expect(within(samRow).getByText("sam@acme.com")).toBeTruthy();
  expect(within(samRow).getByText("Admin")).toBeTruthy();
  const alexKim = row("Members", "Alex Kim");
  expect(within(alexKim).getByText("Member")).toBeTruthy();
  expect(within(alexKim).queryByText("You")).toBeNull();
  const joRow = row("Members", /Jo Park/);
  expect(within(joRow).getByText(/\(deactivated\)/)).toBeTruthy();

  showInvitations();

  for (const [email, state, expiry] of [
    ["priya@acme.com", "Pending", "Expires Oct 12"],
    ["dev@acme.com", "Bounced", "Expires Oct 10"],
    ["lee@acme.com", "Expired", "Expired Sep 30"],
  ]) {
    const open = row("Invitations", email);
    expect(within(open).getByText(state)).toBeTruthy();
    expect(within(open).getByText("Sam Lee")).toBeTruthy();
    expect(within(open).getByText(new RegExp(`^${expiry}`))).toBeTruthy();
    expect(within(open).getByRole("button", { name: `Resend invitation to ${email}` })).toBeTruthy();
    expect(within(open).getByRole("button", { name: `Revoke invitation to ${email}` })).toBeTruthy();
  }
});

it("REQ-051.4: Nina, who joined on Jan 12, 2026, shows Joined Jan 12, 2026", () => {
  const nina: MemberRow = {
    username: "nina",
    fullName: "Nina Ross",
    initials: "NR",
    deactivated: false,
    email: "nina@acme.com",
    role: "member",
    joinedAt: "2026-01-12T15:00:00.000Z",
  };
  renderMembers({ members: [nina, admin] });

  const headers = within(table("Members"))
    .getAllByRole("columnheader")
    .map((header) => header.textContent);
  const joined = headers.indexOf("Joined");
  expect(joined).toBeGreaterThan(-1);
  const cells = within(row("Members", "Nina Ross")).getAllByRole("cell");
  expect(cells[joined].textContent).toBe("Jan 12, 2026");
});

it("REQ-051.3, REQ-001: Resend renews an expired or a pending invitation and confirms it", async () => {
  const { resendInvitation } = renderMembers();
  showInvitations();

  fireEvent.click(screen.getByRole("button", { name: "Resend invitation to lee@acme.com" }));

  expect(await screen.findByText("Invitation resent to lee@acme.com.")).toBeTruthy();
  expect(resendInvitation).toHaveBeenLastCalledWith({ id: "inv-lee" });

  fireEvent.click(screen.getByRole("button", { name: "Resend invitation to priya@acme.com" }));

  expect(await screen.findByText("Invitation resent to priya@acme.com.")).toBeTruthy();
  expect(resendInvitation).toHaveBeenLastCalledWith({ id: "inv-priya" });
});

it("REQ-001.1, STD-5, C40: Invite member opens a dialog whose Send invitation is disabled while sending, then sends the email, closes and confirms", async () => {
  let settle!: (result: ActionResult<Invitation>) => void;
  const createInvitation = vi.fn(
    (_form: FormData) =>
      new Promise<ActionResult<Invitation>>((resolve) => {
        settle = resolve;
      }),
  );
  renderMembers({ createInvitation });

  invite("nina@acme.com");

  const sending = await within(inviteDialog()).findByRole("button", { name: "Sending…" });
  expect((sending as HTMLButtonElement).disabled).toBe(true);

  await act(async () =>
    settle(ok(invitation("inv-new", "nina@acme.com", "pending", "2026-10-12T10:00:00.000Z"))),
  );

  expect(await screen.findByText("Invitation sent to nina@acme.com.")).toBeTruthy();
  expect(screen.queryByRole("dialog")).toBeNull();
  expect(sentFields(createInvitation)).toEqual({ email: "nina@acme.com" });
});

it("REQ-001, REQ-001.2, REQ-001.6: a refused email shows beside the field and keeps the text", async () => {
  const deactivatedMessage = "This person is deactivated. Reactivate them instead.";
  const refusals = [
    refused("invalid", "Check the highlighted fields", { email: "Enter a valid email" }),
    refused("invalid", "Already a member"),
    refused("invalid", deactivatedMessage),
  ] as ActionResult<Invitation>[];
  renderMembers({ createInvitation: vi.fn(async () => refusals.shift() as ActionResult<Invitation>) });

  invite("nina@acme");

  expect(await screen.findByText("Enter a valid email")).toBeTruthy();
  expect(emailField().getAttribute("aria-invalid")).toBe("true");
  expect(emailField().value).toBe("nina@acme");

  invite("Sam@Acme.com");

  expect(await screen.findByText("Already a member")).toBeTruthy();
  expect(emailField().getAttribute("aria-invalid")).toBe("true");
  expect(emailField().value).toBe("Sam@Acme.com");

  invite("jo@acme.com");

  expect(await screen.findByText(deactivatedMessage)).toBeTruthy();
  expect(emailField().getAttribute("aria-invalid")).toBe("true");
});

it("REQ-001.7: a failed send shows the STD-6 toast and keeps the dialog and the address", async () => {
  renderMembers({
    createInvitation: vi.fn(async () => refused("unavailable", sendFailed) as ActionResult<Invitation>),
  });

  invite("nina@acme.com");

  expect(await screen.findByText(sendFailed)).toBeTruthy();
  expect(emailField().value).toBe("nina@acme.com");
  expect(emailField().getAttribute("aria-invalid")).not.toBe("true");
});

it("REQ-001.4: Revoke asks first; Cancel sends nothing; confirming revokes and closes the dialog", async () => {
  const { revokeInvitation } = renderMembers();
  showInvitations();
  const revokePriya = () =>
    fireEvent.click(screen.getByRole("button", { name: "Revoke invitation to priya@acme.com" }));

  revokePriya();

  const cancelled = await screen.findByRole("dialog", { name: "Revoke invitation?" });
  expect(within(cancelled).getByText("The link sent to priya@acme.com will stop working.")).toBeTruthy();
  fireEvent.click(within(cancelled).getByRole("button", { name: "Cancel" }));

  expect(screen.queryByRole("dialog")).toBeNull();
  expect(revokeInvitation).not.toHaveBeenCalled();

  revokePriya();
  const dialog = await screen.findByRole("dialog", { name: "Revoke invitation?" });
  fireEvent.click(within(dialog).getByRole("button", { name: "Revoke invitation" }));

  await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
  expect(revokeInvitation).toHaveBeenCalledExactlyOnceWith({ id: "inv-priya" });
});

it('REQ-007: Deactivate… asks "Alex Kim will be signed out and can\'t sign in until reactivated."; Cancel sends nothing; confirming deactivates them', async () => {
  const { updateMember } = renderMembers();

  await choose("Alex Kim", "Deactivate…");

  const cancelled = await screen.findByRole("dialog", { name: "Deactivate Alex Kim?" });
  expect(
    within(cancelled).getByText("Alex Kim will be signed out and can't sign in until reactivated."),
  ).toBeTruthy();
  fireEvent.click(within(cancelled).getByRole("button", { name: "Cancel" }));

  expect(screen.queryByRole("dialog")).toBeNull();
  expect(updateMember).not.toHaveBeenCalled();

  await choose("Alex Kim", "Deactivate…");
  const dialog = await screen.findByRole("dialog", { name: "Deactivate Alex Kim?" });
  fireEvent.click(within(dialog).getByRole("button", { name: "Deactivate" }));

  await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
  expect(updateMember).toHaveBeenCalledExactlyOnceWith({ username: "alex", deactivated: true });
});

it("REQ-008: Reactivate needs no confirmation and is a deactivated member's only action", async () => {
  const { updateMember } = renderMembers();

  const menu = await openMenu("Jo Park");
  expect(menuItems(menu)).toEqual(["Reactivate"]);
  fireEvent.click(within(menu).getByRole("menuitem", { name: "Reactivate" }));

  await waitFor(() => expect(updateMember).toHaveBeenCalledWith({ username: "jo", deactivated: false }));
  expect(screen.queryByRole("dialog")).toBeNull();
});

it("REQ-052: Make admin and Remove admin send the new role", async () => {
  const { updateMember } = renderMembers({
    members: [alexRow, { ...jo, deactivated: false, role: "admin" }],
  });

  await choose("Alex Kim", "Make admin");
  await waitFor(() => expect(updateMember).toHaveBeenLastCalledWith({ username: "alex", role: "admin" }));

  await choose("Jo Park", "Remove admin");
  await waitFor(() => expect(updateMember).toHaveBeenLastCalledWith({ username: "jo", role: "member" }));
});

it('REQ-007.3, STD-9.3: the last-admin refusal shows "There must be at least one admin." as a toast, and a call that throws shows "Couldn’t save. Try again."', async () => {
  const updateMember = vi
    .fn()
    .mockResolvedValueOnce(refused("invalid", lastAdmin))
    .mockRejectedValueOnce(new Error("Network down"));
  renderMembers({ updateMember });

  await choose("Sam Lee", "Remove admin");

  expect(await screen.findByText(lastAdmin)).toBeTruthy();
  expect(within(row("Members", "Sam Lee")).getByText("Admin")).toBeTruthy();

  await choose("Sam Lee", "Remove admin");

  expect(await screen.findByText("Couldn’t save. Try again.")).toBeTruthy();
});

it("STD-7, C42: with no open invitations, the Invitations tab shows the empty block, whose Invite member opens the dialog", () => {
  renderMembers({ invitations: [] });
  showInvitations();

  const panel = screen.getByRole("tabpanel");
  expect(within(panel).getByRole("heading", { name: "No open invitations" })).toBeTruthy();
  expect(screen.queryByRole("table", { name: "Invitations" })).toBeNull();

  fireEvent.click(within(panel).getByRole("button", { name: "Invite member" }));

  expect(inviteDialog()).toBeTruthy();
});