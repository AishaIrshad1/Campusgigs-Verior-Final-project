import React from 'react';

// About page: describe the mission and vision of the platform
export default function About() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold mb-4">About CampusGigs</h1>
      <p className="leading-relaxed text-gray-700 dark:text-gray-300">
        CampusGigs is a peer‑to‑peer marketplace built exclusively for university students. Our mission is to
        empower talented students to share their skills and earn while they learn. From designing club posters
        to tutoring complex subjects, CampusGigs connects students who need services with those who can deliver
        quality work on time. We believe in fostering a collaborative community, promoting creativity and
        entrepreneurship, and helping students build real‑world experience.
      </p>
      <h2 className="text-2xl font-semibold mt-8 mb-2">Why only students?</h2>
      <p className="leading-relaxed text-gray-700 dark:text-gray-300">
        Students have unique skills, limited time, and often need flexible earning opportunities. By keeping
        CampusGigs student‑only, we ensure fair pricing, a safe environment, and a platform tailored to the
        academic calendar and campus life.
      </p>
      <h2 className="text-2xl font-semibold mt-8 mb-2">Our Vision</h2>
      <p className="leading-relaxed text-gray-700 dark:text-gray-300">
        We aim to become the go‑to marketplace for students worldwide, offering not just gig work but also
        opportunities to collaborate on projects, showcase portfolios, and build professional networks.
      </p>
    </div>
  );
}