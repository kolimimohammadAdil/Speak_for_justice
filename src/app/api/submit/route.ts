import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function POST(req: Request) {
  try {
    const { language, rawText, incidentType, location, suspectDetails } = await req.json();

    const complaint = await prisma.complaint.create({
      data: {
        language: language || 'en',
        rawText: rawText || '',
        incidentType: incidentType || 'General Complaint',
        location: location || 'Unknown',
        suspectDetails: suspectDetails || 'None',
        status: 'SUBMITTED'
      }
    });

    return NextResponse.json({ success: true, id: complaint.id });
  } catch (error) {
    console.error('Submit Error:', error);
    return NextResponse.json({ error: 'Failed to submit complaint' }, { status: 500 });
  }
}
