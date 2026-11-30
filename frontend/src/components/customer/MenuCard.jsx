import { Award } from 'lucide-react';
import { formatCurrency } from '../../utils/formatCurrency';
import { resolveImageUrl } from '../../utils/resolveImageUrl';
import { getMenuItemPresentationImage } from '../../utils/presentationImages';

export default function MenuCard({ item }) {
  const isActive = item.IsActive === true || item.IsActive === 1;
  const price = Number(item.Price) || 0;
  const offerPrice = Number(item.OfferPrice) || 0;
  const hasOffer = offerPrice > 0 && offerPrice < price;
  const discountPercent = hasOffer
    ? Math.round(((price - offerPrice) / price) * 100)
    : 0;

  // Use documented backend image field only if present; otherwise use local presentation photography
  const apiImageUrl = resolveImageUrl(item.ImagePath || item.ExistingImagePath);
  const displayImage = apiImageUrl || getMenuItemPresentationImage(item);
  const tagName = item.TagName?.trim();

  return (
    <article className={`menu-card ${!isActive ? 'menu-card--inactive' : ''}`}>
      <div className="menu-card__media">
        <img
          src={displayImage}
          alt={item.Name}
          className="menu-card__img"
          loading="lazy"
        />
        <div className="menu-card__media-overlay" aria-hidden="true" />

        <div className="menu-card__media-badges">
          {tagName && (
            <span className="menu-card__tag">
              <Award size={13} aria-hidden="true" />
              <span>{tagName}</span>
            </span>
          )}
          {hasOffer && discountPercent > 0 && (
            <span className="menu-card__discount">Save {discountPercent}%</span>
          )}
        </div>

        {!isActive && <span className="menu-card__status">Currently Unavailable</span>}
      </div>

      <div className="menu-card__body">
        <div className="menu-card__meta-row">
          {item.CategoryName && (
            <span className="menu-card__category">{item.CategoryName}</span>
          )}
        </div>

        <h3 className="menu-card__title">{item.Name}</h3>

        {item.Description && (
          <p className="menu-card__description">{item.Description}</p>
        )}

        <div className="menu-card__footer">
          <div className="menu-card__pricing">
            {hasOffer ? (
              <>
                <span className="menu-card__price menu-card__price--offer">
                  {formatCurrency(offerPrice)}
                </span>
                <span className="menu-card__price menu-card__price--strike">
                  {formatCurrency(price)}
                </span>
              </>
            ) : (
              <span className="menu-card__price">{formatCurrency(price)}</span>
            )}
          </div>

          <span className="menu-card__craft-note">
            {hasOffer ? 'House Special' : 'Made Fresh'}
          </span>
        </div>
      </div>
    </article>
  );
}
