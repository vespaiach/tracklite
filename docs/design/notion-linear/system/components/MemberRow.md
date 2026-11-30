# MemberRow

A person on the team, or a pending invite, in Settings → Members. Tracklite is invite-only, so this is the only way in.

**Consumer provides:** member (name, handle, joined date, role) or invite (email, inviter, expiry); role options; handlers.

- Invite form on top: email field, role `Menu` (Admin, Member), primary Send invite.
- Rows: 28px avatar, name in `ink` at 500, handle and joined date in `ink-tertiary`, role as a ghost dropdown, More menu (Remove from team, in `danger`).
- Pending invites: dashed avatar with a mail glyph, gray Pending label, Resend and revoke.
- Only admins see role menus and invite controls; members see a read-only list.

## Tailwind classes

- **Row:** `flex items-center gap-3 border-b border-line-soft py-2`
- **Name:** `font-medium text-ink`
- **Handle / meta:** `text-caption text-ink-tertiary`
- **Role menu button (add to ghost sm Button):** `font-normal text-ink-body`
