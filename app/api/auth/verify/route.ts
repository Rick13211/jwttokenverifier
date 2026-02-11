import { NextRequest, NextResponse } from 'next/server';
import { verifyToken } from '@/lib/jwt';
import connectDB from '@/lib/mongodb';
import User from '@/models/User';
import { AuthResponse, ErrorResponse } from '@/types';

export async function GET(request: NextRequest) {
  try {
    const authHeader = request.headers.get('authorization');
    const token = authHeader && authHeader.split(' ')[1];

    if (!token) {
      return NextResponse.json(
        {
          success: false,
          message: 'No token provided. Please include token in Authorization header (Bearer <token>)',
        } as ErrorResponse,
        { status: 401 }
      );
    }

    const decoded = verifyToken(token);

    if (!decoded) {
      return NextResponse.json(
        {
          success: false,
          message: 'Invalid or expired token',
        } as ErrorResponse,
        { status: 401 }
      );
    }

    await connectDB();

    const user = await User.findById(decoded.userId).select('-password');

    if (!user) {
      return NextResponse.json(
        {
          success: false,
          message: 'User not found',
        } as ErrorResponse,
        { status: 404 }
      );
    }

    return NextResponse.json(
      {
        success: true,
        message: 'Token verified successfully',
        user: {
          id: user._id.toString(),
          email: user.email,
          name: user.name,
        },
      } as AuthResponse,
      { status: 200 }
    );
  } catch (error: any) {
    console.error('Token verification error:', error);
    return NextResponse.json(
      {
        success: false,
        message: 'Token verification failed',
        error: error.message,
      } as ErrorResponse,
      { status: 500 }
    );
  }
}
