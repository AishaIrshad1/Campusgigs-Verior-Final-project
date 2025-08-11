import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppData } from '../context/AppDataContext.jsx';

// Search bar that updates the global query state and navigates to services
export default function SearchBar() {
  const [q, setQ] = useState('');
  const navigate = useNavigate();
  const { setQuery } = useAppData();

  const go = () => {
    setQuery((s) => ({ ...s, q, page: 1 }));
    navigate('/services');
  };

  return (
    <div className="flex gap-2">
      <input
        value={q}
        onChange={(e) => setQ(e.target.value)}
        className="input"
        placeholder="Search services… e.g. logo, React, tutoring"
      />
      <button onClick={go} className="btn btn-primary">
        Search
      </button>
    </div>
  );
}