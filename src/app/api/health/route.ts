import { NextResponse } from 'next/server';
import { siteConfig } from '@/config/site';

export async function GET() {
  return NextResponse.json({
    status: 'healthy',
    uptime: process.uptime(),
    timestamp: new Date().toISOString(),
    service: siteConfig.name,
    environment: process.env.NODE_ENV,
    cms: {
      baseUrl: siteConfig.cms.baseUrl,
      subsidiaryCode: siteConfig.cms.subsidiaryCode,
      hasApiKey: Boolean(process.env.CMS_API_KEY),
    },
  });
}
