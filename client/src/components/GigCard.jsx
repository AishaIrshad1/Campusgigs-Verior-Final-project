import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import RatingStars from './RatingStars.jsx';
import { useFavorites } from '../context/FavoriteContext.jsx';

// Default fallback avatar for gigs without a seller avatar
const DEFAULT_AVATAR = 'https://plus.unsplash.com/premium_photo-1690407617542-2f210cf20d7e?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8cHJvZmlsZXxlbnwwfHwwfHx8MA%3D%3D';

export default function GigCard({ gig }) {
  const [hover, setHover] = useState(false);
  const { isFavorite, toggleFavorite } = useFavorites();

  return (
    <div className="card overflow-hidden relative">
      {/* Favourite toggle button */}
      <button
        onClick={(e) => {
          e.preventDefault();
          toggleFavorite(gig.id);
        }}
        className="absolute top-2 right-2 z-10 text-xl select-none"
        title={isFavorite(gig.id) ? 'Remove from favourites' : 'Add to favourites'}
      >
        <span className={isFavorite(gig.id) ? 'text-red-500' : 'text-gray-300'}>
          {isFavorite(gig.id) ? '♥' : '♡'}
        </span>
      </button>

      {/* Image and hover effect */}
      <Link
        to={`/services/${gig.id}`}
        onMouseEnter={() => setHover(true)}
        onMouseLeave={() => setHover(false)}
      >
        <div className="aspect-video overflow-hidden">
          <img
            src={gig.images?.[0]}
            alt={gig.title}
            className={`w-full h-full object-cover transition-transform duration-300 ${hover ? 'scale-105' : ''}`}
          />
        </div>
      </Link>

      {/* Content */}
      <div className="p-4">
        {/* Seller avatar */}
        <div className="flex items-center gap-2">
          <img
            src={gig.sellerAvatar || DEFAULT_AVATAR}
            className="w-8 h-8 rounded-full object-cover border border-gray-300"
            alt="Seller avatar"
          />
          <div className="text-sm text-gray-600 dark:text-gray-300">
            {gig.sellerName || 'Student Seller'}
          </div>
        </div>

        {/* Gig title */}
        <Link to={`/services/${gig.id}`} className="block mt-2 font-semibold hover:text-indigo">
          {gig.title}
        </Link>

        {/* Rating & price */}
        <div className="mt-1 flex items-center justify-between">
          <RatingStars rating={gig.rating} count={gig.ratingCount} />
          <div className="text-indigo font-bold">Rs. {gig.price}</div>
        </div>
      </div>
    </div>
  );
}
