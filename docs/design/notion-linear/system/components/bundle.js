/* Notion-Linear-Tailwind helpers: icons as inline SVG with currentColor and Tailwind classes. No framework, no network. */
(function () {
  var S = {
    search: '<circle cx="7" cy="7" r="4.5"/><path d="M10.5 10.5L14 14"/>',
    plus: '<path d="M8 3v10M3 8h10"/>',
    filter: '<path d="M2.5 4h11M4.5 8h7M6.5 12h3"/>',
    display: '<path d="M2.5 5h6.5M12 5h1.5M2.5 11h1M6.5 11h7"/><circle cx="10.5" cy="5" r="1.5"/><circle cx="5" cy="11" r="1.5"/>',
    list: '<path d="M5.5 4h8M5.5 8h8M5.5 12h8M2.5 4h.01M2.5 8h.01M2.5 12h.01"/>',
    board: '<rect x="2.5" y="2.5" width="4.5" height="11" rx="1"/><rect x="9" y="2.5" width="4.5" height="7" rx="1"/>',
    inbox: '<path d="M2.5 9.5l1.6-5.2a1 1 0 0 1 1-.8h5.8a1 1 0 0 1 1 .8l1.6 5.2v3a1 1 0 0 1-1 1h-9a1 1 0 0 1-1-1z"/><path d="M2.5 9.5h3l1 1.5h3l1-1.5h3"/>',
    user: '<circle cx="8" cy="5.5" r="2.5"/><path d="M3 13.5c.8-2.4 2.8-3.5 5-3.5s4.2 1.1 5 3.5"/>',
    issues: '<path d="M8 2.5l5.5 3-5.5 3-5.5-3z"/><path d="M2.5 8.5l5.5 3 5.5-3"/><path d="M2.5 11.3l5.5 3 5.5-3"/>',
    settings: '<circle cx="8" cy="8" r="2"/><circle cx="8" cy="8" r="4.5"/><path d="M8 1.5v2M8 12.5v2M1.5 8h2M12.5 8h2"/>',
    'chevron-down': '<path d="M4.5 6.5L8 10l3.5-3.5"/>',
    'chevron-right': '<path d="M6.5 4.5L10 8l-3.5 3.5"/>',
    x: '<path d="M4.5 4.5l7 7M11.5 4.5l-7 7"/>',
    check: '<path d="M3.5 8.5l3 3 6-7"/>',
    more: '<circle cx="3.5" cy="8" r=".9" fill="currentColor"/><circle cx="8" cy="8" r=".9" fill="currentColor"/><circle cx="12.5" cy="8" r=".9" fill="currentColor"/>',
    at: '<circle cx="8" cy="8" r="2.5"/><path d="M10.5 8v1a2 2 0 0 0 4 0V8a6.5 6.5 0 1 0-2.6 5.2"/>',
    attach: '<path d="M13 7.5l-5 5a3 3 0 0 1-4.3-4.2l5.3-5.3a2 2 0 0 1 2.9 2.8L6.6 11a1 1 0 0 1-1.4-1.4l4.6-4.6"/>',
    'arrow-up': '<path d="M8 13V3.5M4 7.5l4-4 4 4"/>',
    'arrow-right': '<path d="M3 8h10M9 4l4 4-4 4"/>',
    bell: '<path d="M4 11V7a4 4 0 0 1 8 0v4l1 1.5H3z"/><path d="M6.5 14h3"/>',
    mail: '<rect x="2" y="3.5" width="12" height="9" rx="1.5"/><path d="M2.5 4.5L8 9l5.5-4.5"/>',
    link: '<path d="M7 9a2.5 2.5 0 0 0 3.5 0l2-2A2.5 2.5 0 0 0 9 3.5l-.7.7"/><path d="M9 7a2.5 2.5 0 0 0-3.5 0l-2 2A2.5 2.5 0 0 0 7 12.5l.7-.7"/>',
    tag: '<path d="M2.5 3.5v4l6 6 5-5-6-6h-4a1 1 0 0 0-1 1z"/><circle cx="5.5" cy="5.5" r=".8" fill="currentColor"/>',
    users: '<circle cx="6" cy="5.5" r="2.2"/><path d="M2 13c.6-2 2.1-3 4-3s3.4 1 4 3"/><path d="M10.5 3.4a2.2 2.2 0 0 1 0 4.2M12 10.2c1 .4 1.7 1.3 2 2.8"/>',
    comment: '<path d="M3 3.5h10a1 1 0 0 1 1 1v6a1 1 0 0 1-1 1H7l-3 2.5v-2.5H3a1 1 0 0 1-1-1v-6a1 1 0 0 1 1-1z"/>',
    edit: '<path d="M10.5 3l2.5 2.5-7 7H3.5V10z"/>',
    'sort': '<path d="M5 3v10M2.5 10.5L5 13l2.5-2.5M11 13V3M8.5 5.5L11 3l2.5 2.5"/>'
  };
  function wrap(inner, vb, cls, extra) {
    return '<svg class="shrink-0 ' + (cls || '') + '" viewBox="0 0 ' + vb + ' ' + vb + '" width="' + vb + '" height="' + vb + '" aria-hidden="true" ' + (extra || '') + '>' + inner + '</svg>';
  }
  function icon(n) {
    return wrap(S[n] || S.more, 16, 'size-4', 'fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"');
  }
  var ST = {
    backlog: '<circle cx="7" cy="7" r="5.5" fill="none" stroke="currentColor" stroke-width="1.5" stroke-dasharray="2.15 2.15"/>',
    todo: '<circle cx="7" cy="7" r="5.5" fill="none" stroke="currentColor" stroke-width="1.5"/>',
    progress: '<circle cx="7" cy="7" r="5.5" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M7 3.5a3.5 3.5 0 0 1 0 7z" fill="currentColor"/>',
    done: '<circle cx="7" cy="7" r="6.25" fill="currentColor"/><path d="M4.4 7.2l1.8 1.8 3.4-3.7" fill="none" stroke="var(--bg-raised)" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>',
    canceled: '<circle cx="7" cy="7" r="6.25" fill="currentColor"/><path d="M5 5l4 4M9 5l-4 4" fill="none" stroke="var(--bg-raised)" stroke-width="1.5" stroke-linecap="round"/>'
  };
  var STATUS_NAMES = { backlog: 'Backlog', todo: 'Todo', progress: 'In progress', done: 'Done', canceled: 'Canceled' };
  function status(s) {
    return wrap(ST[s] || ST.todo, 14, 'size-3.5 text-status-' + s, 'role="img" aria-label="' + (STATUS_NAMES[s] || s) + '"').replace('aria-hidden="true" ', '');
  }
  function bars(n) {
    var h = [5, 8, 11], out = '';
    for (var i = 0; i < 3; i++) out += '<rect x="' + (2 + i * 4.5) + '" y="' + (13.5 - h[i]) + '" width="3" height="' + h[i] + '" rx="1" fill="var(' + (i < n ? '--priority-on' : '--priority-off') + ')"/>';
    return out;
  }
  var PR = {
    none: '<rect x="2" y="7.25" width="3" height="1.5" rx=".75" fill="var(--priority-on)"/><rect x="6.5" y="7.25" width="3" height="1.5" rx=".75" fill="var(--priority-on)"/><rect x="11" y="7.25" width="3" height="1.5" rx=".75" fill="var(--priority-on)"/>',
    urgent: '<rect x="1.5" y="1.5" width="13" height="13" rx="3" fill="var(--priority-urgent)"/><rect x="7.25" y="4" width="1.5" height="5" rx=".75" fill="var(--on-accent)"/><rect x="7.25" y="10.5" width="1.5" height="1.5" rx=".75" fill="var(--on-accent)"/>',
    high: bars(3), medium: bars(2), low: bars(1)
  };
  var PR_NAMES = { none: 'No priority', urgent: 'Urgent', high: 'High', medium: 'Medium', low: 'Low' };
  function priority(p) {
    return wrap(PR[p] || PR.none, 16, 'size-4', 'role="img" aria-label="' + (PR_NAMES[p] || p) + '"').replace('aria-hidden="true" ', '');
  }
  function hydrate(root) {
    var els = (root || document).querySelectorAll('[data-i]');
    for (var i = 0; i < els.length; i++) {
      var n = els[i].getAttribute('data-i');
      els[i].innerHTML = n.indexOf('status-') === 0 ? status(n.slice(7)) : n.indexOf('priority-') === 0 ? priority(n.slice(9)) : icon(n);
    }
  }
  window.NotionLinear = { icon: icon, status: status, priority: priority, hydrate: hydrate, STATUS_NAMES: STATUS_NAMES, PRIORITY_NAMES: PR_NAMES };
  if (document.readyState !== 'loading') hydrate(); else document.addEventListener('DOMContentLoaded', function () { hydrate(); });
})();
