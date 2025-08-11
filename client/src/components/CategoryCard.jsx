import React from 'react';
import {
  Paintbrush,
  Code,
  PenLine,
  BookOpen,
  Megaphone,
  Video,
  User
} from 'lucide-react';

// Map category names to icons and colors
const ICON_MAP = {
  Design: { icon: Paintbrush, color: '#E91E63' },   // Pink
  Development: { icon: Code, color: '#2196F3' },    // Blue
  Writing: { icon: PenLine, color: '#FF9800' },     // Orange
  Tutoring: { icon: BookOpen, color: '#4CAF50' },   // Green
  Marketing: { icon: Megaphone, color: '#9C27B0' }, // Purple
  Video: { icon: Video, color: '#F44336' }          // Red
};

export default function CategoryCard({ name, active, onClick }) {
  const { icon: Icon, color } = ICON_MAP[name] || { icon: User, color: '#9E9E9E' }; // Grey default

  return (
    <button
      onClick={onClick}
      className={`card p-4 w-full text-left transition-transform hover:-translate-y-0.5 ${
        active ? 'ring-2 ring-cyan' : ''
      }`}
    >
      <div className="text-2xl">
        <Icon className="w-6 h-6" color={color} />
      </div>
      <div className="mt-2 font-semibold">{name}</div>
    </button>
  );
}
