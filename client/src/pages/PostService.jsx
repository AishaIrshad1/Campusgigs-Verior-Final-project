import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppData } from '../context/AppDataContext.jsx';
import { useAuth } from '../context/AuthContext.jsx';

export default function PostService() {
  const { categories, createService } = useAppData();
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const [form, setForm] = useState({
    title: '',
    category: categories?.[0]?.name || '',
    description: '',
    price: 10,
    deliveryTime: 2,
    images: ['']
  });

  const navigate = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    if (loading) return;

    setError('');
    setLoading(true);

    try {
      const payload = {
        ...form,
        sellerId: user.id,
        sellerName: user.username,
        sellerAvatar: user.avatar
      };
      const s = await createService(payload);

      if (!s || !s.id) {
        throw new Error('Failed to create service');
      }

      navigate(`/services/${s.id}`);
    } catch (err) {
      setError(err.message || 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto px-4 py-10">
      <h1 className="text-2xl font-bold">Post a Service</h1>

      <form className="mt-6 space-y-4" onSubmit={submit}>
        {error && (
          <div className="p-3 bg-red-500 text-white rounded text-sm">
            {error}
          </div>
        )}

        <div>
          <label htmlFor="title" className="label">Title</label>
          <input
            id="title"
            className="input"
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            required
          />
        </div>

        <div>
          <label htmlFor="category" className="label">Category</label>
          <select
            id="category"
            className="input"
            value={form.category}
            onChange={(e) => setForm({ ...form, category: e.target.value })}
            required
          >
            {categories.map((c) => (
              <option key={c.name} value={c.name}>
                {c.name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="description" className="label">Description</label>
          <textarea
            id="description"
            className="input h-32"
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            required
          />
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label htmlFor="price" className="label">Price (PKR)</label>
            <input
              id="price"
              type="number"
              min="5"
              step="1"
              className="input"
              value={form.price}
              onChange={(e) => setForm({ ...form, price: +e.target.value })}
              required
            />
          </div>
          <div>
            <label htmlFor="delivery" className="label">Delivery Time (days)</label>
            <input
              id="delivery"
              type="number"
              min="1"
              step="1"
              className="input"
              value={form.deliveryTime}
              onChange={(e) => setForm({ ...form, deliveryTime: +e.target.value })}
              required
            />
          </div>
        </div>

        <div>
          <label htmlFor="image" className="label">Image URL</label>
          <input
            id="image"
            className="input"
            value={form.images[0]}
            onChange={(e) => setForm({ ...form, images: [e.target.value] })}
            placeholder="https://example.com/image.jpg"
            required
          />
          <p className="text-xs text-gray-500 mt-1">
            Use a valid image URL (Unsplash works great for demos).
          </p>
        </div>

        <button
          type="submit"
          className="btn btn-primary"
          disabled={loading}
        >
          {loading ? 'Publishing...' : 'Publish'}
        </button>
      </form>
    </div>
  );
}
