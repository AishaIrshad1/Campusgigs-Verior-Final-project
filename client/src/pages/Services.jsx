import React, { useState, useMemo } from 'react';
import { useAppData } from '../context/AppDataContext.jsx';
import GigCard from '../components/GigCard.jsx';

export default function Services() {
  const { categories, services, total, query, setQuery } = useAppData();
  const [sortBy, setSortBy] = useState('default');

  const pages = Math.max(1, Math.ceil(total / query.pageSize));

  // Sort services based on selected criteria
  const sortedServices = useMemo(() => {
    if (sortBy === 'default') return services;

    const sorted = [...services];
    switch (sortBy) {
      case 'price-asc':
        return sorted.sort((a, b) => (a.price || 0) - (b.price || 0));
      case 'price-desc':
        return sorted.sort((a, b) => (b.price || 0) - (a.price || 0));
      case 'rating':
        return sorted.sort((a, b) => (b.rating || 0) - (a.rating || 0));
      default:
        return services;
    }
  }, [services, sortBy]);

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      {/* Filters */}
      <div className="flex flex-col md:flex-row gap-4 md:items-center md:justify-between">
        <div className="flex gap-2 overflow-auto whitespace-nowrap">
          <button
            className={`btn ${query.category === 'All' ? 'btn-primary' : 'btn-outline'}`}
            onClick={() => setQuery((s) => ({ ...s, category: 'All', page: 1 }))}
          >
            All
          </button>
          {categories.map((c) => (
            <button
              key={c.name}
              className={`btn ${query.category === c.name ? 'btn-primary' : 'btn-outline'}`}
              onClick={() => setQuery((s) => ({ ...s, category: c.name, page: 1 }))}
            >
              {c.icon} {c.name}
            </button>
          ))}
        </div>
        <input
          className="input md:w-80"
          placeholder="Search by keyword…"
          value={query.q}
          onChange={(e) => setQuery((s) => ({ ...s, q: e.target.value, page: 1 }))}
        />
      </div>

      {/* Services Grid */}
      <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mt-6">
        {sortedServices.map((g) => (
          <GigCard key={g.id} gig={g} />
        ))}
      </div>

      {/* Pagination */}
      {pages > 1 && (
        <div className="flex justify-center mt-8 gap-2">
          {Array.from({ length: pages }, (_, i) => i + 1).map((n) => (
            <button
              key={n}
              aria-label={`Go to page ${n}`}
              className={`btn ${query.page === n ? 'btn-primary' : 'btn-outline'}`}
              onClick={() => setQuery((s) => ({ ...s, page: n }))}
            >
              {n}
            </button>
          ))}
        </div>
      )}

      {/* Sorting controls */}
      <div className="mt-4 flex flex-wrap gap-2 justify-center">
        <span className="text-sm text-gray-600 dark:text-gray-300">Sort by:</span>
        {[
          { key: 'default', label: 'Default' },
          { key: 'price-asc', label: 'Price ↑' },
          { key: 'price-desc', label: 'Price ↓' },
          { key: 'rating', label: 'Rating' }
        ].map((opt) => (
          <button
            key={opt.key}
            className={`btn text-xs ${sortBy === opt.key ? 'btn-primary' : 'btn-outline'}`}
            onClick={() => setSortBy(opt.key)}
          >
            {opt.label}
          </button>
        ))}
      </div>
    </div>
  );
}
