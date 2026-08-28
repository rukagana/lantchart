import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { generateRoomCode, getRandomColor } from '@/lib/utils';

export async function POST(request: NextRequest) {
  try {
    const { name, ownerName, messageLifetime } = await request.json();

    // Generate unique room code
    let code: string;
    let exists = true;
    while (exists) {
      code = generateRoomCode();
      const existing = await prisma.room.findUnique({ where: { code } });
      exists = !!existing;
    }

    // Create room
    const room = await prisma.room.create({
      data: {
        code,
        name,
        ownerName,
        messageLifetime,
        expiresAt: new Date(Date.now() + 24 * 60 * 60 * 1000), // Room expires in 24 hours
      },
    });

    // Create owner as first participant
    const participant = await prisma.participant.create({
      data: {
        roomId: room.id,
        displayName: ownerName,
        color: getRandomColor(),
      },
    });

    return NextResponse.json(
      { code: room.code, roomId: room.id, participantId: participant.id },
      { status: 201 }
    );
  } catch (error) {
    console.error('Error creating room:', error);
    return NextResponse.json(
      { error: 'Failed to create room' },
      { status: 500 }
    );
  }
}
