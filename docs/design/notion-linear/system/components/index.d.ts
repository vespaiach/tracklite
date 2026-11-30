/** Notion-Linear-Tailwind: components are Tailwind v4 utility recipes (see each component README); this file types the icon helper in components/bundle.js. */
export type IconName = 'search' | 'plus' | 'filter' | 'display' | 'list' | 'board' | 'inbox' | 'user' | 'issues' | 'settings' | 'chevron-down' | 'chevron-right' | 'x' | 'check' | 'more' | 'at' | 'attach' | 'arrow-up' | 'arrow-right' | 'bell' | 'mail' | 'link' | 'tag' | 'users' | 'comment' | 'edit' | 'sort';
export type Status = 'backlog' | 'todo' | 'progress' | 'done' | 'canceled';
export type Priority = 'urgent' | 'high' | 'medium' | 'low' | 'none';
export interface NotionLinearHelpers {
  /** 16px outline icon as an SVG string, stroke = currentColor. */
  icon(name: IconName): string;
  /** 14px status icon with aria-label. */
  status(status: Status): string;
  /** 16px priority icon with aria-label. */
  priority(priority: Priority): string;
  /** Fills every element with a data-i="<icon|status-x|priority-x>" attribute under root. */
  hydrate(root?: ParentNode): void;
  STATUS_NAMES: Record<Status, string>;
  PRIORITY_NAMES: Record<Priority, string>;
}
declare global { interface Window { NotionLinear: NotionLinearHelpers } }
