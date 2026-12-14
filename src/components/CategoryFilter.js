import { ALL_CATEGORIES } from '../api/restClient';
import { categoryLabel } from '../utils/format';

export const CATEGORIES = [ALL_CATEGORIES, 'cardio', 'fuerza', 'hiit', 'flexibilidad'];

function CategoryFilter({ selected, onChange }) {
  return (
    <div className="filter" role="group" aria-label="Filtrar por categoría">
      {CATEGORIES.map((category) => (
        <button
          key={category}
          type="button"
          className={`chip ${selected === category ? 'chip--active' : ''}`}
          aria-pressed={selected === category}
          data-testid={`category-${category}`}
          onClick={() => onChange(category)}
        >
          {category === ALL_CATEGORIES ? 'Todas' : categoryLabel(category)}
        </button>
      ))}
    </div>
  );
}

export default CategoryFilter;
