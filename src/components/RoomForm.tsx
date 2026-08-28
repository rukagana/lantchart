'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import axios from 'axios';

interface RoomFormProps {
  isCreating: boolean;
  setIsCreating: (value: boolean) => void;
}

export default function RoomForm({ isCreating, setIsCreating }: RoomFormProps) {
  const router = useRouter();
  const [mode, setMode] = useState<'create' | 'join'>('create');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Create room form
  const [roomName, setRoomName] = useState('');
  const [ownerName, setOwnerName] = useState('');
  const [messageLifetime, setMessageLifetime] = useState('300');

  // Join room form
  const [roomCode, setRoomCode] = useState('');
  const [participantName, setParticipantName] = useState('');

  const handleCreateRoom = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const response = await axios.post('/api/rooms', {
        name: roomName || 'Untitled Room',
        ownerName: ownerName || 'Anonymous',
        messageLifetime: parseInt(messageLifetime),
      });

      const { code, participantId } = response.data;
      router.push(`/room/${code}?participant=${participantId}`);
    } catch (err: any) {
      setError(err.response?.data?.error || 'Failed to create room');
    } finally {
      setLoading(false);
    }
  };

  const handleJoinRoom = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const response = await axios.post(`/api/rooms/${roomCode}/join`, {
        displayName: participantName || 'Guest',
      });

      const { participantId } = response.data;
      router.push(`/room/${roomCode}?participant=${participantId}`);
    } catch (err: any) {
      setError(err.response?.data?.error || 'Failed to join room');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full">
      {/* Mode Tabs */}
      <div className="flex gap-4 mb-6 bg-slate-800/30 p-1 rounded-lg border border-slate-700/50">
        <button
          onClick={() => { setMode('create'); setError(''); }}
          className={`flex-1 py-3 px-4 rounded-md font-medium transition-all duration-300 ${
            mode === 'create'
              ? 'bg-blue-500 text-white shadow-lg shadow-blue-500/30'
              : 'text-slate-300 hover:text-white'
          }`}
        >
          Create Room
        </button>
        <button
          onClick={() => { setMode('join'); setError(''); }}
          className={`flex-1 py-3 px-4 rounded-md font-medium transition-all duration-300 ${
            mode === 'join'
              ? 'bg-blue-500 text-white shadow-lg shadow-blue-500/30'
              : 'text-slate-300 hover:text-white'
          }`}
        >
          Join Room
        </button>
      </div>

      {/* Error message */}
      {error && (
        <div className="mb-4 p-3 bg-red-500/20 border border-red-500/50 rounded-lg text-red-200 text-sm animate-fade-in-up">
          {error}
        </div>
      )}

      {/* Create Room Form */}
      {mode === 'create' && (
        <form onSubmit={handleCreateRoom} className="space-y-4 animate-fade-in-up">
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">Your Name</label>
            <input
              type="text"
              value={ownerName}
              onChange={(e) => setOwnerName(e.target.value)}
              placeholder="Enter your name (optional)"
              className="w-full px-4 py-3 bg-slate-800/50 border border-slate-600 rounded-lg text-white placeholder-slate-500 focus:border-blue-500 focus:ring-1 focus:ring-blue-500/30 transition-all duration-300"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">Room Name</label>
            <input
              type="text"
              value={roomName}
              onChange={(e) => setRoomName(e.target.value)}
              placeholder="e.g., Project Discussion"
              className="w-full px-4 py-3 bg-slate-800/50 border border-slate-600 rounded-lg text-white placeholder-slate-500 focus:border-blue-500 focus:ring-1 focus:ring-blue-500/30 transition-all duration-300"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">Message Lifetime</label>
            <select
              value={messageLifetime}
              onChange={(e) => setMessageLifetime(e.target.value)}
              className="w-full px-4 py-3 bg-slate-800/50 border border-slate-600 rounded-lg text-white focus:border-blue-500 focus:ring-1 focus:ring-blue-500/30 transition-all duration-300"
            >
              <option value="60">1 minute</option>
              <option value="300">5 minutes</option>
              <option value="600">10 minutes</option>
              <option value="1800">30 minutes</option>
              <option value="3600">1 hour</option>
              <option value="86400">24 hours</option>
            </select>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 bg-gradient-to-r from-blue-500 to-cyan-500 text-white font-semibold rounded-lg hover:shadow-lg hover:shadow-blue-500/30 disabled:opacity-50 disabled:cursor-not-allowed transform hover:scale-105 transition-all duration-300"
          >
            {loading ? 'Creating...' : 'Create Room'}
          </button>
        </form>
      )}

      {/* Join Room Form */}
      {mode === 'join' && (
        <form onSubmit={handleJoinRoom} className="space-y-4 animate-fade-in-up">
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">Room Code</label>
            <input
              type="text"
              value={roomCode}
              onChange={(e) => setRoomCode(e.target.value.toUpperCase())}
              placeholder="e.g., A7K92P"
              maxLength={6}
              className="w-full px-4 py-3 bg-slate-800/50 border border-slate-600 rounded-lg text-white placeholder-slate-500 focus:border-blue-500 focus:ring-1 focus:ring-blue-500/30 transition-all duration-300 uppercase tracking-widest text-lg font-bold text-center"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">Your Name</label>
            <input
              type="text"
              value={participantName}
              onChange={(e) => setParticipantName(e.target.value)}
              placeholder="Enter a display name"
              className="w-full px-4 py-3 bg-slate-800/50 border border-slate-600 rounded-lg text-white placeholder-slate-500 focus:border-blue-500 focus:ring-1 focus:ring-blue-500/30 transition-all duration-300"
            />
          </div>

          <button
            type="submit"
            disabled={loading || !roomCode}
            className="w-full py-3 bg-gradient-to-r from-blue-500 to-cyan-500 text-white font-semibold rounded-lg hover:shadow-lg hover:shadow-blue-500/30 disabled:opacity-50 disabled:cursor-not-allowed transform hover:scale-105 transition-all duration-300"
          >
            {loading ? 'Joining...' : 'Join Room'}
          </button>
        </form>
      )}
    </div>
  );
}
