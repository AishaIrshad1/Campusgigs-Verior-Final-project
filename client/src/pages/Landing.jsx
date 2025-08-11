import React, { useMemo } from 'react';
import Hero from '../components/Hero.jsx';
import CategoryCard from '../components/CategoryCard.jsx';
import GigCard from '../components/GigCard.jsx';
import TestimonialCarousel from '../components/TestimonialCarousel.jsx';
import { useAppData } from '../context/AppDataContext.jsx';

export default function Landing() {
  const { categories, testimonials, services, setQuery, query } = useAppData();

  // Memoize trending services for performance
  const trending = useMemo(
    () =>
      [...services]
        .sort((a, b) => (b.views || 0) - (a.views || 0))
        .slice(0, 3),
    [services]
  );

  return (
    <>
      <Hero />

      {/* Categories Section */}
      <section className="max-w-6xl mx-auto px-4 py-12" aria-label="Service Categories">
        <h2 className="text-xl font-bold mb-4">Categories</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3">
          {categories.map((c) => (
            <CategoryCard
              key={c.name}
              {...c}
              active={query.category === c.name}
              onClick={() =>
                setQuery((s) => ({
                  ...s,
                  category: s.category === c.name ? null : c.name,
                  page: 1
                }))
              }
            />
          ))}
        </div>
      </section>

      {/* Featured Gigs */}
      <section className="max-w-6xl mx-auto px-4 pb-12" aria-label="Featured Gigs">
        <h2 className="text-xl font-bold mb-4">Featured Gigs</h2>
        <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {services.slice(0, 8).map((g) => (
            <GigCard key={g.id} gig={g} />
          ))}
        </div>
      </section>

      {/* Trending Services */}
      <section className="max-w-6xl mx-auto px-4 pb-12" aria-label="Trending Services">
        <h2 className="text-xl font-bold mb-4">Trending Services</h2>
        <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-4">
          {trending.map((g) => (
            <GigCard key={g.id} gig={g} />
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="max-w-5xl mx-auto px-4 pb-16" aria-label="Student Testimonials">
        <h2 className="text-xl font-bold mb-4">What students say</h2>
        <TestimonialCarousel items={testimonials} />
      </section>
    </>
  );
}
