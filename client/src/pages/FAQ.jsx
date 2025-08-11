import React, { useState } from 'react';

const faqItems = [
  {
    question: 'How does CampusGigs work?',
    answer:
      'Browse or post gigs, contact the seller/buyer through our chat, and complete the work. Payments are simulated for demo purposes.'
  },
  {
    question: 'Is CampusGigs free to use?',
    answer:
      'Yes. There are no fees for posting or buying gigs in this demo. In a real version, a small commission would be taken to sustain the platform.'
  },
  {
    question: 'Who can join?',
    answer:
      'Any current university student can join and start selling or buying services.'
  },
  {
    question: 'How are payments handled?',
    answer:
      'This demo uses placeholder payments. In production, payments would be processed securely through a payment gateway.'
  }
];

export default function FAQ() {
  const [open, setOpen] = useState(null);
  return (
    <div className="max-w-4xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold mb-6">Frequently Asked Questions</h1>
      <div className="space-y-4">
        {faqItems.map((item, idx) => (
          <div
            key={idx}
            className="border border-gray-200 dark:border-white/10 rounded-md"
          >
            <button
              onClick={() => setOpen(open === idx ? null : idx)}
              className="w-full flex justify-between items-center p-4 text-left focus:outline-none"
            >
              {/* Question - darker and bolder */}
              <span className="font-medium text-gray-900 dark:text-white">
                {item.question}
              </span>
              <span className="text-xl text-gray-500 dark:text-gray-400">
                {open === idx ? '−' : '+'}
              </span>
            </button>
            {open === idx && (
              <div className="p-4 pt-0 text-gray-600 dark:text-gray-300">
                {item.answer}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
