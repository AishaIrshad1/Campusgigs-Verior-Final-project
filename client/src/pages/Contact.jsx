import React, { useState } from 'react';

// Contact page with a simple feedback form
export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const onSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };
  return (
    <div className="max-w-4xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold mb-4">Contact Us</h1>
      <p className="text-gray-700 dark:text-gray-300 mb-6">
        Have questions or feedback? Send us a message and we’ll get back to you soon.
      </p>
      {submitted ? (
        <div className="p-4 bg-green-100 text-green-700 rounded-md">
          Thanks for reaching out! We’ll be in touch.
        </div>
      ) : (
        <form onSubmit={onSubmit} className="space-y-4 max-w-md">
          <div>
            <label className="label">Name</label>
            <input
              className="input"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              required
            />
          </div>
          <div>
            <label className="label">Email</label>
            <input
              className="input"
              type="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              required
            />
          </div>
          <div>
            <label className="label">Message</label>
            <textarea
              className="input h-32"
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              required
            />
          </div>
          <button className="btn btn-primary">Send</button>
        </form>
      )}
    </div>
  );
}