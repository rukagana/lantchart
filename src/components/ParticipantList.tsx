'use client';

interface Participant {
  id: string;
  displayName: string;
  color: string;
  joinedAt: string;
}

interface ParticipantListProps {
  participants: Participant[];
}

export default function ParticipantList({ participants }: ParticipantListProps) {
  return (
    <div className="glass p-4 rounded-lg">
      <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
        👥 Participants ({participants.length})
      </h3>
      <div className="space-y-2">
        {participants.map((participant) => (
          <div
            key={participant.id}
            className="flex items-center gap-3 p-3 bg-slate-700/30 rounded-lg hover:bg-slate-700/50 transition-colors"
          >
            <div
              className="w-3 h-3 rounded-full"
              style={{ backgroundColor: participant.color }}
            ></div>
            <span className="text-sm text-white truncate">
              {participant.displayName}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
