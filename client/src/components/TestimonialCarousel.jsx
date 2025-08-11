import React, { useEffect, useState } from 'react';

// Simple auto-advancing testimonial carousel used on landing page
export default function TestimonialCarousel({ items = [] }) {
  const [i, setI] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setI((prev) => (prev + 1) % items.length), 3500);
    return () => clearInterval(id);
  }, [items.length]);
  if (!items.length) return null;
  const t = items[i];
  return (
    <div className="card p-6 text-center">
      <p className="italic">“{t.quote}”</p>
      <div className="mt-3 font-semibold text-indigo">{t.name}</div>
      <div className="mt-4 h-1 w-24 bg-cyan mx-auto rounded-full"></div>
    </div>
  );
}