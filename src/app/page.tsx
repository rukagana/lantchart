'use client';

import { useState } from 'react';
import RoomForm from '@/components/RoomForm';

export default function Home() {
  const [isCreating, setIsCreating] = useState(false);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-primary to-slate-900 flex flex-col items-center justify-center px-4 py-8 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2 animate-pulse"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl translate-x-1/2 translate-y-1/2 animate-pulse" style={{ animationDelay: '1s' }}></div>

      <div className="relative z-10 max-w-md w-full animate-fade-in-up">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-5xl md:text-6xl font-bold mb-4">
            <span className="gradient-text">Lantchart</span>
          </h1>
          <p className="text-xl text-slate-300 mb-2">Private Temporary Chat Rooms</p>
          <p className="text-sm text-slate-400">
            Create a room, share the code, chat, and let messages disappear
          </p>
        </div>

        {/* Main content */}
        <div className="space-y-6">
          <RoomForm isCreating={isCreating} setIsCreating={setIsCreating} />
        </div>

        {/* Features */}
        <div className="mt-12 pt-8 border-t border-slate-700/50">
          <h3 className="text-sm font-semibold text-slate-400 mb-4 uppercase tracking-wider">Why Lantchart?</h3>
          <div className="space-y-3 text-sm text-slate-400">
            <div className="flex items-start gap-3">
              <span className="text-blue-400 mt-1">🔐</span>
              <span>Private rooms with simple codes</span>
            </div>
            <div className="flex items-start gap-3">
              <span className="text-blue-400 mt-1">⏰</span>
              <span>Messages disappear automatically</span>
            </div>
            <div className="flex items-start gap-3">
              <span className="text-blue-400 mt-1">⚡</span>
              <span>Low-data, text-first design</span>
            </div>
            <div className="flex items-start gap-3">
              <span className="text-blue-400 mt-1">🎯</span>
              <span>No permanent accounts needed</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
