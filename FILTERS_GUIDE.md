# 🎯 КВИК-ГАЙД ФИЛЬТРАЦИИ ТОВАРОВ

## 🚀 Как использовать новые фильтры

### На странице Пиц (`/`)

```tsx
import { useFiltersStore } from '@/store/filters.store';

export default function PizzasPage() {
  const { pizzaFilters, setPizzaSearch, setPizzaCategory, ... } = useFiltersStore();
  
  // Изменить поиск
  setPizzaSearch('маргарита');
  
  // Изменить категорию
  setPizzaCategory('meat');
  
  // Установить диапазон цены
  setPizzaPriceRange(200, 300);
  
  // Изменить сортировку
  setPizzaSort('price-asc');
  
  // Сбросить все фильтры
  resetPizzaFilters();
}
```

### На странице Напоев (`/drinks`)

```tsx
const { drinkFilters, setDrinkSearch, setDrinkCategory, ... } = useFiltersStore();
// Аналогично как для пиц
```

---

## 📚 API Сервис

### Получить товары
```tsx
import { productsService } from '@/services/products.service';

// Получить все пиці
const pizzas = await productsService.getPizzas();

// С фильтрами
const filtered = await productsService.getPizzas({
  search: 'маргарита',
  category: 'classic',
  minPrice: 200,
  maxPrice: 300,
  sortBy: 'price-asc'
});

// Получить напої
const drinks = await productsService.getDrinks();
```

### Получить метаданные
```tsx
// Категории
const pizzaCategories = await productsService.getPizzaCategories();
// ['classic', 'meat', 'cheese', 'vegetarian', 'spicy', 'seafood']

// Диапазон цены
const { min, max } = await productsService.getPizzaPriceRange();
// { min: 220, max: 350 }

// Получить товар по ID
const pizza = await productsService.getPizzaById(1);
```

### Кэширование
Кэш работает автоматически на 5 минут:
```tsx
// Перший запит - отправляется на сервер
const pizzas1 = await productsService.getPizzas();

// Другий запит с тем же фільтром - з кеша
const pizzas2 = await productsService.getPizzas();

// Очистить кеш
productsService.clearCache();
```

---

## 🎨 Компоненты Фільтрів

### FiltersContainer
Основной контейнер со всеми фильтрами:
```tsx
import { FiltersContainer } from '@/components/filters/FiltersContainer';

<FiltersContainer
  filters={pizzaFilters}
  categories={categories}
  priceRange={priceRange}
  hasActiveFilters={hasActiveFilters}
  onFilterChange={{
    search: (s) => setPizzaSearch(s),
    category: (c) => setPizzaCategory(c),
    priceRange: (min, max) => setPizzaPriceRange(min, max),
    sort: (s) => setPizzaSort(s),
    reset: () => resetPizzaFilters(),
    removeFilter: (key) => { /* ... */ }
  }}
  categoryLabels={PIZZA_CATEGORY_LABELS}
/>
```

### SearchBar
```tsx
<SearchBar
  value={value}
  onChange={(val) => setPizzaSearch(val)}
  placeholder="Пошук за назвою..."
  disabled={loading}
/>
```

### CategoryFilter
```tsx
<CategoryFilter
  categories={categories}
  selectedCategory={category}
  onChange={setCategory}
  categoryLabels={{ classic: 'Класичні', ... }}
/>
```

### PriceRange
```tsx
<PriceRange
  min={0}
  max={1000}
  currentMin={minPrice}
  currentMax={maxPrice}
  onChange={(min, max) => setPriceRange(min, max)}
  step={10}
/>
```

### SortSelector
```tsx
<SortSelector
  value={sortBy}
  onChange={setSortBy}
/>
// Опції: 'popular' | 'newest' | 'price-asc' | 'price-desc' | 'name'
```

### ActiveFilters
```tsx
<ActiveFilters
  filters={filters}
  onRemoveFilter={(key) => { /* ... */ }}
  onResetAll={() => resetFilters()}
/>
```

---

## 🎣 Хуки

### useProductFilters
Фильтрует и сортирует товары:
```tsx
import { useProductFilters } from '@/hooks/useProductFilters';

const filteredPizzas = useProductFilters(pizzas, pizzaFilters);
```

### useProductCategories
Получает уникальные категории:
```tsx
import { useProductCategories } from '@/hooks/useProductFilters';

const categories = useProductCategories(pizzas);
// ['classic', 'meat', 'cheese', ...]
```

### useProductPriceRange
Получает мин/макс цену:
```tsx
import { useProductPriceRange } from '@/hooks/useProductFilters';

const { min, max } = useProductPriceRange(pizzas);
```

### useApplyFilters
Комбинированный хук:
```tsx
const { filtered, categories, priceRange, hasActiveFilters } = useApplyFilters(pizzas, filters);
```

---

## 💾 Zustand Store

### Структура
```tsx
interface FiltersStore {
  // Фильтры для пиц
  pizzaFilters: FilterOptions;
  setPizzaFilters: (filters: FilterOptions) => void;
  setPizzaSearch: (search: string) => void;
  setPizzaCategory: (category: string | undefined) => void;
  setPizzaPriceRange: (min: number, max: number) => void;
  setPizzaSort: (sort: SortOption) => void;
  resetPizzaFilters: () => void;

  // Фильтры для напоев
  drinkFilters: FilterOptions;
  setDrinkFilters: (filters: FilterOptions) => void;
  setDrinkSearch: (search: string) => void;
  setDrinkCategory: (category: string | undefined) => void;
  setDrinkPriceRange: (min: number, max: number) => void;
  setDrinkSort: (sort: SortOption) => void;
  resetDrinkFilters: () => void;
}
```

### Использование
```tsx
import { useFiltersStore } from '@/store/filters.store';

const {
  pizzaFilters,
  setPizzaSearch,
  setPizzaCategory,
  // ...
} = useFiltersStore();
```

**Фильтры сохраняются в localStorage автоматически!**

---

## 📱 Адаптивность

- **Desktop** (md+): 4 колонки - Категория, Цена, Сортировка, (поиск в отдельной строке)
- **Tablet**: Адаптивная сетка
- **Mobile**: Выдвижное меню фільтрів

---

## 🔍 Типы

```tsx
interface FilterOptions {
  search?: string;
  category?: string;
  minPrice?: number;
  maxPrice?: number;
  sortBy?: SortOption;
}

type SortOption = 'price-asc' | 'price-desc' | 'name' | 'newest' | 'popular';

interface Pizza extends BaseProduct {
  title: string;
  category: PizzaCategory;
}

interface Drink extends BaseProduct {
  volume: string;
  category: DrinkCategory;
}

type Product = Pizza | Drink;
```

---

## ⚡ Performance Tips

1. **Поиск дебаундится** на 300ms - не блокирует UI
2. **Фильтрация в useMemo** - не пересчитывается без необходимости
3. **API кэшируется** на 5 минут - нет повторных запросов
4. **Skeleton loading** - лучший UX при загрузке

---

## 🐛 Debug

```tsx
// Посмотреть фильтры в консоли
const { pizzaFilters } = useFiltersStore();
console.log(pizzaFilters);

// Очистить кеш если есть проблемы
import { productsService } from '@/services/products.service';
productsService.clearCache();

// Сбросить localStorage фильтры
localStorage.removeItem('pizza-filters-storage');
```

---

## ✅ Готово к использованию!

Все компоненты production-ready и полностью типизированы. 🚀
