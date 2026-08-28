'use client';

import { useEffect, useRef } from 'react';
import { formatTime } from '@/lib/utils';

interface Message {
  id: string;
  content: string;
  participant: {
    displayName: string;
    color: string;
  };
  createdAt: string;
  expiresAt: string;
}

interface ChatWindowProps {
  roomId: string;
  messages: Message[];
}

export default function ChatWindow({ roomId, messages }: ChatWindowProps) {
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  if (messages.length === 0) {
    return (
      <div className="flex-1 flex items-center justify-center">
        <div className="text-center">
          <div className="text-4xl mb-4">💬</div>
          <p className="text-slate-400">No messages yet. Start the conversation!</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 overflow-y-auto space-y-4 pb-4">
      {messages.map((message) => (
        <div
          key={message.id}
          className="animate-slide-in-right glass p-4 rounded-lg"
        >
          <div className="flex items-start justify-between mb-2">
            <div className="flex items-center gap-2">
              <div
                className="w-3 h-3 rounded-full"
                style={{ backgroundColor: message.participant.color }}
              ></div>
              <span
                className="font-semibold"
                style={{ color: message.participant.color }}
              >
                {message.participant.displayName}
              </span>
            </div>
            <span className="text-xs text-slate-500">
              {formatTime(new Date(message.createdAt))}
            </span>
          </div>
          <p className="text-slate-200 break-words">{message.content}</p>
        </div>
      ))}
      <div ref={messagesEndRef} />
    </div>
  );
}
