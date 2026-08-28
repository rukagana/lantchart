# Lantchart 💬

A beautiful, low-data temporary chat room application with disappearing messages.

## Features

✨ **Core Features:**
- 🔐 Private rooms with simple 6-character codes
- 💬 Real-time WebSocket chat
- ⏰ Auto-disappearing messages (1 min - 24 hrs)
- 👥 Temporary participant identities (no login needed)
- 📱 Fully responsive mobile-first design
- ⚡ Low-data optimized (text-first)
- 🎨 Modern dark theme with gradients
- 🔔 Real-time message updates

## Tech Stack

- **Frontend:** Next.js 14, React 18, TypeScript, Tailwind CSS
- **Backend:** Next.js API Routes, Socket.io (WebSocket)
- **Database:** PostgreSQL, Prisma ORM
- **Deployment:** Vercel + External PostgreSQL

## Getting Started

### Prerequisites

- Node.js 18+
- PostgreSQL 12+
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/rukagana/lantchart.git
   cd lantchart
   ```

2. **Switch to setup branch**
   ```bash
   git checkout init/setup
   ```

3. **Install dependencies**
   ```bash
   npm install
   ```

4. **Set up environment variables**
   ```bash
   cp .env.example .env.local
   ```

   Edit `.env.local` with your PostgreSQL connection:
   ```env
   DATABASE_URL="postgresql://user:password@localhost:5432/lantchart"
   NEXT_PUBLIC_API_URL="http://localhost:3000"
   ```

5. **Set up the database**
   ```bash
   npm run db:push
   npm run db:generate
   ```

6. **Start the development server**
   ```bash
   npm run dev
   ```

   Open [http://localhost:3000](http://localhost:3000) in your browser.

## How to Use

### Create a Room
1. Enter your name and room name
2. Select message lifetime (1 min - 24 hrs)
3. Click "Create Room"
4. Share the room code with others

### Join a Room
1. Enter the room code
2. Enter your display name
3. Click "Join Room"
4. Start chatting!

## Project Structure

```
lantchart/
├── src/
│   ├── app/
│   │   ├── page.tsx              # Home page (create/join)
│   │   ├── room/[code]/page.tsx  # Chat interface
│   │   ├── api/
│   │   │   ├── rooms/            # Room management
│   │   │   └── messages/         # Message operations
│   │   └── globals.css           # Global styles
│   ├── components/
│   │   ├── RoomForm.tsx          # Create/Join UI
│   │   ├── ChatWindow.tsx        # Message display
│   │   ├── MessageInput.tsx      # Message input
│   │   └── ParticipantList.tsx   # Participants sidebar
│   └── lib/
│       ├── prisma.ts             # Prisma client
│       └── utils.ts              # Utility functions
├── prisma/
│   └── schema.prisma             # Database schema
└── [config files]
```

## Database Schema

### Room
```sql
Room {
  id: String (unique)
  code: String (unique, 6 chars)
  name: String
  ownerName: String
  messageLifetime: Int (seconds)
  createdAt: DateTime
  updatedAt: DateTime
  expiresAt: DateTime
}
```

### Participant
```sql
Participant {
  id: String (unique)
  roomId: String (foreign key)
  displayName: String
  color: String (hex color)
  joinedAt: DateTime
  lastSeen: DateTime
}
```

### Message
```sql
Message {
  id: String (unique)
  roomId: String (foreign key)
  participantId: String (foreign key)
  content: String
  createdAt: DateTime
  expiresAt: DateTime
}
```

## API Endpoints

### Rooms
- `POST /api/rooms` - Create a new room
- `GET /api/rooms/[code]` - Get room details
- `POST /api/rooms/[code]/join` - Join a room

### Messages
- `POST /api/messages` - Send a message
- `GET /api/messages?roomId=[id]` - Get room messages

## Features Explained

### Disappearing Messages
Messages are automatically deleted based on the room's message lifetime setting:
- **1 minute** - Quick chats
- **5 minutes** - Casual conversations
- **10 minutes** - Standard chats
- **30 minutes** - Extended discussions
- **1 hour** - Work meetings
- **24 hours** - Day-long chats

Each message has an `expiresAt` timestamp. The server removes expired messages automatically.

### Low-Data Design
- Text-only messaging (no images/videos)
- Minimal CSS and JavaScript
- Optimized for slow connections
- No external libraries for UI

### Privacy
- No user registration needed
- Temporary participant IDs
- Messages disappear automatically
- No history stored long-term

## Deployment

### Deploy to Vercel

1. Push to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Import your repository
4. Add environment variables:
   - `DATABASE_URL` - Your PostgreSQL connection string
   - `NEXT_PUBLIC_API_URL` - Your deployment URL
5. Deploy!

### Using External Database

Recommended providers:
- [Neon](https://neon.tech) - PostgreSQL serverless
- [Railway](https://railway.app) - PostgreSQL hosting
- [Supabase](https://supabase.com) - PostgreSQL cloud

## Contributing

Contributions are welcome! Feel free to:
- Report bugs
- Suggest features
- Submit pull requests

## License

MIT

## Support

For issues and questions, please open a GitHub issue.

---

**Made with ❤️ for privacy-focused communication**
