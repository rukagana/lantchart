import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function POST(request: NextRequest) {
  try {
    const { roomId, participantId, content } = await request.json();

    if (!roomId || !participantId || !content) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    // Get room to get message lifetime
    const room = await prisma.room.findUnique({
      where: { id: roomId },
    });

    if (!room) {
      return NextResponse.json({ error: 'Room not found' }, { status: 404 });
    }

    // Verify participant belongs to room
    const participant = await prisma.participant.findFirst({
      where: {
        id: participantId,
        roomId: roomId,
      },
    });

    if (!participant) {
      return NextResponse.json(
        { error: 'Participant not in room' },
        { status: 403 }
      );
    }

    // Create message
    const message = await prisma.message.create({
      data: {
        roomId,
        participantId,
        content,
        expiresAt: new Date(Date.now() + room.messageLifetime * 1000),
      },
      include: {
        participant: true,
      },
    });

    return NextResponse.json(message, { status: 201 });
  } catch (error) {
    console.error('Error creating message:', error);
    return NextResponse.json(
      { error: 'Failed to send message' },
      { status: 500 }
    );
  }
}

export async function GET(request: NextRequest) {
  try {
    const roomId = request.nextUrl.searchParams.get('roomId');

    if (!roomId) {
      return NextResponse.json(
        { error: 'Missing roomId' },
        { status: 400 }
      );
    }

    const messages = await prisma.message.findMany({
      where: {
        roomId,
        expiresAt: { gt: new Date() },
      },
      include: {
        participant: true,
      },
      orderBy: { createdAt: 'asc' },
      take: 100,
    });

    return NextResponse.json(messages);
  } catch (error) {
    console.error('Error fetching messages:', error);
    return NextResponse.json(
      { error: 'Failed to fetch messages' },
      { status: 500 }
    );
  }
}
