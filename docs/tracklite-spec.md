---
product: "Tracklite"
version: "0.41"
release: "R1"
status: Ready to build
updated: "2026-11-30"
---

# Tracklite: Spec

Every example is checked by an automated test unless it is marked `(Verify: manual)` or `(Verify: ops)`.

## Overview

### 1. Summary

Tracklite is an issue tracker for my own small, invite-only team, which finds Linear too complex and too expensive for what it needs. It keeps issues inside projects, with comments, a kanban board and a list view, and drops Linear's advanced features, such as cycles, for a smaller, easier tool.

### 2. Features

| ID | Feature | Release | Priority |
|---|---|---|---|
| F-001 | Accounts and sign-in | R1 | Must |
| F-002 | Projects | R1 | Must |
| F-003 | Issues | R1 | Must |
| F-004 | Board view | R1 | Must |
| F-005 | List view | R1 | Should |
| F-006 | Comments | R1 | Must |
| F-007 | My issues | R1 | Should |
| F-008 | Email notifications | R1 | Should |
| F-009 | Project milestones | Later | Could |
| F-010 | Rich text in descriptions and comments | Later | Could |

### 3. Scope limits

- **Out of scope:**
  - Cycles or sprints, and roadmaps
  - Keyboard shortcuts and a command palette
  - Integrations such as GitHub, Slack or outgoing webhooks, and a public API
  - Public sign-up, multiple workspaces, and serving other teams
  - Two-factor authentication, passkeys, and sign-in with Google or other identity providers
  - Custom statuses or per-project workflows: one fixed set of statuses for everyone
  - Sub-issues, and links or dependencies between issues
  - File attachments and images, in descriptions or comments
  - In-app notifications, and notification settings
  - Native mobile apps
  - Real-time collaborative editing
  - Importing from Linear or anything else
  - Moving an issue to another project, since it would change the issue's ID
  - Issue activity history: a log of who changed which field and when
  - Searching or jumping to issues across projects: the list view searches one project, and any issue opens by its address (API-004)
  - Changing a member's email address, by the member or an admin
  - Exporting data
- **Assumptions:**
  - The team has fewer than about 15 people, so one small server is enough. Confirm against the team's headcount before launch.
  - Everyone reads their work email reliably, since invitations and password resets depend on it.
  - The interface is English only.
- **Known limitations in R1:**
  - No live updates: members see teammates' changes after a reload.
  - Desktop browsers first. Phones work but aren't polished, and dragging cards on the board needs a mouse or trackpad.

### 4. Open questions

No question is open. DEC-002 (API endpoints), DEC-003 (email provider) and DEC-004 (background jobs) were left to the agent within the limits in section 12, and are settled in `docs/tech-design.md` sections 3, 5 and 1.4.

### 5. Glossary

- **Member:** a person with an account.
- **Admin:** a member who can invite people and manage members and projects (section 7).
- **Invitation:** an admin's email invite, the only way to join.
- **Password:** a secret the member chooses and uses, with their email, to sign in.
- **Password reset link:** a one-time link sent by email to choose a new password.
- **Session:** a member's signed-in state in one browser.
- **Project:** a named container for issues.
- **Project key:** a short uppercase code such as `WEB`, fixed when the project is created.
- **Archived project:** a project an admin has made read-only and moved from the sidebar to the Archived projects page.
- **Project details:** a project's page for its description and comments, opened from a link next to the project name.
- **Issue:** a unit of work.
- **Issue ID:** the project key plus a number, such as `WEB-42`.
- **Status:** where an issue is in the workflow; the columns on the board.
- **Label:** a tag on an issue, belonging to one project.
- **Priority:** how urgent an issue is.
- **Assignee:** a member responsible for an issue. An issue can have any number of assignees, or none.
- **Board:** a project's issues shown as cards in one column per status.
- **Comment:** a message on an issue or a project.
- **Mention:** an `@username` in an issue description, a project description or a comment that notifies that member (DATA-001).
- **Notification:** an email telling a member they were assigned or mentioned.

## Features

### F-001 Accounts and sign-in

**Release:** R1 · **Priority:** Must

**What and why:** Only people an admin invites can join. Members sign in with their email and a password they choose, reset by emailed link if forgotten, and have a simple profile so teammates can recognise and @mention them.

**Flow**

1. An admin enters a person's email and sends an invitation.
2. The system emails that person an invitation link.
3. The person opens the link, fills in their profile, chooses a password, and is signed in as a member.
4. Later, the member enters their email and password on the sign-in page.
5. The member is signed in, landing on My issues, or on the page they were trying to reach (STD-1).
6. A member who forgets their password clicks **Forgot password?**, enters their email, opens the reset link the system emails them, and chooses a new password.
7. The member can edit their full name and change their password at any time. Username and email are fixed.
8. Admins manage members, roles and invitations on the members page.

**Rules and examples**

- **REQ-001** When an admin invites an email address, the system shall email a single-use invitation link that expires after 7 days; the admin can resend or revoke it. Emails are compared ignoring capitals. An invalid address gets the field error "Enter a valid email", an active member's email "Already a member", and a deactivated member's "This person is deactivated. Reactivate them instead." If the email can't be sent, nothing is saved (a resent invitation keeps its previous link) and the admin sees "We couldn’t send the email. Try again." (STD-6).
  - REQ-001.1: Admin invites `sam@acme.com` → email sent; the invitation shows as Pending.
  - REQ-001.2: Admin invites an existing member's email → "Already a member", no email.
  - REQ-001.3: Admin resends Sam's pending invitation → a new link is sent and the old link stops working.
  - REQ-001.4: Admin revokes Sam's invitation → the link stops working.
  - REQ-001.5: Admin invites `Sam@Acme.com` while `sam@acme.com` is a member → "Already a member".
  - REQ-001.6: Admin invites the email of deactivated member Jo → "This person is deactivated. Reactivate them instead.", no email.
  - REQ-001.7: The email service is down when the admin invites `sam@acme.com` → "We couldn’t send the email. Try again."; no invitation is listed.
- **REQ-002** When a person who isn't signed in opens a valid invitation link, the system shall ask for their profile and a password (REQ-048), create them as a member, and sign them in. If a signed-in member opens an invitation link, the system shall ask them to sign out first. If the invitation expires or is revoked before the profile is submitted, no member is created.
  - REQ-002.1: Sam opens the link on day 3 and enters "Sam Lee", `sam` and a valid password → member created, signed in, lands on My issues.
  - REQ-002.2: Sam opens the link on day 8, or after already accepting it → "This invitation has expired. Ask an admin for a new one."
  - REQ-002.3: Alex, signed in, opens Sam's invitation link → "You're signed in as Alex. Sign out to accept this invitation." (Alex's full name is shown)
  - REQ-002.4: The admin revokes the invitation while Sam is filling in the profile → on submit: "This invitation is no longer valid.", no member created.
- **REQ-003** The system shall store each profile as a full name, a unique username and the invited email. The full name is 1 to 60 characters after trimming whitespace at either end; empty gets the field error "Name required", longer "Too long (max 60)" (STD-3). The username, used for @mentions, is 2 to 20 lowercase letters, digits or hyphens; capitals are lowercased, and anything else gets "Use 2 to 20 letters, digits or hyphens". The avatar is the member's initials. Username and email can't be changed in R1.
  - REQ-003.1: Sam enters username `Sam` → saved as `sam`.
  - REQ-003.2: Username `sam` is already taken → field error "Username taken" (STD-3).
  - REQ-003.3: Sam opens their profile → the full name can be edited and the password changed (REQ-049); username and email are shown but can't be edited, and a request that changes them is refused.
  - REQ-003.4: The initials are the first character of the first word and the first character of the last word of the full name, whatever that character is (a letter in any script, a digit or punctuation), uppercased where uppercasing applies: "Alexandria Catherine Montgomery-Fitzwilliam van der Bergholt" → "AB"; a one-word name such as "Sam" → "S"; "(Contractor) Lee" → "(L"; "3M Team" → "3T"; "李 小龙" → "李小".
- **REQ-047** On the sign-in page, the system shall sign someone in only if the email, compared ignoring capitals, belongs to an active member and the password matches, then send them to the page they were trying to reach (STD-1) or to My issues. Otherwise, whether the email is unknown, the password wrong or the member deactivated, it shows "Incorrect email or password." beside the form, keeps the email and clears the password. Attempts are limited by SEC-001.
  - REQ-047.1: `sam@acme.com` (active member) with the right password → signed in, lands on My issues.
  - REQ-047.2: `sam@acme.com` with a wrong password → "Incorrect email or password."; the email is kept and the password cleared.
  - REQ-047.3: `stranger@x.com` with any password → the same "Incorrect email or password.".
  - REQ-047.4: `Sam@Acme.com` with Sam's password → signed in as Sam.
  - REQ-047.5: Sam, signed out, opens `/issue/WEB-42`, is sent to sign-in and signs in → lands on `WEB-42`.
- **REQ-048** A password shall be 12 to 128 characters of any kind, spaces included, untrimmed, with no character-type rules. Too short gets the field error "At least 12 characters", too long "Too long (max 128)" (STD-3). This applies wherever a password is set (REQ-002, REQ-049, REQ-050). Passwords are stored as SEC-008 requires.
  - REQ-048.1: `correct horse battery` (21 characters, with spaces) → accepted.
  - REQ-048.2: `Sh0rt!pass` (10 characters) → field error "At least 12 characters".
  - REQ-048.3: A 129-character password → field error "Too long (max 128)".
  - REQ-048.4: A password chosen as ` secret phrase 1 ` (leading and trailing spaces) → only that exact text, spaces included, signs in.
- **REQ-049** To change their password from their profile, a member shall enter their current password and a new one (REQ-048). A wrong current password gets the field error "Incorrect password" and changes nothing. On success, the member stays signed in on this browser, all their other sessions end, and the profile shows "Password changed. You've been signed out everywhere else."
  - REQ-049.1: Sam enters the right current password and a valid new one → saved; Sam stays signed in here and is signed out on their other computer.
  - REQ-049.2: Sam enters a wrong current password → field error "Incorrect password"; the old password still works.
  - REQ-049.3: Someone using Sam's session enters 10 wrong current passwords within an hour → the 11th try shows "Too many attempts. Try again later." even with the right password (SEC-001).
