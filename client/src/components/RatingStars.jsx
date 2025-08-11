import React, { useState } from 'react';

// Star rating component used on gig cards and detail pages
export default function RatingStars({ rating = 0, count = 0, onRate }) {
  const [hover, setHover] = useState(0);
  const stars = [1, 2, 3, 4, 5];
  return (
    <div className="flex items-center gap-1">
      {stars.map((s) => (
        <button
          key={s}
          onMouseEnter={() => setHover(s)}
          onMouseLeave={() => setHover(0)}
          onClick={() => onRate && onRate(s)}
          className="text-lg"
          aria-label={`Rate ${s} stars`}
          title={`${s} star${s > 1 ? 's' : ''}`}
        >
          <span className={hover >= s || rating >= s ? 'text-yellow-400' : 'text-gray-300'}>★</span>
        </button>
      ))}
      <span className="text-xs text-gray-500 ml-1">({count})</span>
    </div>
  );
}