import React, { useState } from 'react';

// Modal used for contacting sellers. Demo-only chat UI.
export default function MessageModal({ open, onClose, onSend, history = [] }) {
  const [text, setText] = useState('');
  if (!open) return null;
  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center p-4">
      <div className="card w-full max-w-lg">
        <div className="p-4 border-b border-gray-100 dark:border-white/10 flex justify-between items-center">
          <h3 className="font-semibold">Contact Seller</h3>
          <button onClick={onClose} className="text-gray-500 hover:text-indigo">
            ✕
          </button>
        </div>
        <div className="p-4 max-h-[50vh] overflow-auto space-y-2">
          {history.map((m) => (
            <div
              key={m.id}
              className={`p-2 rounded-md ${m.mine ? 'bg-indigo/10 text-indigo self-end ml-auto' : 'bg-gray-100 dark:bg-white/10'}`}
            >
              <div className="text-sm">{m.text}</div>
              <div className="text-[10px] text-gray-500 mt-1">{new Date(m.createdAt).toLocaleString()}</div>
            </div>
          ))}
        </div>
        <div className="p-4 border-t border-gray-100 dark:border-white/10 flex gap-2">
          <input
            className="input"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Type a message..."
          />
          <button
            className="btn btn-primary"
            onClick={() => {
              if (!text.trim()) return;
              onSend(text);
              setText('');
            }}
          >
            Send
          </button>
        </div>
      </div>
    </div>
  );
}