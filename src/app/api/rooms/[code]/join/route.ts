import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { getRandomColor } from '@/lib/utils';

export async function POST(
  request: NextRequest,
  { params }: { params: { code: string } }
) {
  try {
    const { displayName } = await request.json();

    // Find room
    const room = await prisma.room.findUnique({
      where: { code: params.code },
    });

    if (!room) {
      return NextResponse.json({ error: 'Room not found' }, { status: 404 });
    }

    // Check if participant already exists
    const existing = await prisma.participant.findFirst({
      where: {
        roomId: room.id,
        displayName: displayName,
      },
    });

    if (existing) {
      return NextResponse.json(
        { participantId: existing.id },
        { status: 200 }
      );
    }

    // Create new participant
    const participant = await prisma.participant.create({
      data: {
        roomId: room.id,
        displayName,
        color: getRandomColor(),
      },
    });

    return NextResponse.json(
      { participantId: participant.id },
      { status: 201 }
    );
  } catch (error) {
    console.error('Error joining room:', error);
    return NextResponse.json(
      { error: 'Failed to join room' },
      { status: 500 }
    );
  }
}
