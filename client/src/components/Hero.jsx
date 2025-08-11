import React from 'react';
import { Link } from 'react-router-dom';
import SearchBar from './SearchBar.jsx';

// Hero section on the landing page: tagline, CTA and search bar
export default function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 py-16 md:py-24 grid md:grid-cols-2 gap-8 items-center">
        <div>
          <h1 className="text-4xl md:text-5xl font-extrabold leading-tight">
            Skills Meet Opportunity — <span className="text-cyan">Only for Students</span>
          </h1>
          <p className="mt-4 text-gray-600 dark:text-gray-300">
            Offer your talents or hire classmates for quick, quality campus gigs.
          </p>
          <div className="mt-6">
            <Link to="/signup" className="btn btn-primary text-base">
              Join Now
            </Link>
          </div>
          <div className="mt-8">
            <SearchBar />
          </div>
        </div>
        <div className="relative">
          <img
            className="rounded-2xl shadow-card w-full"
            src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=1600&q=80&auto=format&fit=crop"
            alt="students collaborating"
          />
          <div className="absolute -bottom-4 -left-4 bg-white dark:bg-dark rounded-xl px-4 py-3 shadow-card">
            <p className="text-sm">
              <span className="font-semibold text-indigo">Trusted</span> by campuses in Pakistan
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}