'use client';

import { useState } from 'react';
import axios from 'axios';

interface MessageInputProps {
  roomId: string;
  participantId: string;
  onMessageSent: () => void;
}

export default function MessageInput({
  roomId,
  participantId,
  onMessageSent,
}: MessageInputProps) {
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!message.trim()) return;

    setLoading(true);

    try {
      await axios.post('/api/messages', {
        roomId,
        participantId,
        content: message,
      });

      setMessage('');
      onMessageSent();
    } catch (error) {
      console.error('Error sending message:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSend} className="flex gap-3 mt-4">
      <input
        type="text"
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        placeholder="Type a message..."
        disabled={loading}
        className="flex-1 px-4 py-3 bg-slate-800/50 border border-slate-600 rounded-lg text-white placeholder-slate-500 focus:border-blue-500 focus:ring-1 focus:ring-blue-500/30 transition-all duration-300 disabled:opacity-50"
      />
      <button
        type="submit"
        disabled={loading || !message.trim()}
        className="px-6 py-3 bg-gradient-to-r from-blue-500 to-cyan-500 text-white font-medium rounded-lg hover:shadow-lg hover:shadow-blue-500/30 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300"
      >
        {loading ? '...' : 'Send'}
      </button>
    </form>
  );
}
