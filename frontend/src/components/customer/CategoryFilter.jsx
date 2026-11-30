import {
  CAFE_BANNER_IMAGE,
  getCategoryPresentationImage,
} from '../../utils/presentationImages';

export default function CategoryFilter({
  categories = [],
  menuItems = [],
  selectedCategoryId,
  onSelectCategory,
}) {
  const sortedCategories = [...categories].sort(
    (a, b) => (a.Priority ?? 0) - (b.Priority ?? 0)
  );

  const countForCategory = (categoryId) =>
    menuItems.filter((item) => Number(item.CategoryId) === Number(categoryId)).length;

  return (
    <div className="category-visual-grid" role="tablist" aria-label="Menu categories">
      <button
        type="button"
        role="tab"
        aria-selected={selectedCategoryId === 'all'}
        className={`category-visual-card ${
          selectedCategoryId === 'all' ? 'category-visual-card--active' : ''
        }`}
        onClick={() => onSelectCategory('all')}
      >
        <img
          src={CAFE_BANNER_IMAGE}
          alt="All Scalino Artisan Café offerings"
          className="category-visual-card__img"
          loading="lazy"
        />
        <div className="category-visual-card__scrim" aria-hidden="true" />
        <div className="category-visual-card__content">
          <span className="category-visual-card__count">
            {menuItems.length} {menuItems.length === 1 ? 'Item' : 'Items'}
          </span>
          <h3>All Offerings</h3>
          <p>Complete kitchen &amp; espresso bar selection</p>
        </div>
      </button>

      {sortedCategories.map((category) => {
        const isSelected = Number(selectedCategoryId) === Number(category.Id);
        const count = countForCategory(category.Id);
        return (
          <button
            key={category.Id}
            type="button"
            role="tab"
            aria-selected={isSelected}
            className={`category-visual-card ${
              isSelected ? 'category-visual-card--active' : ''
            }`}
            onClick={() => onSelectCategory(category.Id)}
          >
            <img
              src={getCategoryPresentationImage(category)}
              alt={category.Name}
              className="category-visual-card__img"
              loading="lazy"
            />
            <div className="category-visual-card__scrim" aria-hidden="true" />
            <div className="category-visual-card__content">
              <span className="category-visual-card__count">
                {count} {count === 1 ? 'Item' : 'Items'}
              </span>
              <h3>{category.Name}</h3>
              {category.SubText && <p>{category.SubText}</p>}
            </div>
          </button>
        );
      })}
    </div>
  );
}
