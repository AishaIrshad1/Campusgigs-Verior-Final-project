import React, { useMemo } from 'react';
import { useAuth } from '../context/AuthContext.jsx';
import { useAppData } from '../context/AppDataContext.jsx';
import { Link } from 'react-router-dom';

export default function Dashboard() {
  const { user } = useAuth();
  const { services, deleteService } = useAppData();

  // Prevent crash if user isn't loaded
  const my = useMemo(() => {
    if (!user) return [];
    return services.filter((s) => s.sellerId === user.id);
  }, [services, user]);

  // Analytics
  const views = my.reduce((a, b) => a + (b.views || 0), 0);
  const inquiries = my.reduce((a, b) => a + (b.inquiries || 0), 0);
  const avgRating = (my.reduce((a, b) => a + (b.rating || 0), 0) / (my.length || 1)).toFixed(2);

  // Delete handler with confirmation
  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this service?')) {
      deleteService(id);
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <h1 className="text-2xl font-bold text-blue-600 dark:text-blue-400">Dashboard</h1>

      {/* Analytics Section */}
      <div className="grid sm:grid-cols-3 gap-4 mt-6">
        <div className="card p-4 bg-white dark:bg-gray-800 shadow-md rounded-lg">
          <div className="text-sm text-gray-500 dark:text-gray-400">Total Views</div>
          <div className="text-3xl font-extrabold">{views}</div>
        </div>
        <div className="card p-4 bg-white dark:bg-gray-800 shadow-md rounded-lg">
          <div className="text-sm text-gray-500 dark:text-gray-400">Inquiries</div>
          <div className="text-3xl font-extrabold">{inquiries}</div>
        </div>
        <div className="card p-4 bg-white dark:bg-gray-800 shadow-md rounded-lg">
          <div className="text-sm text-gray-500 dark:text-gray-400">Avg. Rating</div>
          <div className="text-3xl font-extrabold">{avgRating}</div>
        </div>
      </div>

      {/* Services Section */}
      <div className="mt-8 flex justify-between items-center">
        <h2 className="text-xl font-bold dark:text-white">Your Services</h2>
        <Link className="btn btn-primary" to="/post">
          + Post New
        </Link>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-4">
        {my.map((s) => (
          <div key={s.id} className="card p-4 bg-white dark:bg-gray-800 shadow-md rounded-lg">
            <img
              src={s.images?.[0] || '/placeholder.jpg'}
              alt={s.title}
              className="rounded-md aspect-video object-cover"
            />
            <div className="mt-3 font-semibold dark:text-white">{s.title}</div>
            <div className="text-sm text-gray-500 dark:text-gray-400">
              Rs. {s.price} • {s.category}
            </div>
            <div className="mt-3 flex gap-2">
              <Link
                to={`/services/${s.id}`}
                className="btn btn-outline flex-1"
                aria-label={`View details for ${s.title}`}
              >
                View
              </Link>
             <button
  onClick={() => handleDelete(s.id)}
  className="btn flex-1 border border-red-600 text-red-600 hover:bg-red-600 hover:text-white dark:border-red-500 dark:text-red-500 dark:hover:bg-red-500 dark:hover:text-white"
  aria-label={`Delete ${s.title}`}
>
  Delete
</button>

            </div>
          </div>
        ))}

        {my.length === 0 && (
          <div className="col-span-full text-center text-gray-500 dark:text-gray-400 mt-6">
            You haven’t posted anything yet.  
            <Link to="/post" className="text-blue-600 dark:text-blue-400 underline ml-1">
              Post one now
            </Link>
            .
          </div>
        )}
      </div>
    </div>
  );
}
