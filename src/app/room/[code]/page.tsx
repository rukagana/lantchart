'use client';

import { useEffect, useState } from 'react';
import { useParams, useSearchParams } from 'next/navigation';
import axios from 'axios';
import ChatWindow from '@/components/ChatWindow';
import MessageInput from '@/components/MessageInput';
import ParticipantList from '@/components/ParticipantList';

interface Room {
  id: string;
  code: string;
  name: string;
  ownerName: string;
  messageLifetime: number;
  participants: any[];
  messages: any[];
}

export default function RoomPage() {
  const params = useParams();
  const searchParams = useSearchParams();
  const code = params.code as string;
  const participantId = searchParams.get('participant');

  const [room, setRoom] = useState<Room | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchRoom = async () => {
      try {
        const response = await axios.get(`/api/rooms/${code}`);
        setRoom(response.data);
      } catch (err: any) {
        setError(err.response?.data?.error || 'Failed to load room');
      } finally {
        setLoading(false);
      }
    };

    if (code) {
      fetchRoom();
      const interval = setInterval(fetchRoom, 3000); // Refresh every 3 seconds
      return () => clearInterval(interval);
    }
  }, [code]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-primary to-slate-900 flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block animate-spin mb-4">
            <div className="w-12 h-12 border-4 border-slate-600 border-t-blue-500 rounded-full"></div>
          </div>
          <p className="text-slate-300">Loading room...</p>
        </div>
      </div>
    );
  }

  if (error || !room) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-primary to-slate-900 flex items-center justify-center px-4">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-white mb-4">Room Not Found</h1>
          <p className="text-slate-300 mb-8">{error || 'The room you are looking for does not exist.'}</p>
          <a href="/" className="px-6 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors">
            Go Home
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-primary to-slate-900 flex flex-col">
      {/* Header */}
      <header className="border-b border-slate-700/50 bg-slate-900/50 backdrop-blur">
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-white">{room.name}</h1>
            <p className="text-sm text-slate-400">Code: {room.code}</p>
          </div>
          <a href="/" className="px-4 py-2 text-slate-300 hover:text-white transition-colors">
            ← Exit
          </a>
        </div>
      </header>

      {/* Main Chat Area */}
      <div className="flex-1 flex gap-4 overflow-hidden px-4 py-4">
        {/* Chat Messages */}
        <div className="flex-1 flex flex-col">
          <ChatWindow roomId={room.id} messages={room.messages} />
          {participantId && (
            <MessageInput roomId={room.id} participantId={participantId} onMessageSent={() => {}} />
          )}
        </div>

        {/* Sidebar - Participants */}
        <div className="w-64 hidden lg:block">
          <ParticipantList participants={room.participants} />
        </div>
      </div>
    </div>
  );
}
