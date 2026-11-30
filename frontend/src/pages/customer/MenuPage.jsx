import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, SlidersHorizontal } from 'lucide-react';
import menuService from '../../services/menuService';
import menuCategoryService from '../../services/menuCategoryService';
import { useFetch } from '../../hooks/useFetch';
import { CAFE_BANNER_IMAGE } from '../../utils/presentationImages';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import ErrorMessage from '../../components/common/ErrorMessage';
import EmptyState from '../../components/common/EmptyState';
import CategoryFilter from '../../components/customer/CategoryFilter';
import MenuCard from '../../components/customer/MenuCard';

const isMenuActive = (item) => item.IsActive === true || item.IsActive === 1;

export default function MenuPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCategory = searchParams.get('category') || 'all';

  const [selectedCategoryId, setSelectedCategoryId] = useState(initialCategory);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    const paramCat = searchParams.get('category') || 'all';
    setSelectedCategoryId(paramCat);
  }, [searchParams]);

  const menusState = useFetch(menuService.getMenus, { initialData: [] });
  const categoriesState = useFetch(menuCategoryService.getMenuCategories, {
    initialData: [],
  });

  const handleSelectCategory = (categoryId) => {
    const nextValue = String(categoryId);
    setSelectedCategoryId(nextValue);
    if (nextValue === 'all') {
      setSearchParams({});
    } else {
      setSearchParams({ category: nextValue });
    }
  };

  const categories = useMemo(
    () => (Array.isArray(categoriesState.data) ? categoriesState.data : []),
    [categoriesState.data]
  );

  const activeMenus = useMemo(() => {
    const allItems = Array.isArray(menusState.data) ? menusState.data : [];
    return allItems.filter(isMenuActive);
  }, [menusState.data]);

  const activeCategory = useMemo(() => {
    if (selectedCategoryId === 'all') return null;
    return categories.find((cat) => Number(cat.Id) === Number(selectedCategoryId)) || null;
  }, [categories, selectedCategoryId]);

  const filteredMenus = useMemo(() => {
    return activeMenus.filter((item) => {
      const matchesCategory =
        selectedCategoryId === 'all' ||
        Number(item.CategoryId) === Number(selectedCategoryId);

      const q = searchQuery.trim().toLowerCase();
      const matchesSearch =
        !q ||
        (item.Name || '').toLowerCase().includes(q) ||
        (item.Description || '').toLowerCase().includes(q) ||
        (item.TagName || '').toLowerCase().includes(q) ||
        (item.CategoryName || '').toLowerCase().includes(q);

      return matchesCategory && matchesSearch;
    });
  }, [activeMenus, selectedCategoryId, searchQuery]);

  const isLoading = menusState.loading || categoriesState.loading;
  const errorMessage = menusState.error || categoriesState.error;

  const handleRetry = () => {
    if (menusState.error) menusState.refetch();
    if (categoriesState.error) categoriesState.refetch();
  };

  return (
    <>
      {/* Editorial Menu Introduction */}
      <section className="menu-intro-hero">
        <img
          src={CAFE_BANNER_IMAGE}
          alt="Scalino Artisan Café espresso bar and fresh bakery spread"
          className="menu-intro-hero__bg"
        />
        <div className="menu-intro-hero__overlay" aria-hidden="true" />
        <div className="container menu-intro-hero__content">
          <span className="menu-intro-hero__eyebrow">Scalino Artisan Café</span>
          <h1 className="menu-intro-hero__title">A Taste of Scalino</h1>
          <p className="menu-intro-hero__subtitle">
            Crafted with passion. Served with perfection.
          </p>
        </div>
      </section>

      <section className="cafe-section">
        <div className="container">
          {isLoading ? (
            <LoadingSpinner label="Preparing our artisan menu..." />
          ) : errorMessage ? (
            <ErrorMessage message={errorMessage} onRetry={handleRetry} />
          ) : (
            <>
              {/* Image-Based Category Showcase Filter */}
              <div className="menu-categories-block">
                <div className="menu-section-label">
                  <span>Browse Collections</span>
                </div>
                <CategoryFilter
                  categories={categories}
                  menuItems={activeMenus}
                  selectedCategoryId={selectedCategoryId}
                  onSelectCategory={handleSelectCategory}
                />
              </div>

              {/* Search & Active Selection Summary */}
              <div className="menu-results-bar">
                <div className="menu-results-bar__info">
                  <h2>
                    {activeCategory ? activeCategory.Name : 'All Café Offerings'}
                  </h2>
                  <p>
                    {activeCategory?.SubText
                      ? `${activeCategory.SubText} · `
                      : ''}
                    Showing {filteredMenus.length}{' '}
                    {filteredMenus.length === 1 ? 'dish' : 'dishes'}
                  </p>
                </div>

                <div className="menu-results-bar__controls">
                  <div className="menu-search">
                    <Search className="menu-search__icon" size={16} aria-hidden="true" />
                    <label htmlFor="menu-search-input" className="sr-only">
                      Search menu items
                    </label>
                    <input
                      id="menu-search-input"
                      type="search"
                      className="menu-search__input"
                      placeholder="Search brews, cakes, or plates..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                    />
                  </div>

                  {(selectedCategoryId !== 'all' || searchQuery) && (
                    <button
                      type="button"
                      className="btn--outline-sm"
                      onClick={() => {
                        handleSelectCategory('all');
                        setSearchQuery('');
                      }}
                    >
                      <SlidersHorizontal size={14} aria-hidden="true" />
                      <span>Clear Filters</span>
                    </button>
                  )}
                </div>
              </div>

              {filteredMenus.length === 0 ? (
                <EmptyState
                  title="No matching menu items"
                  description="Try choosing another collection or clearing your search filter."
                  action={
                    (selectedCategoryId !== 'all' || searchQuery) && (
                      <button
                        type="button"
                        className="btn btn--outline-sm"
                        onClick={() => {
                          handleSelectCategory('all');
                          setSearchQuery('');
                        }}
                      >
                        Reset Filters
                      </button>
                    )
                  }
                />
              ) : (
                <div className="menu-grid">
                  {filteredMenus.map((item) => (
                    <MenuCard key={item.Id} item={item} />
                  ))}
                </div>
              )}
            </>
          )}
        </div>
      </section>
    </>
  );
}
