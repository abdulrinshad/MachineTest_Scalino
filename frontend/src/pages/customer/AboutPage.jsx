import teamService from '../../services/teamService';
import testimonialService from '../../services/testimonialService';
import openingHourService from '../../services/openingHourService';
import { useFetch } from '../../hooks/useFetch';
import { CAFE_BANNER_IMAGE } from '../../utils/presentationImages';
import SectionHeading from '../../components/common/SectionHeading';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import ErrorMessage from '../../components/common/ErrorMessage';
import EmptyState from '../../components/common/EmptyState';
import TeamCard from '../../components/customer/TeamCard';
import TestimonialCard from '../../components/customer/TestimonialCard';
import OpeningHours from '../../components/customer/OpeningHours';

export default function AboutPage() {

  const teamsState = useFetch(teamService.getTeams, { initialData: [] });
  const testimonialsState = useFetch(testimonialService.getTestimonials, {
    initialData: [],
  });
  const hoursState = useFetch(openingHourService.getOpeningHours, {
    initialData: [],
  });

  const teams = Array.isArray(teamsState.data) ? teamsState.data : [];
  const testimonials = Array.isArray(testimonialsState.data)
    ? testimonialsState.data
    : [];
  const hours = Array.isArray(hoursState.data) ? hoursState.data : [];

  return (
    <>
      <section className="page-banner">
        <div className="container">
          <span className="page-banner__eyebrow">Our Story &amp; Craft</span>
          <h1 className="page-banner__title">About Scalino Café</h1>
          <p className="page-banner__subtitle">
            Dedicated to thoughtful roasting, warm hospitality, and memorable plates.
          </p>
        </div>
      </section>

      {/* Café Story & Opening Hours */}
      <section className="cafe-section">
        <div className="container about-split">
          <div className="about-story">
            <SectionHeading
              align="left"
              eyebrow="Heritage & Hospitality"
              title="A Gathering Place Built Around Craft Coffee"
            />
            <div className="about-story__prose">
              <p>
                At Scalino Café, every detail—from water temperature to pastry timing—is
                handled with care. We partner with passionate growers and source fresh
                seasonal ingredients so every visit feels restorative.
              </p>
              <p>
                Whether you prefer a velvety latte at the counter or a slow brunch with
                friends, our doors are open to make you feel at home.
              </p>
            </div>

            <div className="about-pillars">
              <div className="about-pillar">
                <strong>Precision Espresso</strong>
                <span>Dialed in daily for balanced sweetness and body.</span>
              </div>
              <div className="about-pillar">
                <strong>Warm Kitchen</strong>
                <span>Prepared fresh from morning breakfast through evening bites.</span>
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            <div className="about-story__media">
              <img
                src={CAFE_BANNER_IMAGE}
                alt="Espresso bar and artisan bakes at Scalino Artisan Café"
              />
            </div>

            {hoursState.loading ? (
              <LoadingSpinner label="Loading opening hours..." />
            ) : hoursState.error ? (
              <ErrorMessage message={hoursState.error} onRetry={hoursState.refetch} />
            ) : hours.length > 0 ? (
              <OpeningHours hours={hours} />
            ) : (
              <EmptyState
                title="Hours not listed yet"
                description="Opening hours will appear here once published."
              />
            )}
          </div>
        </div>
      </section>

      {/* Team Members */}
      <section className="cafe-section cafe-section--tinted">
        <div className="container">
          <SectionHeading
            eyebrow="Our Artisans"
            title="The Team Behind Every Cup"
            subtitle="Get to know the baristas, bakers, and hosts leading Scalino Café."
          />

          {teamsState.loading ? (
            <LoadingSpinner label="Loading team members..." />
          ) : teamsState.error ? (
            <ErrorMessage message={teamsState.error} onRetry={teamsState.refetch} />
          ) : teams.length === 0 ? (
            <EmptyState
              title="No team members listed"
              description="Team profiles will be added shortly."
            />
          ) : (
            <div className="team-grid">
              {teams.map((member) => (
                <TeamCard key={member.Id} member={member} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Testimonials */}
      <section className="cafe-section">
        <div className="container">
          <SectionHeading
            eyebrow="Guest Reflections"
            title="What Our Guests Say"
            subtitle="Honest impressions from our café community."
          />

          {testimonialsState.loading ? (
            <LoadingSpinner label="Loading testimonials..." />
          ) : testimonialsState.error ? (
            <ErrorMessage
              message={testimonialsState.error}
              onRetry={testimonialsState.refetch}
            />
          ) : testimonials.length === 0 ? (
            <EmptyState
              title="No testimonials available"
              description="Guest reviews will appear here soon."
            />
          ) : (
            <div className="testimonials-grid">
              {testimonials.map((item) => (
                <TestimonialCard key={item.Id} testimonial={item} />
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
