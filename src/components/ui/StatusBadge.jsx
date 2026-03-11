import { STATUSES, URGENCY_LEVELS } from '../../data/categories';

export function StatusBadge({ status }) {
  const s = STATUSES.find(x => x.id === status) || STATUSES[0];
  return (
    <span className={"inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold border " + s.color}>
      <span className={"w-1.5 h-1.5 rounded-full " + s.dot}></span>
      {s.label}
    </span>
  );
}

export function UrgencyBadge({ urgency }) {
  const u = URGENCY_LEVELS.find(x => x.id === urgency) || URGENCY_LEVELS[0];
  return (
    <span className={"inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold " + u.color}>
      <span className={"w-1.5 h-1.5 rounded-full " + u.dot}></span>
      {u.label}
    </span>
  );
}