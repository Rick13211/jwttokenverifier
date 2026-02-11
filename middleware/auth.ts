import { NextRequest, NextResponse } from 'next/server';
import { verifyToken } from '@/lib/jwt';
import { JWTPayload } from '@/types';

export async function authenticateToken(
  request: NextRequest
): Promise<{ user: JWTPayload } | NextResponse> {
  try {
    const authHeader = request.headers.get('authorization');
    const token = authHeader && authHeader.split(' ')[1];

    if (!token) {
      return NextResponse.json(
        { success: false, message: 'No token provided' },
        { status: 401 }
      );
    }

    const decoded = verifyToken(token);

    if (!decoded) {
      return NextResponse.json(
        { success: false, message: 'Invalid or expired token' },
        { status: 401 }
      );
    }

    return { user: decoded };
  } catch (error) {
    return NextResponse.json(
      { success: false, message: 'Authentication failed', error: String(error) },
      { status: 500 }
    );
  }
}
