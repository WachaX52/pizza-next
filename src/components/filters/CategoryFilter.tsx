'use client';

interface CategoryFilterProps {
  categories: string[];
  selectedCategory?: string;
  onChange: (category: string | undefined) => void;
  className?: string;
  categoryLabels?: Record<string, string>;
}

const DEFAULT_LABELS: Record<string, string> = {
  all: 'Всі категорії',
  classic: 'Класичні',
  meat: 'М\'ясні',
  cheese: 'Сирні',
  vegetarian: 'Вегетаріанські',
  spicy: 'Гострі',
  seafood: 'Морські',
  soft: 'Безалкогольні',
  juice: 'Соки',
  water: 'Вода',
  beer: 'Пиво',
  wine: 'Вино',
};

export function CategoryFilter({
  categories,
  selectedCategory,
  onChange,
  className = '',
  categoryLabels = DEFAULT_LABELS,
}: CategoryFilterProps) {
  const selectedLabel =
    categoryLabels[selectedCategory || 'all'] || categoryLabels['all'];

  return (
    <div className={`relative ${className}`}>
      <select
        value={selectedCategory || 'all'}
        onChange={(e) =>
          onChange(e.target.value === 'all' ? undefined : e.target.value)
        }
        className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white text-sm appearance-none cursor-pointer hover:border-[#FF8533]/50 transition-colors focus:outline-none focus:ring-2 focus:ring-[#FF8533] focus:border-transparent"
      >
        <option value="all">Всі категорії</option>
        {categories.map((category) => (
          <option key={category} value={category}>
            {categoryLabels[category] || category}
          </option>
        ))}
      </select>
      <svg
        className="absolute right-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
      </svg>
    </div>
  );
}
