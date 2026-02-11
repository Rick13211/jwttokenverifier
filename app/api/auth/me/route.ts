import { NextRequest, NextResponse } from 'next/server';
import { authenticateToken } from '@/middleware/auth';
import connectDB from '@/lib/mongodb';
import User from '@/models/User';
import { AuthResponse, ErrorResponse } from '@/types';

export async function GET(request: NextRequest) {
  try {
    const authResult = await authenticateToken(request);

    if (authResult instanceof NextResponse) {
      return authResult;
    }

    const { user } = authResult;

    await connectDB();

    const fullUser = await User.findById(user.userId).select('-password');

    if (!fullUser) {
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
        message: 'User details retrieved successfully',
        user: {
          id: fullUser._id.toString(),
          email: fullUser.email,
          name: fullUser.name,
        },
      } as AuthResponse,
      { status: 200 }
    );
  } catch (error: any) {
    console.error('Get user details error:', error);
    return NextResponse.json(
      {
        success: false,
        message: 'Failed to get user details',
        error: error.message,
      } as ErrorResponse,
      { status: 500 }
    );
  }
}
