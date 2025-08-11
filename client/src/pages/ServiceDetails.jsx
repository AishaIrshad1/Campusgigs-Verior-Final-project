import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import MessageModal from '../components/MessageModal.jsx';
import RatingStars from '../components/RatingStars.jsx';
import { useAuth } from '../context/AuthContext.jsx';

export default function ServiceDetails() {
  const { id } = useParams();
  const [service, setService] = useState(null);
  const [modal, setModal] = useState(false);
  const [history, setHistory] = useState([]);
  const { user } = useAuth();
  const [myRating, setMyRating] = useState(0);
  const [error, setError] = useState(null);

  useEffect(() => {
    // Load service details
    fetch(`/api/services/${id}`)
      .then((r) => {
        if (!r.ok) throw new Error('Failed to load service');
        return r.json();
      })
      .then(setService)
      .catch((err) => setError(err.message));

    // Load chat history for this service
    fetch(`/api/messages/${id}`)
      .then((r) => {
        if (!r.ok) throw new Error('Failed to load messages');
        return r.json();
      })
      .then((msgs) =>
        setHistory(msgs.map((m) => ({ ...m, mine: user && m.fromId === user.id })))
      )
      .catch((err) => console.error(err));
  }, [id, user]);

  const send = async (text) => {
    if (!service) return;
    try {
      const msg = await fetch('/api/messages', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fromId: user?.id || 'guest',
          toId: service.sellerId,
          serviceId: id,
          text,
        }),
      }).then((r) => r.json());

      setHistory((h) => [...h, { ...msg, mine: true }]);
    } catch (err) {
      console.error('Failed to send message:', err);
    }
  };

  const onRate = (val) => {
    setMyRating(val);
    setService((s) =>
      s
        ? {
            ...s,
            rating: (s.rating * s.ratingCount + val) / (s.ratingCount + 1),
            ratingCount: s.ratingCount + 1,
          }
        : s
    );
  
  };

  if (error) {
    return <div className="max-w-6xl mx-auto px-4 py-12 text-red-500">{error}</div>;
  }

  if (!service) {
    return <div className="max-w-6xl mx-auto px-4 py-12">Loading…</div>;
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-10 grid md:grid-cols-3 gap-8">
      <div className="md:col-span-2">
        <img
          src={service.images?.[0]}
          alt={service.title || 'Service image'}
          className="w-full rounded-xl shadow-card"
        />
        <h1 className="text-2xl font-bold mt-4">{service.title}</h1>
        <div className="text-gray-600 dark:text-gray-300">{service.category}</div>
        <div className="mt-3">
          <RatingStars
            rating={Math.round(service.rating)}
            count={service.ratingCount}
            onRate={onRate}
          />
          {myRating > 0 && (
            <div className="text-xs text-cyan mt-1">
              Thanks for rating {myRating}★
            </div>
          )}
        </div>
        <p className="mt-4 leading-relaxed">{service.description}</p>
      </div>

      <aside className="card p-4 h-fit">
        <div className="flex items-center gap-3">
          <img
            src={
              service.sellerAvatar ||
              'https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?auto=format&fit=crop&w=100&q=80'
            }
            alt={service.sellerName || 'Seller avatar'}
            className="w-12 h-12 rounded-full"
          />
          <div>
            <div className="font-semibold">{service.sellerName || 'Student Seller'}</div>
            <div className="text-xs text-gray-500">
              Delivery: {service.deliveryTime} days
            </div>
          </div>
        </div>

        <div className="mt-4 text-3xl font-extrabold text-indigo">
          Rs. {service.price}
        </div>
        <div className="mt-4 flex gap-2">
          <button className="btn btn-primary flex-1" onClick={() => setModal(true)}>
            Contact Seller
          </button>
          <Link to={`/checkout/${service.id}`} className="btn btn-outline">
            Dummy Checkout
          </Link>
        </div>
        <div className="text-xs text-gray-500 mt-3">
          Views: {service.views} • Inquiries: {service.inquiries}
        </div>
      </aside>

      <MessageModal
        open={modal}
        onClose={() => setModal(false)}
        onSend={send}
        history={history}
      />
    </div>
  );
}
