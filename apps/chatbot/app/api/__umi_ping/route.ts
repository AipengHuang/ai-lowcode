import { NextResponse } from 'next/server';

/**
 * UMI心跳检测接口
 * 为了兼容ada-render应用的umi框架心跳检测
 */
export async function GET() {
  return NextResponse.json({ status: 'ok' });
}

export async function POST() {
  return NextResponse.json({ status: 'ok' });
}
