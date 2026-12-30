import { NextResponse } from 'next/server';
import { SITE_VERSION } from '@/data/site-data';

export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';

export function GET() {
  return NextResponse.json(
    {
      status: 'ok',
      service: 'ministersofstate-website',
      version: SITE_VERSION,
      distributionChannels: ['Steam', 'Apple App Store', 'Google Play Store', 'Standalone'],
      timestamp: new Date().toISOString(),
    },
    {
      status: 200,
      headers: {
        'Cache-Control': 'no-store, max-age=0',
      },
    }
  );
}
