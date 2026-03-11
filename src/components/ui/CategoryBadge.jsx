import { CATEGORIES } from '../../data/categories';

export function CategoryBadge({ category }) {
  const cat = CATEGORIES.find(c => c.id === category);
  if (!cat) return null;
  return (
    <span className={"inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-medium border " + cat.color}>
      <span>{cat.icon}</span>
      {cat.label}
    </span>
  );
}