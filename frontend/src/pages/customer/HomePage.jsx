import { useMemo } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, CalendarCheck, Coffee, Sparkles } from 'lucide-react';
import menuService from '../../services/menuService';
import menuCategoryService from '../../services/menuCategoryService';
import teamService from '../../services/teamService';
import testimonialService from '../../services/testimonialService';
import openingHourService from '../../services/openingHourService';
import { useFetch } from '../../hooks/useFetch';
import {
  CAFE_BANNER_IMAGE,
  CAFE_HERO_IMAGE,
  CAFE_STORY_IMAGE,
  getCategoryPresentationImage,
} from '../../utils/presentationImages';
import SectionHeading from '../../components/common/SectionHeading';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import ErrorMessage from '../../components/common/ErrorMessage';
import EmptyState from '../../components/common/EmptyState';
import MenuCard from '../../components/customer/MenuCard';
import TeamCard from '../../components/customer/TeamCard';
import TestimonialCard from '../../components/customer/TestimonialCard';
import OpeningHours from '../../components/customer/OpeningHours';

const isMenuActive = (item) => item.IsActive === true || item.IsActive === 1;

export default function HomePage() {
  const navigate = useNavigate();

  const menusState = useFetch(menuService.getMenus, { initialData: [] });
  const categoriesState = useFetch(menuCategoryService.getMenuCategories, {
    initialData: [],
  });
  const teamsState = useFetch(teamService.getTeams, { initialData: [] });
  const testimonialsState = useFetch(testimonialService.getTestimonials, {
    initialData: [],
  });
  const hoursState = useFetch(openingHourService.getOpeningHours, {
    initialData: [],
  });

  const sortedCategories = useMemo(() => {
    const list = Array.isArray(categoriesState.data) ? categoriesState.data : [];
    return [...list].sort((a, b) => (a.Priority ?? 0) - (b.Priority ?? 0));
  }, [categoriesState.data]);

  const activeMenus = useMemo(() => {
    const list = Array.isArray(menusState.data) ? menusState.data : [];
    return list.filter(isMenuActive);
  }, [menusState.data]);

  const featuredMenus = useMemo(() => {
    const prioritized = [...activeMenus].sort((a, b) => {
      const aFeatured = Boolean(a.TagName?.trim()) || (Number(a.OfferPrice) || 0) > 0;
      const bFeatured = Boolean(b.TagName?.trim()) || (Number(b.OfferPrice) || 0) > 0;
      return Number(bFeatured) - Number(aFeatured);
    });
    return prioritized.slice(0, 6);
  }, [activeMenus]);

  const previewTeam = useMemo(() => {
    const list = Array.isArray(teamsState.data) ? teamsState.data : [];
    return list.slice(0, 4);
  }, [teamsState.data]);

  const previewTestimonials = useMemo(() => {
    const list = Array.isArray(testimonialsState.data) ? testimonialsState.data : [];
    return list.slice(0, 3);
  }, [testimonialsState.data]);

  const countItemsInCategory = (categoryId) =>
    activeMenus.filter((item) => Number(item.CategoryId) === Number(categoryId)).length;

  return (
    <>
      {/* 1. Editorial Hero Section */}
      <section className="hero-section">
        <div className="container hero-grid">
          <div className="hero-content">
            <span className="hero-eyebrow">
              <Sparkles size={14} aria-hidden="true" />
              <span>Scalino Artisan Café</span>
            </span>
            <h1 className="hero-title">
              Crafted Slowly for <em>Unhurried Mornings</em>
            </h1>
            <p className="hero-subtitle">
              Single-origin espresso dialed in daily, golden house-baked pastries, and
              hearty plates served in a warm contemporary lounge.
            </p>
            <div className="hero-actions">
              <Link to="/menu" className="btn btn--primary">
                <span>Explore the Menu</span>
                <ArrowRight size={17} aria-hidden="true" />
              </Link>
              <Link to="/reservation" className="btn btn--outline">
                <CalendarCheck size={17} aria-hidden="true" />
                <span>Reserve a Table</span>
              </Link>
            </div>

            <div className="hero-highlights">
              <div className="hero-highlights__item">
                <strong>{sortedCategories.length || 'Curated'}</strong>
                <span>Artisan Collections</span>
              </div>
              <div className="hero-highlights__item">
                <strong>{activeMenus.length}</strong>
                <span>Daily Selections</span>
              </div>
              <div className="hero-highlights__item">
                <strong>{Array.isArray(teamsState.data) ? teamsState.data.length : 0}</strong>
                <span>Café Artisans</span>
              </div>
            </div>
          </div>

          <div className="hero-visual">
            <div className="hero-visual__frame">
              <img
                src={CAFE_BANNER_IMAGE}
                alt="Espresso bar and fresh morning pastries at Scalino Artisan Café"
                className="hero-visual__img"
              />
              <div className="hero-visual__badge">
                <img
                  src={CAFE_HERO_IMAGE}
                  alt="Specialty latte art"
                  className="hero-visual__thumb"
                />
                <div className="hero-visual__badge-text">
                  <strong>House Espresso &amp; Bakehouse</strong>
                  <span>Small-batch roasts &amp; seasonal kitchen plates</span>
                </div>
                <Coffee size={22} color="#c59b5f" aria-hidden="true" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Image-Based Category Showcase */}
      <section className="cafe-section cafe-section--tinted">
        <div className="container">
          <SectionHeading
            eyebrow="Curated Kitchen & Coffee Bar"
            title="Explore Our Culinary Collections"
            subtitle="Step directly into the collection that suits your craving, from morning bakes to comforting house plates."
          />

          {categoriesState.loading ? (
            <LoadingSpinner label="Loading café collections..." />
          ) : categoriesState.error ? (
            <ErrorMessage
              message={categoriesState.error}
              onRetry={categoriesState.refetch}
            />
          ) : sortedCategories.length === 0 ? (
            <EmptyState
              title="Collections updating soon"
              description="Our menu categories are currently being curated."
            />
          ) : (
            <div className="category-visual-grid category-visual-grid--home">
              {sortedCategories.map((category) => {
                const itemCount = countItemsInCategory(category.Id);
                return (
                  <button
                    key={category.Id}
                    type="button"
                    className="category-visual-card"
                    onClick={() => navigate(`/menu?category=${category.Id}`)}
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
                        {itemCount} {itemCount === 1 ? 'Offering' : 'Offerings'}
                      </span>
                      <h3>{category.Name}</h3>
                      {category.SubText && <p>{category.SubText}</p>}
                      <span className="category-visual-card__cta">
                        <span>Explore Collection</span>
                        <ArrowRight size={14} aria-hidden="true" />
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* 3. Signature Menu Section */}
      <section className="cafe-section">
        <div className="container">
          <SectionHeading
            eyebrow="Barista & Kitchen Highlights"
            title="Signature Pour & Plate"
            subtitle="A curated preview of our most requested brews, bakes, and seasonal house specials."
          />

          {menusState.loading ? (
            <LoadingSpinner label="Loading signature dishes..." />
          ) : menusState.error ? (
            <ErrorMessage message={menusState.error} onRetry={menusState.refetch} />
          ) : featuredMenus.length === 0 ? (
            <EmptyState
              title="Signature items arriving soon"
              description="Our seasonal offerings are currently being updated."
            />
          ) : (
            <>
              <div className="menu-grid">
                {featuredMenus.map((item) => (
                  <MenuCard key={item.Id} item={item} />
                ))}
              </div>
              <div className="section-footer-cta">
                <Link to="/menu" className="btn btn--primary">
                  <span>Discover the Full Menu</span>
                  <ArrowRight size={17} aria-hidden="true" />
                </Link>
              </div>
            </>
          )}
        </div>
      </section>

      {/* 4. About Café & Opening Hours */}
      <section className="cafe-section cafe-section--tinted">
        <div className="container about-split">
          <div className="about-story">
            <SectionHeading
              align="left"
              eyebrow="The Scalino Story"
              title="A Sanctuary of Aroma, Warmth & Craft"
            />
            <div className="about-story__prose">
              <p>
                Scalino Artisan Café was born from a devotion to unhurried coffee
                rituals. From calibrated espresso extractions to warm plates straight off
                the griddle, every detail is shaped for comfort and character.
              </p>
              <p>
                Whether you arrive at sunrise for buttery pastries or linger through the
                afternoon over rich chocolate and tea, our tables are set for you.
              </p>
            </div>

            <div className="about-story__media" style={{ marginTop: '1.5rem' }}>
              <img
                src={CAFE_STORY_IMAGE}
                alt="Fresh morning pancakes and espresso service at Scalino Artisan Café"
                loading="lazy"
              />
            </div>
          </div>

          <div>
            {hoursState.loading ? (
              <LoadingSpinner label="Loading opening hours..." />
            ) : hoursState.error ? (
              <ErrorMessage message={hoursState.error} onRetry={hoursState.refetch} />
            ) : Array.isArray(hoursState.data) && hoursState.data.length > 0 ? (
              <OpeningHours hours={hoursState.data} />
            ) : (
              <EmptyState
                title="Opening hours unavailable"
                description="Please contact us for today's service schedule."
              />
            )}
          </div>
        </div>
      </section>

      {/* 5. Team Members */}
      <section className="cafe-section">
        <div className="container">
          <SectionHeading
            eyebrow="Hands Behind the Craft"
            title="Meet the Artisans of Scalino"
            subtitle="Roasters, baristas, and culinary hosts bringing warmth to every cup and plate."
          />

          {teamsState.loading ? (
            <LoadingSpinner label="Loading team members..." />
          ) : teamsState.error ? (
            <ErrorMessage message={teamsState.error} onRetry={teamsState.refetch} />
          ) : previewTeam.length === 0 ? (
            <EmptyState
              title="Team profiles coming soon"
              description="Meet our baristas and kitchen crew in-store."
            />
          ) : (
            <>
              <div className="team-grid">
                {previewTeam.map((member) => (
                  <TeamCard key={member.Id} member={member} />
                ))}
              </div>
              <div className="section-footer-cta">
                <Link to="/about" className="btn btn--outline">
                  <span>Our Story &amp; Full Team</span>
                  <ArrowRight size={17} aria-hidden="true" />
                </Link>
              </div>
            </>
          )}
        </div>
      </section>

      {/* 6. Customer Testimonials */}
      <section className="cafe-section cafe-section--tinted">
        <div className="container">
          <SectionHeading
            eyebrow="Notes from Our Guests"
            title="Cherished by Our Regulars"
            subtitle="Reflections shared by guests who gather at our tables each day."
          />

          {testimonialsState.loading ? (
            <LoadingSpinner label="Loading testimonials..." />
          ) : testimonialsState.error ? (
            <ErrorMessage
              message={testimonialsState.error}
              onRetry={testimonialsState.refetch}
            />
          ) : previewTestimonials.length === 0 ? (
            <EmptyState
              title="No guest testimonials yet"
              description="Visit us and share your Scalino Café experience."
            />
          ) : (
            <div className="testimonials-grid">
              {previewTestimonials.map((testimonial) => (
                <TestimonialCard key={testimonial.Id} testimonial={testimonial} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* 7. Reservation Call-To-Action */}
      <section className="cafe-section">
        <div className="container">
          <div className="cta-banner">
            <div className="cta-banner__content">
              <span className="cta-banner__eyebrow">Reserve Your Moment</span>
              <h2>An Inviting Table Awaits You</h2>
              <p>
                Joining us for morning espresso, a quiet working brunch, or an evening
                gathering? Reserve your table ahead in moments.
              </p>
            </div>
            <Link to="/reservation" className="btn btn--gold">
              <CalendarCheck size={18} aria-hidden="true" />
              <span>Book a Table Now</span>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