- **REQ-050** When someone clicks **Forgot password?** and enters an email, the system shall email a single-use password reset link, valid for 30 minutes, only if the email belongs to an active member. The page shows "Check your email" in every case; requests are limited by SEC-001. The link works in any browser. Opening a valid link shows a new-password form without using up the link; an expired, used, unknown or malformed link shows "This link has expired" with a button to request a new one, and no form. Submitting fails the same way if the link expired meanwhile or the member was deactivated since (REQ-007). Submitting a valid new password (REQ-048) uses the link, sets the password, ends all the member's sessions and other outstanding reset links, signs them in on this browser and sends them to My issues.
  - REQ-050.1: `sam@acme.com` (active member) → email sent; the page shows "Check your email".
  - REQ-050.2: `stranger@x.com` → no email; the page shows the same "Check your email".
  - REQ-050.3: Sam opens the link 10 minutes after it was sent and enters a valid new password → the new password is set, Sam is signed in and lands on My issues, and the old password no longer works.
  - REQ-050.4: The form is submitted after 31 minutes, or the link was already used → "This link has expired" with a button to request a new one; the password is unchanged.
  - REQ-050.5: A mail scanner opens the link, then Sam submits a new password → the password is set.
  - REQ-050.6: Sam requests two links a minute apart and resets with the second → the first link shows "This link has expired".
  - REQ-050.7: Sam is signed in on another computer and resets the password → that other session ends.
  - REQ-050.8: Alex, signed in, opens a reset link (anyone's, or an unknown or malformed one) → "You're signed in as Alex. Sign out to reset a password." (Alex's full name is shown) with a Sign out button, revealing nothing about the link; the link isn't used, and a valid link still works after Alex signs out.
  - REQ-050.9: Someone who isn't signed in opens a malformed link, or a link 31 minutes after it was sent → "This link has expired" with a button to request a new one; no password form.
- **REQ-006** A session shall last 30 days from the member's last activity. Signing out ends the session on that browser only.
  - REQ-006.1: Sam uses the app every day → stays signed in.
  - REQ-006.2: Sam returns after 31 days away → sign-in page (STD-1).
- **REQ-007** When an admin deactivates a member, the system shall confirm with "{Full name} will be signed out and can't sign in until reactivated.", then end all that member's sessions and block their sign-in. Their name stays on past work, marked "(deactivated)", and they can't be assigned or mentioned. The last admin can't be deactivated or lose the admin role.
  - REQ-007.1: Admin deactivates Sam → Sam's next page load goes to sign-in; signing in with Sam's correct password shows "Incorrect email or password.", and a password reset request sends nothing.
  - REQ-007.2: `WEB-42` was assigned to Sam and Alex → it still shows "Sam Lee (deactivated)" among its assignees, in the avatar stack's names and the Assignees field, and the assignee picker doesn't offer Sam.
  - REQ-007.3: The only admin tries to deactivate themselves, or remove their own admin role → blocked with "There must be at least one admin."
  - REQ-007.4: Sam is deactivated while editing the description of `WEB-42` → Sam's save fails and goes to sign-in, and nothing is saved.
  - REQ-007.5: Sam requests a password reset link, is deactivated, then submits a new password through the link → "This link has expired"; the password is unchanged and Sam isn't signed in.
- **REQ-008** When an admin reactivates a deactivated member, the system shall let them sign in again with their existing profile. They can be assigned and mentioned again.
  - REQ-008.1: Admin reactivates Sam, then Sam signs in with their existing password → signed in with the same username and profile.
  - REQ-008.2: `WEB-42` is still assigned to Sam → "(deactivated)" disappears from Sam's name in its assignees, and the assignee picker offers Sam again.
- **REQ-051** The system shall give admins a members page, `/settings/members`, which other members can't open (STD-2). Each member row shows full name, username, email, role, the date they joined and whether deactivated, with deactivate or reactivate (REQ-007, REQ-008) and make or remove admin (REQ-052); a deactivated member's only action is reactivate. Each Pending, Bounced or Expired invitation shows the email, who sent it and when it expires or expired, with Resend and Revoke (REQ-001); accepted and revoked ones aren't listed.
  - REQ-051.1: An admin opens `/settings/members` → every member with their role, and Sam's pending invitation with Resend and Revoke.
  - REQ-051.2: Alex, a member, opens `/settings/members` → "You don't have permission to do that."
  - REQ-051.3: An admin resends Sam's expired invitation → a new link valid for 7 days is sent, and the row shows Pending.
  - REQ-051.4: Nina accepted her invitation on Jan 12, 2026 → her row on `/settings/members` shows Joined Jan 12, 2026.
- **REQ-052** When an admin grants or removes a member's admin role, the system shall apply it from that member's next request, without signing them out. The last admin keeps the role (REQ-007), even when two admins act at once.
  - REQ-052.1: An admin makes Sam an admin → on Sam's next page load, admin controls such as **New project** appear.
  - REQ-052.2: An admin removes Jo's admin role while Jo has project settings open → Jo's next save is refused with "You don't have permission to do that." (STD-2).
  - REQ-052.3: Alex and Jo, the only two admins, remove each other's admin role at the same moment → one change succeeds and the other is refused, so one admin remains.

**Uses:** Member, Invitation, Password reset link, Session · SEC-001 (sign-in limits), SEC-003 (tokens), SEC-008 (password storage), SEC-009 (return after sign-in), OPS-001 (first-admin setup)

### F-002 Projects

**Release:** R1 · **Priority:** Must

**What and why:** A project groups related issues under a short key that gives every issue a readable ID, with a Markdown description explaining what the project is for. Admins decide which projects exist, and every member can keep the descriptions current.

**Flow**

1. An admin creates a project with a name and a key such as `WEB`.
2. The project appears in the sidebar for every member.
3. A member opens the project and sees its issues on the board or list. A link next to the project name opens the project details, with its description and comments.
4. Any member edits the description in Markdown.
5. An admin renames the project, archives it when the work is finished, or deletes it.

**Rules and examples**

- **REQ-009** When an admin creates a project, the system shall require a name and a key. The name is 1 to 50 characters after trimming and may repeat; empty gets the field error "Name required", longer "Too long (max 50)" (STD-3). The key is 2 to 5 letters A to Z, stored in uppercase, and never used before by any project, archived and deleted ones included. The new project appears for every member.
  - REQ-009.1: Admin creates "Website" with key `WEB` → project created, shown in every member's sidebar.
  - REQ-009.2: Admin enters key `web` → saved as `WEB`.
  - REQ-009.3: Key `WEB` was used by a project that has since been deleted → field error "Key already used" (STD-3).
  - REQ-009.4: Key `W`, `WEB1` or `ÉQ` → field error "Key must be 2 to 5 letters".
  - REQ-009.5: Admin creates a second project named "Website" with key `SITE` → created.
- **REQ-010** The system shall not let anyone change a project's key after the project is created. A request that changes it gets the field error "Key can't be changed" (STD-3). Admins rename, archive and delete a project on its settings page, `/project/{KEY}/settings`.
  - REQ-010.1: Admin opens project settings → the key is shown but can't be edited; a request that changes it is refused and the key stays `WEB`.
- **REQ-011** When an admin renames a project, the system shall keep its key and every issue ID unchanged.
  - REQ-011.1: "Website" is renamed to "Marketing site" → `WEB-42` is still `WEB-42`, and old links still work.
- **REQ-012** When any member edits a project description, the system shall save it as Markdown of up to 20,000 characters (empty allowed) and show it formatted (DEC-001, SEC-002). @mentions follow DATA-001, and two members editing at once is handled by STD-8.
  - REQ-012.1: Member saves a description with a heading and a bullet list → shown formatted.
  - REQ-012.2: Description of 20,001 characters → field error "Too long (max 20,000)".
  - REQ-012.3: Description contains `<script>alert(1)</script>` → shown as text; nothing runs.
- **REQ-013** When an admin archives a project, the system shall move it from the sidebar to an Archived list, make its name, description, issues, comments and labels read-only, and hide its issues from My issues, until an admin unarchives it. An empty Archived list shows "No archived projects." (STD-7)
  - REQ-013.1: Admin archives `WEB` → it disappears from the sidebar and appears under Archived; `WEB-42` opens read-only, with no edit or comment controls.
  - REQ-013.2: `WEB-42` is assigned to Sam → it no longer appears in Sam's My issues.
  - REQ-013.3: Admin unarchives `WEB` → it's back in the sidebar and fully editable, and `WEB-42` is back in Sam's My issues.
  - REQ-013.4: Sam is editing `WEB-42` when `WEB` is archived → Sam's save fails with the toast "This project is archived" (STD-9), and Sam's text is kept.
  - REQ-013.5: `WEB` is archived → its Labels page still lists the labels, with no create, rename, recolor or delete controls.
  - REQ-013.6: Sam has `WEB`'s Labels page open when `WEB` is archived, then renames `bug` → the toast "This project is archived" (STD-9), and `bug` is unchanged.
  - REQ-013.7: `WEB` is archived → its settings page shows the name with no Save; a rename request is refused with "This project is archived" and the name is unchanged.
- **REQ-014** When an admin deletes a project, active or archived, the system shall ask them to type its key to confirm, then permanently delete it with all its issues and comments (DATA-002). Nothing can be restored.
  - REQ-014.1: Admin types `WEB` and confirms → project gone; opening `WEB-42` shows Not found (STD-4).
  - REQ-014.2: Admin types `WEBB` → the Delete button stays disabled.
  - REQ-014.3: Sam is viewing `WEB-42` when `WEB` is deleted → Sam's next action shows Not found (STD-4).
  - REQ-014.4: Admin deletes archived project `OLD` → deleted, the same as an active project.
- **REQ-015** The system shall list active projects in the sidebar as name and key ("Website · WEB"), sorted by name and then by key. A name too long to fit is cut off with "…" and shown in full on hover.
  - REQ-015.1: Projects "Website", "API" and "Mobile" → shown as API, Mobile, Website.
  - REQ-015.2: A 50-character name → cut off with "…"; hovering shows the full name. (Verify: manual)
  - REQ-015.3: Two projects named "Website", with keys `WEB` and `SITE` → shown as "Website · SITE", then "Website · WEB".
- **REQ-046** The system shall show a project's description and comments only on its project details page, `/project/{KEY}/detail`, opened by a link or icon next to the project name at the top of the board and list view. The page also shows how many of the project's issues are open (not Done or Canceled), the number in each status, and "Created {date} by {name}" for the admin who created it; a project created before 0.32, with no recorded creator, shows only "Created {date}".
  - REQ-046.1: Sam clicks the details link next to "Website" on the `WEB` board → `/project/WEB/detail` opens, with the description and the project's comments.
  - REQ-046.2: Sam opens the `WEB` board → no description or project comments on it.
  - REQ-046.3: `WEB` has 3 Backlog issues, 1 In Progress and 2 Done; `API` has 5 Backlog → the `WEB` details page shows 4 open, with Backlog 3, In Progress 1, In Review 0, Done 2 and Canceled 0.
  - REQ-046.4: Alex (admin) created `WEB` → its details page shows "Created {date} by Alex Kim" with the day it was created.

**Uses:** Project, Issue, Comment · DEC-001 (Markdown) · DATA-001 (mentions), DATA-002 (deletion) · SEC-002 (safe Markdown)

### F-003 Issues

**Release:** R1 · **Priority:** Must

**What and why:** An issue is one piece of work in a project, with a readable ID, a Markdown description, and the fields the team uses to track it: status, priority, assignees and labels. Every view in the app is built on issues.

**Flow**

1. A member clicks **New issue** in a project and enters a title.
2. The system gives it the project's next ID, such as `WEB-43`, and a starting status.
3. The member adds a description, priority, assignees and labels, now or later; assignees can also be chosen in **New issue**.
4. Any member opens the issue by its ID to read it, comment on it and change its fields.
5. As the work progresses, members move it through the statuses until it's done or canceled.
6. The issue's creator or an admin can delete it.

**Rules and examples**

- **REQ-016** When a member creates an issue or edits its title, the system shall require a title of 1 to 200 characters after trimming; empty gets the field error "Title required", longer "Too long (max 200)" (STD-3). A new issue gets the project's next number, starting at 1; numbers are never shared or reused within a project. It starts as Backlog and No priority, with the assignees chosen in **New issue** (REQ-019, REQ-043), or unassigned if none were chosen, recording who created it and when. The issue's ID is its address, matched ignoring capitals.
  - REQ-016.1: Sam creates "Fix login button" as the first issue in `WEB` → `WEB-1`, Backlog, No priority, unassigned, "Created by Sam Lee".
  - REQ-016.2: The latest issue is `WEB-41` and `WEB-40` was deleted → the next new issue is `WEB-42`.
  - REQ-016.3: The title is only spaces → field error "Title required" (STD-3).
  - REQ-016.4: Sam and Alex create an issue in `WEB` at the same moment → one gets `WEB-42` and the other `WEB-43`.
  - REQ-016.5: A member opens `/issue/web-42` → `WEB-42` opens.
  - REQ-016.6: Sam creates "Fix login button" in `WEB` with Alex and Jo chosen as assignees → `WEB-42` is assigned to Alex Kim and Jo Park, and each gets the REQ-043 email.
- **REQ-017** The system shall offer one fixed set of statuses, in this order: **Backlog, In Progress, In Review, Done, Canceled**. Any member can move an issue to any status at any time.
  - REQ-017.1: `WEB-42` is moved from Backlog straight to Done → allowed.
- **REQ-018** The system shall offer these priorities, in this order: **Urgent, High, Medium, Low, No priority**.
  - REQ-018.1: Sam sets `WEB-42` to Urgent → `WEB-42` shows Urgent.
- **REQ-019** An issue shall have any number of assignees, or none; there is no maximum. Each member added must be active: adding a deactivated or unknown member gets the field error "Choose an active member" (STD-3) and nothing is saved. A deactivated member already assigned stays until someone removes them (REQ-007). Assignees are shown sorted by full name; an issue with none shows Unassigned.
  - REQ-019.1: Sam assigns `WEB-42` to Alex → shows Alex.
  - REQ-019.2: Sam removes the only assignee → shows Unassigned.
  - REQ-019.3: `WEB-42` is assigned to Jo; Sam adds Alex → shows Alex Kim and Jo Park, in that order.
  - REQ-019.4: `WEB-42` is assigned to Alex and Jo; Sam removes Alex → shows only Jo Park.
  - REQ-019.5: Sam tries to add Pat, who is deactivated → field error "Choose an active member"; the assignees are unchanged.
  - REQ-019.6: `WEB-42` is assigned to Sam, since deactivated; Alex adds Jo → saved, and Sam stays as "Sam Lee (deactivated)".
- **REQ-020** An issue shall have 0 to 10 labels from its project. In the label picker, a typed name matching an existing label, ignoring capitals, adds it; any other name creates a Gray label in the project and adds it.
  - REQ-020.1: Sam adds `bug` and `frontend` to `WEB-42` → both shown.
  - REQ-020.2: Sam types `Design`, which doesn't exist in `WEB` yet → label `Design` created in `WEB` and added.
  - REQ-020.3: Sam tries to add an 11th label → "Maximum 10 labels".
  - REQ-020.4: Sam adds `frontend` just as another member deletes it → the toast "That label no longer exists" (STD-9); Sam's other changes are kept.
  - REQ-020.5: Sam types `design` while `Design` exists in `WEB` → `Design` is added; no new label is created.
- **REQ-021** Any member shall be able to create, rename, recolor and delete a project's labels on its Labels page. A label has a name of 1 to 30 characters after trimming, unique within the project ignoring capitals, and one of 8 colors: Gray, Red, Orange, Yellow, Green, Blue, Purple and Pink. Empty gets the field error "Name required", longer "Too long (max 30)", and any other color "Choose a color" (STD-3). Renaming or deleting a label affects every issue in the project that has it; deleting asks for confirmation, naming how many issues have it.
  - REQ-021.1: `bug` is renamed to `defect` → every issue in the project that had `bug` now shows `defect`.
  - REQ-021.2: A member creates `BUG` while `bug` exists in the same project → field error "Label already exists".
  - REQ-021.3: `frontend` is deleted → it's removed from all of the project's issues, and the issues stay otherwise unchanged.
  - REQ-021.4: `bug` exists in `WEB`; a member creates `bug` in `API` → allowed; they're separate labels, and renaming one doesn't change the other.
  - REQ-021.5: Sam deletes `frontend`, which 12 issues have → "Delete frontend? It will be removed from 12 issues."; on confirming, it's deleted.
- **REQ-022** When a member edits an issue description, the system shall save it as Markdown of up to 20,000 characters (empty allowed) and show it formatted (DEC-001, SEC-002). @mentions follow DATA-001, and two members editing at once is handled by STD-8.
  - REQ-022.1: Sam saves a description with a checklist and a code block → shown formatted.
  - REQ-022.2: Description of 20,001 characters → field error "Too long (max 20,000)".
- **REQ-023** When the issue's creator or an admin deletes an issue, the system shall confirm ("Delete WEB-42?" with "“Fix login button” and its comments will be deleted permanently. You can’t undo this."), then permanently delete it with its comments (DATA-002). Its number isn't reused.
  - REQ-023.1: Sam deletes `WEB-42`, which Sam created, and confirms → gone; opening `WEB-42` shows Not found (STD-4).
  - REQ-023.2: Alex, a member, views `WEB-42`, which Sam created → no Delete option (STD-2).
  - REQ-023.3: Alex is writing a comment on `WEB-42` when it's deleted → on save, the toast "This issue was deleted" (STD-9), and Alex's text stays in the box.

**Uses:** Issue, Project, Label, Member · DEC-001 (Markdown) · DATA-001 (mentions), DATA-002 (deletion) · SEC-002 (safe Markdown)

### F-004 Board view

**Release:** R1 · **Priority:** Must

**What and why:** The board shows a project's issues as cards in one column per status, so the team sees the state of the work at a glance and moves it forward by dragging. It's the view a project opens on.

**Flow**

1. A member opens a project, and the board shows one column per status, from Backlog to Canceled.
2. Each card shows the issue ID, title, priority, assignees and labels.
3. The member drags a card to another column, or to a new place in the same column.
4. The system saves the new status and position straight away.
5. The member clicks a card to open the issue.
6. The member clicks **+** at the top of a column to create an issue that starts in that column's status.

**Rules and examples**

- **REQ-024** When a member opens a project, the system shall show its board: one column per status in the REQ-017 order, each headed by its name and issue count. Each column scrolls on its own, and dragging near a column's top or bottom edge scrolls it.
  - REQ-024.1: `WEB` has 3 Backlog and 2 In Progress issues → columns Backlog (3), In Progress (2), In Review (0), Done (0), Canceled (0).
  - REQ-024.2: `WEB` is archived → the board shows no **+** buttons, cards can't be moved, and cards open read-only (REQ-013).
  - REQ-024.3: Backlog has 300 cards → Backlog scrolls on its own while the other columns stay put. (Verify: manual)
- **REQ-025** Each card shall show the issue ID, the title (cut off after 2 lines), the priority, a stack of up to 3 assignee avatars (initials) followed by "+N" for the rest, and up to 3 labels followed by "+N" for the rest. List rows (REQ-036) show assignees the same way.
  - REQ-025.1: `WEB-42` has 5 labels → the card shows 3 labels and "+2".
  - REQ-025.2: `WEB-42` is unassigned with No priority → no avatars or priority icon on the card.
  - REQ-025.3: `WEB-42` has 5 assignees → the card shows 3 avatars and "+2", and its name reads every assignee.
- **REQ-026** When a member drops a card in a new place, the system shall save its status and its place among its neighbours straight away, then refresh the columns involved. If two saves touch the same card, the last wins (STD-8). A failed save returns the card to its old place with a toast (STD-9).
  - REQ-026.1: Sam drags `WEB-42` from Backlog to In Progress → status In Progress; after a reload it's still there.
  - REQ-026.2: The network drops during the save → the card goes back to its old place in Backlog, with the toast "Couldn’t move WEB-42".
  - REQ-026.3: Sam moves `WEB-5` and Alex moves `WEB-9` within In Progress at about the same time → both moves are kept.
  - REQ-026.4: Alex has moved `WEB-42` to Done; Sam, on an older board, drags it to In Review → `WEB-42` is In Review, and Sam's Done and In Review columns refresh.
  - REQ-026.5: Sam drags `WEB-42` after another member deleted it → the toast "This issue was deleted" (STD-9), and the card is removed from Sam's board.
- **REQ-027** Within a column, the system shall keep cards in one shared order that any member can change by dragging. A new issue, or one whose status changes anywhere but the board, goes to the top of its column.
  - REQ-027.1: Sam drags `WEB-9` above `WEB-5` in In Progress → after a reload, Alex also sees `WEB-9` above `WEB-5`.
  - REQ-027.2: Sam drags `WEB-42` from Backlog and drops it between `WEB-5` and `WEB-9` in In Progress → it's In Progress, between those two.
  - REQ-027.3: Sam clicks **+** on Backlog and creates `WEB-43` → it's at the top of Backlog.
  - REQ-027.4: Alex changes `WEB-12` to In Review on the issue page → it's at the top of In Review.
- **REQ-028** The Done and Canceled columns shall show only issues moved there in the last 14 days. Older ones stay reachable through the list view (F-005) and by ID.
  - REQ-028.1: `WEB-10` was moved to Done 20 days ago → not on the board; still found in the list view.
  - REQ-028.2: `WEB-11` was moved to Done 3 days ago → shown in Done.
- **REQ-029** When a member creates an issue with a column's **+** button, the system shall give the new issue that column's status. This is a deliberate exception to REQ-016's starting status.
  - REQ-029.1: Sam clicks **+** on In Review and enters "Update pricing copy" → `WEB-43`, status In Review.
- **REQ-030** Each card shall have a keyboard-reachable **⋯** menu with **Move to** (a status), **Move to top** and **Move to bottom**, which act like a drag. On touch screens this menu is how cards move; dragging needn't work there.
  - REQ-030.1: Sam uses **⋯ → Move to → In Review** on `WEB-42` → `WEB-42` is at the top of In Review.
  - REQ-030.2: Sam uses **⋯ → Move to bottom** on `WEB-5` in In Progress → `WEB-5` is last in In Progress.
  - REQ-030.3: On a phone, Sam moves `WEB-42` to Done with the **⋯** menu → status Done. (Verify: manual)

**Uses:** Issue, Project · REQ-013 (archived), REQ-016 (starting status), REQ-017 (status order) · STD-8, STD-9 · NFR-002, NFR-005

### F-005 List view

**Release:** R1 · **Priority:** Should

**What and why:** A filterable, searchable table of a project's issues, for what the board hides, such as issues finished weeks ago or everything assigned to one person.

**Flow**

1. A member opens a project and switches from **Board** to **List**.
2. The system shows every issue in the project as a row: ID, title, status, priority, assignees, labels and last updated.
3. The member narrows the list with filters for status, assignee, priority and label, or types words to search.
4. The table updates as they filter or type.
5. The member clicks a column heading to sort by it.
6. The member clicks a row to open the issue.

**Rules and examples**

- **REQ-036** The list view shall show every issue in the project, all Done and Canceled ones included, most recently updated first, loading 100 rows at a time as the member scrolls. A title too long for one line is cut off with "…" and shown in full on hover. "Last updated" is the last change to any field or the description; comments and reordering within a column don't count, but a status change by dragging does.
  - REQ-036.1: `WEB` has 120 issues, 40 of them Done → the first 100 rows show, and the other 20 load on scrolling down.
  - REQ-036.2: `WEB-10` was Done 20 days ago → it's in the list (compare REQ-028).
  - REQ-036.3: `WEB` is archived → the list, filters, search and sort all work; rows open read-only (REQ-013).
  - REQ-036.4: A 200-character title → one line ending in "…"; hovering shows the full title. (Verify: manual)
  - REQ-036.5: Sam drags `WEB-9` above `WEB-5` within In Progress → `WEB-9`'s last updated is unchanged; dragging it to In Review does change it.
- **REQ-037** The system shall offer filters for status, assignee, priority and label. The assignee filter lists Unassigned, active members, and deactivated members who still have issues in the project, marked "(deactivated)". It matches an issue that has any of the chosen members among its assignees; Unassigned matches an issue with no assignees. Values within one filter match any; different filters must all match. **Clear filters** removes every filter and the search.
  - REQ-037.1: Status = In Progress and In Review, and Assignee = Sam → only Sam's issues that are in either status.
  - REQ-037.2: Assignee = Unassigned → only issues with no assignee.
  - REQ-037.3: Label = `bug` and `frontend` → issues with either label.
  - REQ-037.4: Nothing matches → "No issues match these filters", with a **Clear filters** button (STD-7) that also empties the search box.
  - REQ-037.5: Jo is deactivated and still assigned to `WEB-7` → the assignee filter offers "Jo Park (deactivated)", and choosing it shows `WEB-7`.
  - REQ-037.6: `WEB-7` is assigned to Sam and Jo, `WEB-8` to Alex → Assignee = Jo shows `WEB-7`; Assignee = Jo and Alex shows both.
- **REQ-038** The search box shall update the list 300 ms after typing stops, showing issues whose ID, title or description contains every typed word, ignoring capitals. Input is plain text, with no wildcards or query syntax. Comments aren't searched.
  - REQ-038.1: "login button" → `WEB-1` "Fix login button", plus any issue whose description has both words.
  - REQ-038.2: "42" or "web-42" → `WEB-42`.
  - REQ-038.3: A word that only appears in a comment → that issue isn't shown.
  - REQ-038.4: "100%" → only issues containing the text "100%"; `%` isn't a wildcard.
- **REQ-039** When a member clicks the ID, Status, Priority or Last updated heading, the system shall sort by that column. Clicking again reverses the order. Status sorts in the REQ-017 order and priority from Urgent down; ties go to the most recently updated.
  - REQ-039.1: Sam clicks Priority → Urgent issues first and No priority last; clicking again → the reverse.
  - REQ-039.2: `WEB-3` and `WEB-7` are both Urgent, and `WEB-7` was updated more recently → `WEB-7` comes first.
- **REQ-040** The system shall keep filters, search and sort in the page address, so a reload or a copied link shows the same view. Unknown values in a link, such as a deleted label, status or username, are ignored, and the rest applies.
  - REQ-040.1: Sam filters Assignee = Alex, sorts by Priority, and sends the link to Alex → Alex opens the same filtered, sorted list.
  - REQ-040.2: A link filters by label `frontend`, which has since been deleted, and by Status = Done → only the Done filter applies.
  - REQ-040.3: A link has `status=Todo` → that value is ignored; the list shows as if no status filter was set.

**Uses:** Issue, Label, Member · REQ-007, REQ-013, REQ-017, REQ-028 · STD-7 · API-004 · NFR-004

### F-006 Comments

**Release:** R1 · **Priority:** Must

**What and why:** Members discuss an issue or a project in a thread of Markdown comments beneath it, which keeps decisions next to the work. An @mention brings a teammate into the conversation.

**Flow**

1. A member opens an issue, or a project's details, and goes to its comments.
2. The member writes a comment in Markdown, @mentioning teammates if needed, and posts it.
3. The system adds it to the thread with the author's name and the time.
4. Anyone mentioned gets an email (F-008).
5. The author can edit or delete their own comment, and an admin can delete any comment.

**Rules and examples**

- **REQ-031** A comment on an issue or project shall be Markdown of 1 to 10,000 characters, shown formatted (DEC-001, SEC-002) with the author's name and initials and when it was posted: relative for the past 7 days ("5 min ago"), then a date, with the exact date and time on hover. Content wider than the comment scrolls sideways inside it, except code, whose long lines wrap so they can be read without scrolling. @mentions follow DATA-001 and double submits follow STD-5.
  - REQ-031.1: Sam posts "Looks good. @alex can you review?" on `WEB-42` → shown with "Sam Lee · just now", and `@alex` is highlighted as a mention.
  - REQ-031.2: The comment box is empty or only spaces → the Post button is disabled.
  - REQ-031.3: A comment of 10,001 characters → field error "Too long (max 10,000)".
  - REQ-031.4: A comment posted 9 days ago → shows its date, such as "Sep 20"; one from a previous year shows "Sep 20, 2025".
  - REQ-031.5: A comment has a 300-character line of code → the line wraps inside the code block; nothing scrolls sideways. (Verify: manual)
- **REQ-032** The system shall show all of an issue's comments below its description, and all of a project's comments below its description on the project details page (REQ-046), with no paging. Each thread is flat (no replies), oldest first.
  - REQ-032.1: Comments posted on `WEB-42` at 09:00 and 09:05 → the 09:00 comment is above.
  - REQ-032.2: Alex comments on project `WEB` → shown on the `WEB` project details page, not on any issue.
  - REQ-032.3: `WEB` is archived → its threads are shown with no comment box and no Edit or Delete options (REQ-013).
  - REQ-032.4: `WEB-42` has 200 comments → all 200 are on the page.
- **REQ-033** When the author edits their own comment, the system shall save the change with the same limits as REQ-031 and mark it "(edited)", with the edit time on hover. Nobody else, including admins, can edit it.
  - REQ-033.1: Sam fixes a typo in their comment → the comment shows "(edited)".
  - REQ-033.2: An admin views Sam's comment → no Edit option (STD-2).
  - REQ-033.3: Sam saves an edit just after an admin deleted that comment → the toast "This comment was deleted" (STD-9), and Sam's text stays in the box.
- **REQ-034** When the author, or an admin, deletes a comment, the system shall ask for confirmation, then remove it permanently from the thread, leaving no trace.
  - REQ-034.1: Sam deletes their own comment and confirms → it's gone for everyone.
  - REQ-034.2: An admin deletes Alex's comment → it's gone.
  - REQ-034.3: Alex, a member, views Sam's comment → no Delete option (STD-2).
  - REQ-034.4: Sam is deactivated → Sam's comments show "Sam Lee (deactivated)", and an admin can still delete them.
- **REQ-035** Leaving a page shall first ask "You have an unsent comment. Leave anyway?" if the comment box holds text, or "You have unsaved changes. Leave anyway?" if an issue or project description editor holds unsaved changes. Closing or reloading the tab shows the browser's own prompt instead. The browser's Back and Forward buttons don't ask.
  - REQ-035.1: Sam types a comment on `WEB-42`, then clicks another project → the prompt appears; Cancel keeps Sam on `WEB-42` with the text intact.
  - REQ-035.2: The comment box is empty → Sam leaves with no prompt.
  - REQ-035.3: Sam edits the `WEB` project description without saving, then clicks My issues → "You have unsaved changes. Leave anyway?".
  - REQ-035.4: Sam edits `WEB-42`'s description without saving, then closes the tab → the browser asks before closing. (Verify: manual)

**Uses:** Comment, Issue, Project, Member · DEC-001 (Markdown) · DATA-001 (mentions) · SEC-002 (safe Markdown) · REQ-007, REQ-013

### F-007 My issues

**Release:** R1 · **Priority:** Should

**What and why:** Each member's assigned issues across active projects, in one place. Members land here after signing in.

**Flow**

1. A member signs in, or clicks **My issues** in the sidebar.
2. The system shows every issue assigned to them in active projects, grouped by status.
3. The member clicks an issue to open it.

**Rules and examples**

- **REQ-041** My issues shall show every issue in active projects that has the signed-in member among its assignees, on one page with no paging, grouped by status in the REQ-017 order with a count per group and empty groups hidden. Done and Canceled show only issues moved there in the last 14 days (as REQ-028). Nobody can view another member's My issues.
  - REQ-041.1: Sam is assigned `API-7` (Backlog), `WEB-42` (In Progress) and `WEB-3` (In Progress) → groups Backlog (1) and In Progress (2).
  - REQ-041.2: Sam's `WEB-10` was moved to Done 20 days ago → not shown.
  - REQ-041.3: Project `API` is archived → `API-7` isn't shown (REQ-013).
  - REQ-041.4: Nothing is assigned to Sam → "Nothing assigned to you. Open a project to find or create issues." (STD-7).
  - REQ-041.5: Sam is assigned 300 open issues → all 300 are on the page, grouped.
  - REQ-041.6: Alex removes Sam from `WEB-42` and adds themselves while Sam has the page open → `WEB-42` stays listed until Sam reloads; opening it shows Alex as assignee. (Verify: manual)
  - REQ-041.7: `WEB-42` is assigned to Sam and Alex → it's in both Sam's and Alex's My issues.
- **REQ-042** Each row shall show the issue ID, title, project name, priority, labels, assignees (as REQ-025, so co-assignees are visible) and last updated; a title or project name too long for one line is cut off with "…" and shown in full on hover. Rows in a group sort by priority from Urgent down, then most recently updated. R1 has no filtering, search or manual ordering here.
  - REQ-042.1: In Progress holds `WEB-3` (Low) and `API-9` (Urgent) → `API-9` comes first.
  - REQ-042.2: Sam clicks `WEB-42` → the issue opens.
  - REQ-042.3: A 200-character title → one line ending in "…"; hovering shows the full title. (Verify: manual)

**Uses:** Issue, Project, Member · REQ-013, REQ-017, REQ-028 · STD-7 · NFR-002

### F-008 Email notifications

**Release:** R1 · **Priority:** Should

**What and why:** Members get an email when they're assigned an issue or @mentioned, so they don't miss work that needs them while the app is closed. Email is the only notification channel in R1, and there are no settings for it.

**Flow**

1. A member assigns an issue to a teammate, or @mentions a teammate in an issue description, a project description or a comment.
2. The system emails that teammate, saying who did what and linking to the issue or project.
3. The teammate clicks the link and lands on the issue or project, signing in first if needed (STD-1).

**Rules and examples**

- **REQ-043** When a member adds assignees to an issue, when creating it or later, the system shall email each newly added assignee other than themselves. The subject is "[WEB-42] Fix login button: assigned to you by Alex Kim", and the body gives the project name and a link to the issue. Members who were already assignees, and members removed, get nothing.
  - REQ-043.1: Alex assigns `WEB-42` to Sam → Sam gets the email.
  - REQ-043.2: Sam assigns `WEB-42` to themselves → no email.
  - REQ-043.3: Alex reassigns `WEB-42` from Sam to Jo → Jo gets the email; Sam gets nothing.
  - REQ-043.4: `WEB-42` is assigned to Sam; Alex adds Jo, Nina and themselves in one save → Jo and Nina each get the email; Sam and Alex get nothing.
- **REQ-044** When a mention (DATA-001) is saved in an issue description, a project description or a comment, the system shall email each mentioned member except the author. The subject is "[WEB-42] Fix login button: Alex Kim mentioned you", or "[WEB] Website: Alex Kim mentioned you" for a project; the body holds the first 500 characters of the text as plain text and a link to it. An edit emails only members not mentioned in the previously saved version, so a mention removed and later added back emails again. Several mentions of one member in one text send one email.
  - REQ-044.1: Alex comments "@sam can you check?" on `WEB-42` → Sam gets the email, with that text and a link to the comment.
  - REQ-044.2: Sam writes `@sam` in their own comment → no email.
  - REQ-044.3: Alex edits a comment that already mentions `@sam` and adds `@jo` → only Jo is emailed.
  - REQ-044.4: One comment mentions `@sam` twice → Sam gets one email.
  - REQ-044.5: Alex mentions `@sam` in a comment on project `WEB` → the email links to the `WEB` project details page.
  - REQ-044.6: Alex mentions `@sam` in the `WEB` project description → Sam gets the email, linking to the `WEB` project details page.
  - REQ-044.7: Alex mentions `@sam` in a comment, edits the mention out, then adds it back → Sam gets a second email.
- **REQ-045** The system shall send a notification 2 to 3 minutes after it's created. Later notifications for the same member about the same issue or project join that email if created before it goes out, without restarting the wait. A notification is dropped if, before sending, the recipient is removed from the issue's assignees, the mention is edited out, its comment is deleted, or the recipient is deactivated; it's still sent if its issue or project is deleted. Failed sends retry as in STD-6. A bounce reported by the email service is logged, not retried, and doesn't affect the action in the app.
  - REQ-045.1: Within 1 minute, Alex assigns `WEB-42` to Sam and mentions `@sam` in a comment on it → Sam gets one email covering both.
  - REQ-045.2: Alex assigns `WEB-42` to Sam, then reassigns it to Jo 30 seconds later → Sam gets nothing; Jo gets one email.
  - REQ-045.3: Alex mentions `@sam`, then edits the mention out within a minute → Sam gets nothing.
  - REQ-045.4: Alex deletes their comment mentioning `@sam` within a minute → Sam gets nothing.
  - REQ-045.5: Sam is deactivated during the wait → Sam's email isn't sent.
  - REQ-045.6: The email service reports that Sam's mailbox doesn't exist → the bounce is logged; nothing is resent.
  - REQ-045.7: Alex assigns `WEB-42` to Sam, and `WEB-42` is deleted a minute later → Sam still gets the email, and its link shows Not found (STD-4).
  - REQ-045.8: Alex mentions `@sam` on `WEB-42` at 10:00 and again at 10:01:30, then at 10:02:30 → one email between 10:02 and 10:03 covers the first two; the third goes in a new email between 10:04:30 and 10:05:30.
- **REQ-053** The system shall give admins a read-only notification status page, `/settings/notifications`, which other members can't open (STD-2). It shows:
  - when the outbox last ran;
  - how many deliveries are pending, how many of those are due, and how long the oldest due one has waited: seconds under a minute, then minutes, hours or days ("40 seconds", "14 min"), or "None" when nothing is due;
  - per channel, the deliveries sent, dropped, failed and bounced in the last 24 hours, each counted once under its current state (sent then bounced counts as bounced);
  - the 20 most recent failed or bounced deliveries, newest first, with the recipient's username, channel, issue ID or project key, attempts and when it failed or bounced.

  It never shows email addresses or notification text (SEC-007). If the outbox hasn't run in the last 2 minutes (OPS-005), it warns "No outbox run for {N} min. Notifications wait in the queue until it runs." ({N} is whole minutes since the last run), or "The outbox has never run. No notifications are sent until it does." if it never has. It loads when opened and when the admin clicks **Refresh**, never by itself.
  - REQ-053.1: The outbox ran 4 seconds ago, and 3 notifications are pending, 1 of them due for 40 seconds → the page shows the last outbox run "just now", 3 pending, 1 due, and 40 seconds for the oldest due.
  - REQ-053.2: In the last 24 hours, 12 emails were sent, 2 dropped, 1 failed and 1 bounced, and one more failed 2 days ago → the Email row shows 12 sent, 2 dropped, 1 failed and 1 bounced.
  - REQ-053.3: Sam's email about `WEB-42` failed after 4 attempts → the recent list shows `sam`, Email, `WEB-42`, 4 and when it failed. Sam's email address and the excerpt appear nowhere on the page or in what the server sends.
  - REQ-053.4: 25 deliveries have failed or bounced → the 20 most recent are listed, newest first.
  - REQ-053.5: The outbox has never run → the last run shows "Never", with the warning "The outbox has never run. No notifications are sent until it does."
  - REQ-053.6: Nothing has failed or bounced → the recent list shows "No failed or bounced notifications."
  - REQ-053.7: An admin has the page open while another notification is sent → the numbers don't change until they click **Refresh**, then the sent count goes up by one.
  - REQ-053.8: Alex, a member, opens `/settings/notifications` → "You don't have permission to do that."
  - REQ-053.9: 2 notifications are pending and neither is due yet → the page shows 2 pending, 0 due, and "None" for the oldest due.
  - REQ-053.10: The outbox last ran 3 minutes ago → the page warns "No outbox run for 3 min. Notifications wait in the queue until it runs."; after a run 4 seconds ago, as in REQ-053.1, there's no warning.

**Uses:** Notification, Issue, Project, Comment, Member · DATA-001 (mentions) · STD-6 · REQ-007 · API-002, API-003, API-004 · SEC-007 · OPS-005

## System

### 6. Standard behaviors

| ID | Situation | What happens |
|---|---|---|
| STD-1 | Not signed in | The page redirects to sign-in, then returns to the page the member asked for once they've signed in, as long as it's a page in this app (SEC-009). Server: a page redirects; an action or route is refused as signed out (`401`). |
| STD-2 | Not allowed | Actions the member can't take are hidden. If reached anyway, the message is "You don't have permission to do that." Server: a page shows that message; an action or route is refused (`403`). |
| STD-3 | Invalid input | The error shows next to the field, the form keeps everything typed, and nothing is saved. Server: an action or route is refused with an error per field (`422`). |
| STD-4 | Item not found | A "Not found" page with a link to My issues. This also covers a project key or issue ID that doesn't exist, such as `WEB-999`. Server: a page renders Not found (`404`); an action or route is refused (`404`). |
| STD-5 | Same action sent twice | The submit button is disabled while saving. Creating an issue or comment carries a request ID, so a retry or double-click never creates two. |
| STD-6 | A service we depend on fails | The only outside service is email. If an invitation or password reset email fails, nothing is saved and the person sees "We couldn’t send the email. Try again." If a notification email fails, the app retries 3 times over about 15 minutes, then logs the failure; the action that caused it still succeeds. |
| STD-7 | Every screen | A loading indicator shows if loading takes more than 300 ms. Empty states name the next action ("No issues yet. Create one."). A region that fails to load shows STD-11's failed state. Speed targets are in section 11. |
| STD-8 | Two members edit the same thing | Single fields such as status, priority, the issue's set of assignees and its set of labels: the last save wins, replacing the whole set. Descriptions: if someone else saved since you opened the editor, nothing is saved. You see "This was changed by [name]. Copy your text and reload.", and your text stays in the editor. |
| STD-9 | A form submission fails | For failures not tied to one field, such as a network or server error, a `403` (STD-2) or a failed invitation or reset email (STD-6), a toast appears for 5 seconds with no dismiss or pause control, and the form keeps everything typed (DEC-006). A network or server error reads "Couldn’t save. Try again." Field errors stay by their fields (STD-3) and the STD-8 conflict message in the editor. |
| STD-10 | The page crashes | A fault in the browser app that leaves nothing usable on the page shows a crash screen in its place: "Something went wrong", "Reloading in {N} s." counting down from 60, and a **Reload** button. At 0 the page reloads by itself. The crash is reported to the server (OPS-008). If this is the 3rd crash in the same browser tab within 10 minutes, the screen shows "Reload to try again." instead of the countdown, and only the button reloads. Anything typed but not saved is lost. |
| STD-11 | Part of a page fails | Each data region of a page loads and fails on its own. A region whose data can't be loaded, or whose display crashes, shows "Couldn’t load {what}." beside a **Try again** button, which loads it again (DEC-006); the rest of the page keeps working. A region's display crashing is reported to the server (OPS-008). {what} names the region: |

**STD-10 examples**
  - STD-10.1: The issue page crashes while Sam reads `WEB-42` → the crash screen shows "Something went wrong" and "Reloading in 60 s.", and the crash is reported once, however long the screen stays.
  - STD-10.2: Sam waits 60 seconds on the crash screen → the page reloads.
  - STD-10.3: Sam clicks **Reload** before the countdown ends → the page reloads at once.
  - STD-10.4: The page crashes for the 3rd time in the same tab within 10 minutes → the screen shows "Reload to try again." with no countdown, and the page reloads only when Sam clicks **Reload**.
  - STD-10.5: A crash while the server renders a page → the same crash screen, and the report carries the server's error reference so the two log lines can be matched.

**STD-11 regions**

| Region | {what} |
|---|---|
| Sidebar projects | projects |
| Board | the board |
| List view | issues |
| My issues | your issues |
| Issue page fields, project details | this issue, this project |
| Comments (issue or project) | comments |
| Labels, project settings, archived projects | labels, this project, archived projects |
| Profile, members, notification status | your profile, members, notification status |

**STD-11 examples**
  - STD-11.1: The comments on `WEB-42` fail to load → the comments region shows "Couldn’t load comments." with **Try again**, while the title, status and other fields show and can be edited.
  - STD-11.2: Sam clicks **Try again** and the comments load → they replace the failed state.
  - STD-11.3: The comments region crashes while showing a comment → only that region shows "Couldn’t load comments.", and the crash is reported once, naming the component that failed.
  - STD-11.4: The board shows its cards, Sam moves one, and reloading the board's data after the save fails → the board shows "Couldn’t load the board." with **Try again**; the move stays saved and the rest of the page keeps working.

**STD-9 examples**
  - STD-9.1: Sam's save fails → one error toast shows, and 5 seconds later it's gone; it has no dismiss or pause control.
  - STD-9.2: A second save fails while the first toast is showing → the new message replaces it, and the 5 seconds start again.
  - STD-9.3: Sam's save fails with a network error or a server error → the toast reads "Couldn’t save. Try again."; any other failure shows the server's message.

### 7. Roles and permissions

| Action | Admin | Member |
|---|---|---|
| See all projects, issues and comments | Yes | Yes |
| Edit own profile | Yes | Yes |
| Change own password | Yes | Yes |
| Open the members page (REQ-051) | Yes | No |
| Open the notification status page (REQ-053) | Yes | No |
| Invite, resend or revoke an invitation | Yes | No |
| Deactivate or reactivate a member | Yes | No |
| Make a member an admin, or remove admin | Yes (the last admin can't be removed) | No |
| Create a project, or edit its name | Yes | No |
| Edit a project description | Yes | Yes |
| Change a project key | No | No |
| Archive, unarchive or delete a project | Yes | No |
| Create and edit issues (status, assignees, priority, labels) | Yes | Yes |
| Delete an issue | Yes | Only issues they created |
| Create, rename, recolor or delete labels | Yes | Yes |
| Comment | Yes | Yes |
| Edit a comment | Own only | Own only |
| Delete a comment | Any | Own only |

There are no private projects. Nobody, including admins, can see or set another member's password. The first admin is created on the welcome screen (OPS-001).

### 8. Data

| Entity | What it holds | Notes |
|---|---|---|
| Member | Email, full name, username, password hash, role (Admin or Member), active or deactivated, notification channels, created at | Created by accepting an invitation (REQ-002) or on the welcome screen (OPS-001). Email and username are unique, ignoring capitals. Never deleted, only deactivated. Notification channels (at least one) are where F-008 notifications go; in R1 every member has Email, the only channel. |
| Invitation | Email, invited by, secret token, expires at, state (Pending, Accepted, Revoked, Expired, Bounced) | Expires 7 days after sending (REQ-001). At most one pending invitation per email. |
| Password reset link | Member, secret token, expires at, used at | Expires 30 minutes after sending (REQ-050). |
| Session | Member, secret token, last active at | Ends 30 days after last activity (REQ-006). |
| Project | Name, key, Markdown description, archived at, next issue number, created at, created by | The key is unique forever, including deleted projects (REQ-009). |
| Label | Project, name, color | Name unique within its project, ignoring capitals. One of 8 preset colors (REQ-021). |
| Issue | Project, number, title, Markdown description, status, priority, assignees (any number of members), labels (0 to 10), board position, created by, created at, last updated, status changed at | Number unique within its project and never reused (REQ-016). Board position is per status column (REQ-027). "Status changed at" drives the 14-day window (REQ-028). |
| Comment | Either an issue or a project, author, Markdown body, created at, edited at | Belongs to exactly one issue or one project. |
| Mention | The text it's in (an issue description, a project description or a comment), the member mentioned | Lets an edit email only new mentions (REQ-044). |
| Notification | Recipient, kind (Assigned or Mentioned), issue or project, who caused it, the issue ID or project key, its title or name, the text excerpt (up to 500 characters), send after, and per notification channel a delivery state (Pending, Sent, Dropped, Failed, Bounced), its number of attempts and when it reached that state | "Send after" is 2 minutes after the recipient's first pending notification about that issue or project (REQ-045). The ID, title and excerpt are fixed when it's created (section 9, Email content). Each channel is delivered, retried and failed on its own. Kept when its issue or project is deleted (REQ-045). |
| Sign-in attempt | Email, IP address, attempted at | Records failed sign-ins and wrong current passwords (REQ-049) for SEC-001. |
| Password reset request | Email, IP address, requested at | Records reset requests for SEC-001. |

- **DATA-001** When a member types `@` in an issue description, a project description or a comment, the system shall suggest active members. A saved `@username` outside code that matches an active member becomes a mention, shown highlighted (not a link, since there are no member pages) with the member's full name on hover, and triggers F-008.
  - DATA-001.1: Description contains `@sam` → shown highlighted, with "Sam Lee" on hover; Sam is mentioned.
  - DATA-001.2: `@nobody` (no such member) → shown as plain text; no mention.
  - DATA-001.3: `@jo`, where Jo is deactivated → plain text; no mention (REQ-007).
  - DATA-001.4: `@sam` inside inline code or a code block → shown as code; no mention.
  - DATA-001.5: `sam@acme.com` or `foo@sam` → plain text; no mention.
  - DATA-001.6: `(@sam)` and `@sam, thanks` → both mention Sam.
- **DATA-002** When a project or issue is deleted, the system shall delete everything that belongs to it: a project takes its issues, labels, comments and mentions with it, and an issue takes its comments and mentions with it. Notifications are kept, so pending ones are still sent (REQ-045). A deleted project's key stays reserved (REQ-009).
  - DATA-002.1: `WEB` is deleted, with 120 issues, 8 labels and 300 comments → all of them are gone from the database, and a new project can't use the key `WEB`.
- **DATA-003** The system shall store all times in UTC and show them in each member's browser time zone.
  - DATA-003.1: A comment saved at 02:00 UTC → a member whose browser is on UTC+7 sees 09:00.
- **DATA-004** The system shall delete these 30 days after they stop being useful: accepted, revoked or expired invitations; used or expired password reset links; ended sessions; sent, dropped, failed or bounced notifications; sign-in attempts (useful for an hour after they're made); and password reset requests (useful for a day).
  - DATA-004.1: A password reset link expired 31 days ago → it's no longer in the database.
  - DATA-004.2: A notification was sent 10 days ago → still stored.

### 9. Interfaces and integrations

| ID | Call or system | Used for |
|---|---|---|
| API-001 | The app's own server actions and route handlers, used only by its own pages | Every feature. They aren't public or documented for outside use. Refusals follow STD-1 to STD-4 (`401`, `403`, `422`, `404`) and STD-8 (`409`); an expired, used or revoked invitation or reset link gets `410` (REQ-002, REQ-050). The exact list of actions and routes is the agent's choice (DEC-002). |
| API-002 | Outgoing email service (a transactional email provider, DEC-003) | Invitations (REQ-001), password reset links (REQ-050) and notifications (F-008). If it fails, see STD-6: a password reset request shows "We couldn’t send the email", and notifications are retried 3 times. |
| API-003 | `POST /webhooks/email` (bounce reports from the email service) | Marking notifications as Bounced (REQ-045.6). It accepts only requests signed by the email service; anything else gets `401`. |
| API-004 | Page addresses: `/sign-in`, `/forgot-password`, `/reset-password?token=…`, `/invite?token=…`, `/welcome`, `/my-issues`, `/project/{KEY}` (board), `/project/{KEY}/list`, `/project/{KEY}/detail`, `/project/{KEY}/labels`, `/project/{KEY}/settings`, `/projects/archived`, `/issue/{ID}`, `/settings/profile`, `/settings/members`, `/settings/notifications` | Links in emails and between members. Keys and IDs are matched ignoring capitals (REQ-016.5). The list view's filters go in the query string (REQ-040). |

API-003 examples:
  - API-003.1: The email service reports a bounce for a notification email sent to Sam → that email shows as Bounced and the bounce is logged; the webhook answers `200`.
  - API-003.2: The email service reports a bounce for Sam's invitation email → the invitation shows as Bounced on the members page.
  - API-003.3: A report with a missing or wrong signature → `401`; nothing changes.
  - API-003.4: A correctly signed report whose timestamp is more than 5 minutes old → `401`; nothing changes.
  - API-003.5: A signed report of another kind, such as "delivered" → `200`; nothing changes.
  - API-003.6: A signed bounce for an email the app doesn't track, such as a password reset → `200`; the bounce is logged as untracked.

**Email content (API-002)**

All emails are plain text. `{…}` are filled in when the email is sent, `{APP_URL}` is the app's address, links are full addresses, and every body ends with a blank line and `— Tracklite`.

**Invitation** (REQ-001)
- Subject: `{Inviter name} invited you to Tracklite`
- Body:
  ```
  {Inviter name} invited you to join their team on Tracklite.

  Accept the invitation: {APP_URL}/invite?token={token}

  This link works once and expires in 7 days. If you weren't expecting this, you can ignore this email.
  ```

**Password reset** (REQ-050)
- Subject: `Reset your Tracklite password`
- Body:
  ```
  Someone asked to reset the password for {email} on Tracklite.

  Choose a new password: {APP_URL}/reset-password?token={token}

  This link works once and expires in 30 minutes. If you didn't ask for this, ignore this email; your password hasn't changed.
  ```

**Notification, one item** (REQ-043, REQ-044)

| Kind | Subject | Body |
|---|---|---|
| Assigned | `[WEB-42] Fix login button: assigned to you by Alex Kim` | `Alex Kim assigned WEB-42 to you in Website.` + blank line + link to the issue |
| Mentioned in a description | `[WEB-42] Fix login button: Alex Kim mentioned you` | `Alex Kim mentioned you in the description of WEB-42 (Website):` + blank line + excerpt + blank line + link to the issue |
| Mentioned in an issue comment | same as above | `…in a comment on WEB-42 (Website):` + excerpt + link to `/issue/WEB-42#comment-{id}` |
| Mentioned in a project description | `[WEB] Website: Alex Kim mentioned you` | `Alex Kim mentioned you in the description of project Website:` + blank line + excerpt + blank line + link to `/project/WEB/detail` (REQ-044.6) |
| Mentioned in a project comment | `[WEB] Website: Alex Kim mentioned you` | `…in a comment on project Website:` + excerpt + link to `/project/WEB/detail#comment-{id}` (REQ-044.5) |

**Notification, combined** (REQ-045, several items in one email)
- Subject: `[WEB-42] Fix login button: {n} updates for you`. Or `[WEB] Website: {n} updates for you` for a project.
- Body: each item's body from the table above, oldest first, separated by a line holding `---` with a blank line before and after it. The `— Tracklite` ending comes once, after the last item.
- The subject uses the issue title and project name from the **newest** item, so a title renamed during the wait shows its latest version.

**The excerpt** (REQ-044): the text with Markdown formatting stripped and whitespace collapsed, cut at 500 characters, with `…` added if it was cut. It's taken when the notification is created, so later edits don't change it.

### 10. Security and privacy

- **SEC-001** The system shall allow, in any 60 minutes, at most 10 failed sign-in attempts per email and 30 per IP address, and at most 5 password reset requests per email and 20 per IP. Wrong current passwords on the profile (REQ-049) count as failed sign-ins, and a successful sign-in doesn't reset the count. Past a limit, it shows the inline message "Too many attempts. Try again later.", signs nobody in even with the right password, and sends nothing, whether or not the email belongs to a member.
  - SEC-001.1: Sam's password is entered wrongly 10 times within an hour, then correctly → the limit message is shown, and Sam isn't signed in.
  - SEC-001.2: Sam requests a 6th reset link within an hour → the limit message is shown, and no email is sent.
  - SEC-001.3: `stranger@x.com` is tried 11 times, or requested for a reset 6 times → the same limit message, so nobody can tell whether the email exists.
- **SEC-002** When showing Markdown, the system shall show raw HTML as text and never run scripts. Links may only use `http`, `https` or `mailto`, and open in a new tab without access to the app's page.
  - SEC-002.1: `<img src=x onerror=alert(1)>` → shown as text; nothing runs.
  - SEC-002.2: `[click](javascript:alert(1))` → shown as plain text, not a link.
- **SEC-003** The system shall create invitation, password reset and session tokens from at least 128 random bits, and store only a hash of each.
  - SEC-003.1: Someone reads the database → none of the stored values works as a link or session, and none reveals a password (SEC-008).
- **SEC-004** The system shall keep the session in a cookie that page scripts can't read, that's sent only over HTTPS outside local development (local development is any run whose `NODE_ENV` isn't `production`), and that's sent on top-level link clicks from other sites but never on cross-site form posts or background requests. It shall reject requests that change data if they come from another site.
  - SEC-004.1: A page on another site submits a form to delete `WEB-42` → rejected; nothing changes.
- **SEC-005** The system shall serve everything over HTTPS, redirecting plain HTTP to HTTPS and telling browsers to use HTTPS only.
  - SEC-005.1: A member opens `http://…/my-issues` → redirected to `https://…/my-issues`. (Verify: ops)
- **SEC-006** The system shall check permissions on the server for every request, not only by hiding buttons (STD-2, section 7).
  - SEC-006.1: A member sends the request that deletes project `WEB` → refused with "You don't have permission to do that."; nothing changes.
- **SEC-007** The system shall never write passwords, tokens, invitation or password reset links, or the text of descriptions and comments into logs. This includes the web server's and reverse proxy's access logs, which leave out the query string of `/invite` and `/reset-password`.
  - SEC-007.1: Sam signs in → the log records "sign-in, member sam", with no password or token.
  - SEC-007.2: Sam opens a password reset link → the access log shows `/reset-password` with no token. (Verify: ops)

  Error lines (OPS-007) and client error reports (OPS-008) follow the same rule, and also leave out request and response bodies, headers, cookies, query strings, full IP addresses and email addresses. An error is logged only by its name, message (cut at 500 characters), code, stack trace and causes; any other property it carries is left out.
  - SEC-007.3: A database query fails while saving Sam's comment → the error line keeps the PostgreSQL error code but not the SQL, its parameters or the comment text.
  - SEC-007.4: An error message contains `sam@example.com` → the line shows `[email]` in its place.
  - SEC-007.5: An error's message is 2,000 characters → the line keeps the first 500.
  - SEC-007.6: An error carries extra properties, such as the request it was sending → the line holds only its name, message, code, stack and causes.
  - SEC-007.7: A client report comes from `203.0.113.57` → the line shows `203.0.113.0`; from `::ffff:203.0.113.57` → `203.0.113.0`; from `2001:db8:85a3:8d3:1319:8a2e:370:7348` → `2001:db8:85a3::`.
- **SEC-008** The system shall store each password only as a salted hash from a slow, memory-hard algorithm: Argon2id with at least 19 MiB of memory, 2 iterations and a parallelism of 1 (the OWASP baseline). A password is never logged, emailed, returned by the API or put in a URL. Password fields hide what's typed and work with password managers.
  - SEC-008.1: Sam and Alex choose the same password → their stored hashes differ, and neither contains the password.
  - SEC-008.2: Any API response about a member → no password or password hash in it.
- **SEC-009** After sign-in, the system shall return the member only to a page in this app. Any other return target, such as another site's address, sends them to My issues.
  - SEC-009.1: A sign-in link whose return target is `https://evil.example` or `//evil.example` → after signing in, Sam lands on My issues.
- **SEC-010** Every page shall be sent with headers that let only the app's own scripts run (a Content Security Policy), stop other sites from showing the app in a frame, and send no referrer to other sites.
  - SEC-010.1: Any page response → includes those three headers.
  - SEC-010.2: Another site puts `/my-issues` in a frame → the browser refuses to show it. (Verify: manual)

**Privacy notes**

- The personal data stored is limited to members' names and work emails.
- Notification emails include up to 500 characters of comment or description text (REQ-044), so the email provider sees that text.
- There's no encryption at rest beyond what the host provides.

**Accepted limitations**

Accepted for a small invite-only team. The sign-in and password reset messages are the same for members and non-members (REQ-047.3, REQ-050.2, SEC-001.3), but:

- Response times for sign-in and reset requests may differ for member emails, hinting at which emails are members. No minimum response time is required.
- During an email-service outage, only a member's email gets "We couldn’t send the email. Try again." (STD-6), revealing that it's a member.
- Anyone who knows a member's email can block their sign-in for up to an hour by using up SEC-001's per-email limit. The member waits, or an admin investigates; there's no permanent lockout.
- Each password check uses about 19 MiB of memory (SEC-008), and SEC-001 limits only failures per hour, so a burst of sign-ins can strain a small server.

### 11. Quality targets

| ID | Target | How measured |
|---|---|---|
| NFR-001 | Test data size: all other targets must hold with 50 projects, 10,000 issues and 50,000 comments. | A seed script that creates this data (the agent writes it) |
| NFR-002 | Every page is usable within 1.5 s of navigation, on broadband with a warm cache. The board holds this with 300 cards in one column, and My issues with 300 assigned issues. | Browser performance panel, on the NFR-001 data |
| NFR-003 | API reads answer in under 300 ms and writes in under 500 ms, for 95% of requests. | Server request timing logs |
| NFR-004 | List-view search and filters update within 500 ms of the 300 ms typing pause (REQ-038). | Browser performance panel, on the NFR-001 data |
| NFR-005 | A dropped card shows in its new place within 100 ms, before the save finishes; REQ-026 rolls it back if the save fails. | Manual check |
| NFR-006 | Browsers: the latest two versions of desktop Chrome, Firefox, Safari and Edge. Phones work but aren't polished (section 3). | Manual check in each browser |
| NFR-007 | Accessibility: every action can be done by keyboard (REQ-030 for the board), focus is always visible, and text contrast meets WCAG 2.2 AA. | Manual keyboard pass; an automated contrast checker such as axe |
| NFR-008 | 95% of password reset emails arrive within 1 minute. | Email provider's delivery logs |
| NFR-009 | Running cost, including hosting, email and domain, stays under $20 per month for the team. | Monthly bills |

There's no uptime target. Hosting, backups and redundancy belong to the deployment, which is maintained outside this repository.

### 12. Stack and constraints

- **Stack:** Next.js (TypeScript), PostgreSQL via Drizzle ORM (its query builder, with raw SQL only where the builder can't express a query). Deployment is maintained outside this repository. Pages use Next.js's App Router: each page is rendered on the server with current data, changes go through server actions, and client components handle interaction, with no client-side data store. Server code is layered (domain, application, infrastructure and read queries) around the bounded contexts of the tech design. Email goes through a transactional email service (API-002). Automated tests are unit and component tests only, using Vitest with React Testing Library on jsdom, run through npm scripts; there are no browser end-to-end tests (DEC-005). Lint uses Biome. UI uses the Track Lite design system (React components styled by its own CSS classes and design tokens), with React Aria Components for complex interactive widgets.
- **Commands:** build, test and lint commands live in the npm scripts in `package.json`. `CLAUDE.md` lists them for agents.
- **Boundaries:**
  - This spec is the source of truth for product behavior.
  - Permission checks live in one server-side layer used by every read and write (SEC-006).
  - Each user action is saved in one database transaction together with the events it records for notifications (an outbox). Emails are sent afterwards by the outbox run, a route of the app that the deployment calls every minute, which also handles the wait (REQ-045).
  - Issues, project descriptions and comments carry a version number, used to detect stale saves (STD-8).
  - Markdown is rendered by one shared, sanitising renderer (SEC-002) and nowhere else.
  - There are no real-time updates; pages show current data when they load.
  - There are two environments: local development and production. No feature flags.
- **Agent's choices:**
  - DEC-002 (actions and routes): one server action per user action, and route handlers only for callers that aren't the app's pages (the outbox run, the webhook, the health checks, browser error reports); refusals with the STD-1 to STD-4 meanings, and a request ID on creates (STD-5). Also: a `429`-style refusal from sign-in and reset-link requests past a SEC-001 limit, and a `503`-style refusal from reset-link requests and sending or resending an invitation when the email couldn't be sent (STD-6). Everything needs a session except sign-in, sign-out (which succeeds either way), requesting and using a reset link, looking up and accepting an invitation, the first-admin setup (OPS-001), browser error reports (OPS-008), the webhook (API-003), the health checks (OPS-005) and the outbox run, which needs its own secret instead. Reset-link requests and sending or resending an invitation are exempt from NFR-003's 500 ms write limit, since STD-6 needs the email service's result before answering.
  - DEC-003 (email provider): it must have an HTTP API and bounce webhooks (API-003), fit within NFR-009's budget, send from the team's domain with SPF and DKIM, and keep its API key only in server config (OPS-006). If no provider fits, stop and ask.
  - DEC-004 (background jobs): no separate worker process and no paid queue service. Pending work is kept in PostgreSQL and done by a route of the app that the deployment calls every minute, so a restart loses no pending notification.

### 13. Release and operations

Deploys, rollbacks, backups, log retention and uptime monitoring are part of the deployment, which is maintained outside this repository. This section covers only what the app itself provides.

- **OPS-001** While no members exist, the system shall show a welcome screen to anyone who opens the app signed out, which creates the first admin. The welcome screen first asks for the setup secret, which the site owner sets as `SETUP_SECRET` in server config (OPS-006). Only after the right secret does it ask for an email, full name, username (REQ-003) and the password twice (REQ-048); a second password that differs gets the field error "Passwords don’t match" and nothing is sent. Creating the admin signs them in and opens My issues. There is no email check for this account. The secret must be at least 32 characters, or the app refuses to start, and it's compared in constant time. Once any member exists, the welcome screen and its endpoints refuse.
  - OPS-001.1: Fresh install, the right secret, then `owner@x.com`, "Sam Lee", `Sam` and a valid password twice → admin `sam` created, signed in, My issues opens; signing out and back in with that email and password works.
  - OPS-001.2: Members already exist → opening `/welcome` goes to sign-in, and a setup request is refused with "Setup already done"; nothing changes.
  - OPS-001.3: A wrong secret → "Wrong setup secret"; the profile fields stay hidden, and nothing is saved.
  - OPS-001.4: `SETUP_SECRET` isn't set → the welcome screen says "Setup isn't enabled. Set SETUP_SECRET on the server and restart."; nothing is saved.
  - OPS-001.5: Fresh install, someone opens `/projects` → the welcome screen is shown instead of sign-in.
  - OPS-001.6: `SETUP_SECRET` is 20 characters → the app refuses to start, naming `SETUP_SECRET`.
  - OPS-001.7: Two setup requests with the right secret arrive at the same moment → one admin is created; the other gets "Setup already done".
- **OPS-005** The app shall provide `/health` and `/health/worker` for an external uptime check. `/health` answers `200` only when the database responds. `/health/worker` answers `503` when the outbox hasn't run in the last 2 minutes (or never has), when the oldest due pending notification delivery has waited more than 10 minutes, or when an event has waited more than 10 minutes to become notifications; otherwise it answers `200`. Neither shows anything about members or notifications.
  - OPS-005.1: The database stops → `/health` returns `503`.
  - OPS-005.2: The last outbox run was 3 minutes ago → `/health/worker` returns `503`.
  - OPS-005.3: The outbox has never run → `/health/worker` returns `503`.
  - OPS-005.4: The outbox ran 10 seconds ago, but the oldest due pending delivery has waited 11 minutes → `/health/worker` returns `503`.
  - OPS-005.5: The outbox ran 10 seconds ago, and the oldest due pending delivery has waited 1 minute, or nothing is due → `/health/worker` returns `200`. A delivery waiting for a retry isn't due yet, so it doesn't count.
  - OPS-005.6: The outbox ran 10 seconds ago, but an event recorded 11 minutes ago still hasn't become notifications, because turning it into them keeps failing → `/health/worker` returns `503`.
- **OPS-006** Secrets, such as the email API key and the database password, shall live in server config, never in the repository.
  - OPS-006.1: A search of the repository for the email API key → no match.
- **OPS-007** The system shall log each unexpected server error once, as one JSON line on the process's standard error, at the place that turns the fault into an answer: a failed page, action or route, a failed step of the outbox run, a script that can't start, or a failed email send. Each line names where it happened (`source`) and what failed (`event`), and follows SEC-007. The tech design (4.8) lists every source and event. Expected outcomes, such as a `404` or a wrong password, aren't errors and get no error line.
  - OPS-007.1: Any error line → one line of JSON whose keys start `level`, `time`, `source`, `event`, and end with `error`.
  - OPS-007.2: Code throws a string or a plain object instead of an error → the line still has an `error` with a name and message.
  - OPS-007.3: An error has a cause, which has a cause, which has a cause → the line keeps the first 2 levels of causes.
  - OPS-007.4: An action fails unexpectedly → one `request-failed` line with the method and route (no query string), the action's own `call` line names the member's username, and the browser shows STD-9's toast.
  - OPS-007.5: Rendering a page, `/health` or `/webhooks/email` fails unexpectedly → one `request-failed` line with the method, the route and the error reference.
  - OPS-007.6: One notification delivery fails unexpectedly → one `delivery-failed` line with the delivery's id and no recipient or text, and the outbox run goes on with the next delivery.
  - OPS-007.7: The email service answers `503` → one `bad-status` line with its host and status, and no address, key or email text; an invitation then answers `503` with nothing saved (STD-6).
  - OPS-007.8: The email service doesn't answer within 10 seconds → one `fetch-failed` line.
  - OPS-007.9: A script, such as the migrations, fails to start → one `start-failed` line, and it exits with status 1.
- **OPS-008** The browser app shall report its own errors to the server, which logs each report as one error line (OPS-007) with source `client`. It reports uncaught errors, page crashes (STD-10) and region crashes (STD-11). A report is accepted from the app's own pages whether or not someone is signed in; another site's report is refused (SEC-004). The line holds the error, the page path without its query string, the app build, the failing component, the browser and device type, the time zone, the time of the error, the masked IP address (SEC-007.7), and the member's username, taken only from the session. Nothing is stored in the database. The server always answers `204` for a well-formed report, even past the limit: at most 30 reports in 10 minutes per member, or per IP address when signed out, are logged, and later ones are dropped. The browser sends each distinct error once and at most 20 reports an hour per tab, holds reports while offline and sends them when back online, and never shows the member anything about a report or its failure.
  - OPS-008.1: Sam's page throws an uncaught error → one `client` line, event `uncaught`, naming member `sam`, the page path, browser and device, and the server answers `204`.
  - OPS-008.2: A report names another member in its body → the line names the member from the session, or nobody when signed out.
  - OPS-008.3: A report's browser identification is 1,000 characters → the line keeps the browser and device names and at most 300 characters of it.
  - OPS-008.4: A 31st report arrives from Sam within 10 minutes → `204`, and nothing is logged.
  - OPS-008.5: A report with a missing or over-long field → `422`; one sent by another site → `403`.
  - OPS-008.6: The same error is thrown 50 times on one page → one report; 25 different errors in an hour → 20 reports, and the count starts again an hour later.
  - OPS-008.7: An error happens while the browser is offline → the report is sent when it's back online, and its time is when the error happened, not when it was sent.
  - OPS-008.8: The report itself fails to send → nothing is shown, retried or thrown.

## Appendix: Decisions and changes

**Resolved decisions**

| ID | Decision | Why |
|---|---|---|
| DEC-001 | R1 descriptions and comments use GitHub-flavoured Markdown (tables, task lists, strikethrough and autolinks), shown formatted. Task-list checkboxes are shown but can't be ticked in the formatted view; members edit the text instead. | It's normal for the team and gives a clean path to rich text (F-010). |
| DEC-005 | Test tools: Vitest with React Testing Library on jsdom, run through npm scripts, for every example not marked manual or ops. Server tests run against a real test PostgreSQL database. There are no browser end-to-end tests; shared screen states are checked by component tests. | The owner chose one fast test setup with no browser end-to-end tool. |
| DEC-006 | Generic error copy: a network or server error toast reads "Couldn’t save. Try again." (STD-9), and a region that fails to load reads "Couldn’t load {what}." beside **Try again** (STD-11). The STD-9 toast keeps its fixed 5 seconds with no dismiss or pause control. | The owner chose short, plain copy, and kept the fixed toast timing deliberately despite WCAG 2.2 timing guidance. |

**Changelog**

- **0.41 (2026-11-30):** From the Notion-Linear redesign (owner decisions C22–C44, 2026-11-30; T01). REQ-051's member rows show the date each member joined (new REQ-051.4). Every other conflict between the redesign and this spec was decided in the spec's favour, so no other rule changes; the redesign's layout changes are in tech design §6.
- **0.40 (2026-11-05):** Server-rendered pages and an outbox (owner decision, 2026-11-05; H01). Section 12's stack line drops the client-side router and data store for the App Router with server actions and layered server code; its boundaries send emails from the outbox run. API-001 is the app's own server actions and route handlers; STD-1 to STD-4 say what a page, an action and a route do; DEC-002 lists actions and routes instead of endpoints. DEC-004: no worker process; a route the deployment calls every minute does the background work. REQ-045 sends 2 to 3 minutes after a notification is created (REQ-045.8's times widened). REQ-053 and OPS-005 name the outbox run instead of the worker, with new copy ("No outbox run for {N} min…", "The outbox has never run…"); OPS-005 also fails on an event stuck for 10 minutes (new OPS-005.6). STD-11 drops "keeps showing data if a later refresh fails" (STD-11.4 rewritten), since a server-rendered region has no old copy. REQ-035: Back and Forward don't ask. SEC-004.1 and SEC-006.1 no longer name a status code; OPS-007 names pages, actions and the outbox run (OPS-007.4, OPS-007.6, OPS-007.9); STD-10.5 says a page instead of the page shell.
- **0.39 (2026-10-30):** OPS-001 names the welcome screen's copy for a mismatched second password: the field error "Passwords don’t match", checked in the browser before anything is sent (W02).
- **0.38 (2026-10-30):** First-admin setup moves from a command to a welcome screen (owner decision, 2026-10-30). OPS-001 is rewritten: while no members exist, signed-out visitors see a welcome screen that asks for the `SETUP_SECRET` from server config, then the profile and password, and signs the new admin in (new OPS-001.1 to OPS-001.7, now automated instead of `(Verify: ops)`). The setup command is removed. DEC-002 lists the setup endpoints as needing no session; API-004 adds `/welcome`; section 7 and the Member entity now name the welcome screen.
- **0.37 (2026-10-29):** Error handling (owner's Glance error-handling rules, 2026-10-29). SEC-007 extends to error lines and client reports (new SEC-007.3 to SEC-007.7). New OPS-007 (one JSON error line per fault, at the boundary that answers it) and OPS-008 (the browser reports its errors to the server). New STD-10 (crash screen with a 60-second reload) and STD-11 (each data region fails on its own); STD-7 and DEC-006 now point to STD-11, whose button reads **Try again** and whose message names the region instead of "Couldn’t load this." beside Retry.
- **0.36 (2026-10-26):** Long lines in a code block wrap instead of scrolling sideways (REQ-031, REQ-031.5), because a sideways scroller that can't take keyboard focus (Safari) can't be read by keyboard (NFR-007, found by L02).
- **0.35 (2026-10-26):** My issues rows show the assignee stack (REQ-042), so a member sees who shares an issue (REQ-041.7). Board cards, list rows and My issues rows name every assignee in their accessible name ("assigned to Alex Kim, Nina Shah", or "unassigned").
- **0.34 (2026-10-26):** Multiple assignees (owner decision, 2026-10-25; no maximum, owner decision, 2026-10-26). An issue has any number of assignees: REQ-019 (new REQ-019.3 to REQ-019.6), REQ-016 (New issue can set assignees, new REQ-016.6), REQ-025 (an avatar stack of up to 3 and "+N", new REQ-025.3), REQ-037 (the Assignee filter matches any assignee, new REQ-037.6), REQ-041 (new REQ-041.7), REQ-043 (each newly added assignee is emailed, new REQ-043.4), REQ-045 (dropped when the recipient is removed), REQ-007.2, REQ-008.2, STD-8 (the assignee set is one field) and section 8.
- **0.33 (2026-10-25):** Editorial; no behaviour changes. Examples are automated unless marked, so `(Verify: auto)` is dropped. Empty "Exceptions to standard behaviors" lines, the section 4 table and changelog entries before 0.30 are condensed. Rule wording tightened.
- **0.32 (2026-10-23):** From the design refresh (C2). Project details shows the open-issue count, the count per status and "Created {date} by {name}" (REQ-046, new REQ-046.3 and REQ-046.4). A project now records the admin who created it (section 8); projects created earlier show only the date.
- **0.31 (2026-10-22):** From the design refresh. REQ-053 warns when the worker hasn't finished a pass in the last 2 minutes or has never run, using OPS-005's threshold (REQ-053.5 extended, new REQ-053.10). REQ-041.4's empty My issues copy names the next action: "Nothing assigned to you. Open a project to find or create issues." (STD-7). The "Couldn’t …" messages use a curly apostrophe: "Couldn’t load this.", "Couldn’t save. Try again.", "Couldn’t move WEB-42" and "We couldn’t send the email. Try again." (REQ-001, REQ-026.2, STD-6, STD-7, STD-9, API-002, DEC-006).
- **0.30 (2026-10-22):** Deployment leaves the repository. OPS-002 (deploy), OPS-003 (backups) and OPS-004 (rollback) are removed. OPS-005 keeps the two health endpoints but no longer sets up the uptime checker or its emails (OPS-005.6 removed). OPS-006 drops log rotation. Section 3 drops the single-VPS limitation and backups as the data export.
- **0.2 to 0.29 (2026-09-29 to 2026-10-12):** see `git log -p -- docs/tracklite-spec.md`. Notable: 0.8 replaced magic-link sign-in with passwords (REQ-004 and REQ-005 superseded), and 0.9 was the review and technical-design pass.

**Superseded items**

- **REQ-004** (requesting a magic link by email, 15-minute single-use link) and its examples REQ-004.1 to REQ-004.3: superseded in 0.8 by REQ-047 (password sign-in) and REQ-050 (password reset link).
- **REQ-005** (the magic-link landing page and Sign in button) and its examples REQ-005.1 to REQ-005.5: superseded in 0.8 by REQ-047 and REQ-050.
- **Magic link** (glossary term and section 8 entity): superseded in 0.8 by Password reset link.
