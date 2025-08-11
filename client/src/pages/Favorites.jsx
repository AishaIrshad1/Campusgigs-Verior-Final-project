import React from 'react';
import { useFavorites } from '../context/FavoriteContext.jsx';
import { useAppData } from '../context/AppDataContext.jsx';
import GigCard from '../components/GigCard.jsx';

// Page displaying user's favourited services
export default function Favorites() {
  const { favorites } = useFavorites();
  const { services } = useAppData();
  const favServices = services.filter((s) => favorites.includes(s.id));
  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <h1 className="text-2xl font-bold mb-4">Your Favorites</h1>
      {favServices.length === 0 ? (
        <div className="text-gray-500">You haven't favourited any services yet.</div>
      ) : (
        <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {favServices.map((g) => (
            <GigCard key={g.id} gig={g} />
          ))}
        </div>
      )}
    </div>
  );
}