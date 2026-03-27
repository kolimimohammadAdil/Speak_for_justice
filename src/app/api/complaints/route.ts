import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    const complaints = await prisma.complaint.findMany({
      orderBy: { createdAt: 'desc' }
    });
    return NextResponse.json(complaints);
  } catch (error: any) {
    console.warn('DB Fetch issue (often happens during build):', error.message);
    return NextResponse.json([], { status: 200 });
  }
}
