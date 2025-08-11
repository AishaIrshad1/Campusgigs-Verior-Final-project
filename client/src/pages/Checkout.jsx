import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';

// Dummy checkout page for demonstration (no real payments)
export default function Checkout() {
  const { id } = useParams();
  const [s, setS] = useState(null);
  useEffect(() => {
    fetch(`/api/services/${id}`).then((r) => r.json()).then(setS);
  }, [id]);
  if (!s) return <div className="max-w-4xl mx-auto px-4 py-10">Loading…</div>;
  return (
    <div className="max-w-4xl mx-auto px-4 py-10">
      <h1 className="text-2xl font-bold mb-4">Dummy Checkout</h1>
      <div className="card p-6 grid md:grid-cols-2 gap-4">
        <img src={s.images?.[0]} className="rounded-lg aspect-video object-cover" />
        <div>
          <div className="font-semibold text-lg">{s.title}</div>
          <div className="text-sm text-gray-500">{s.category}</div>
          {/* Price displayed in PKR (Pakistani Rupees) */}
          <div className="mt-3 text-3xl font-extrabold text-indigo">Rs. {s.price}</div>
          <p className="text-sm mt-2">Delivery in {s.deliveryTime} days • No real payment; this is a demo.</p>
          <button className="btn btn-primary mt-4">Place Order (Demo)</button>
        </div>
      </div>
    </div>
  );
}