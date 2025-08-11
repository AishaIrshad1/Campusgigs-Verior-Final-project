import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import GigCard from '../components/GigCard.jsx';
import { useAppData } from '../context/AppDataContext.jsx';

// Profile page for a particular user
export default function Profile() {
  const { id } = useParams();
  const [user, setUser] = useState(null);
  const { services } = useAppData();

  useEffect(() => {
    fetch('/api/users')
      .then((r) => r.json())
      .then((list) => {
        // Ensure type match (string vs number)
        const foundUser = list.find((u) => String(u.id) === String(id));
        setUser(foundUser);
      })
      .catch((err) => {
        console.error('Failed to load user:', err);
      });
  }, [id]);

  const gigs = services.filter((s) => String(s.sellerId) === String(id));

  if (!user) {
    return <div className="max-w-6xl mx-auto px-4 py-12">Loading…</div>;
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <div className="card p-6 flex items-center gap-4">
        <img src={user.avatar} alt={user.username} className="w-16 h-16 rounded-full" />
        <div>
          <div className="text-xl font-bold">{user.username}</div>
          <div className="text-sm text-gray-500">{user.university}</div>
          <div className="text-sm mt-2">{user.bio}</div>
          {user.skills?.length > 0 && (
            <div className="mt-2 flex flex-wrap gap-2">
              {user.skills.map((s) => (
                <span key={s} className="px-2 py-1 rounded-md bg-cyan/10 text-cyan text-xs">
                  {s}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>

      <h2 className="text-xl font-bold mt-8 mb-4">Services</h2>
      {gigs.length > 0 ? (
        <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {gigs.map((g) => (
            <GigCard key={g.id} gig={g} />
          ))}
        </div>
      ) : (
        <p className="text-gray-500">No services posted yet.</p>
      )}
    </div>
  );
}
