import { Quote, Star } from 'lucide-react';
import Avatar from '../common/Avatar';

export default function TestimonialCard({ testimonial }) {
  const rawRating = Number(testimonial.Rating) || 0;
  // Backend records may store ratings on either a 5-point or 10-point scale.
  const isTenScale = rawRating > 5;
  const starCount = isTenScale
    ? Math.max(0, Math.min(5, Math.round((rawRating / 10) * 5)))
    : Math.max(0, Math.min(5, Math.round(rawRating)));

  return (
    <article className="testimonial-card">
      <div className="testimonial-card__header">
        <Quote className="testimonial-card__quote-icon" size={24} aria-hidden="true" />
        {rawRating > 0 && (
          <div
            className="testimonial-card__rating"
            aria-label={`Rated ${rawRating} out of ${isTenScale ? 10 : 5}`}
          >
            <div className="testimonial-card__stars" aria-hidden="true">
              {[1, 2, 3, 4, 5].map((star) => (
                <Star
                  key={star}
                  size={15}
                  fill={star <= starCount ? 'currentColor' : 'none'}
                />
              ))}
            </div>
            <span className="testimonial-card__score">
              {rawRating}/{isTenScale ? 10 : 5}
            </span>
          </div>
        )}
      </div>

      <p className="testimonial-card__text">{testimonial.Description}</p>

      <div className="testimonial-card__author">
        <Avatar
          name={testimonial.CustomerName}
          path={
            testimonial.CustomerImagePath || testimonial.CustomerExistingImagePath
          }
          fallbackText="G"
          imgClassName="testimonial-card__avatar"
          fallbackClassName="testimonial-card__avatar-fallback"
          alt={testimonial.CustomerName}
        />
        <div>
          <h3 className="testimonial-card__name">{testimonial.CustomerName}</h3>
          <span className="testimonial-card__label">Verified Guest</span>
        </div>
      </div>
    </article>
  );
}
