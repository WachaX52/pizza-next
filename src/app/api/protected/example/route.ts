import { NextResponse } from 'next/server';
import { getCurrentUser, requireAuth } from '@/lib/auth/middleware';

// Example of a protected API route
export async function GET() {
  try {
    const user = await getCurrentUser();
    
    // Option 1: Return 401 if not authenticated
    if (!user) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      );
    }

    // Option 2: Use requireAuth (throws error if not authenticated)
    // requireAuth(user);

    // User is authenticated - return protected data
    return NextResponse.json({
      message: 'This is protected data',
      user: {
        id: user.id,
        email: user.email,
      },
    });
  } catch (error) {
    console.error('Protected route error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

export async function POST() {
  try {
    const user = await getCurrentUser();
    requireAuth(user); // Throws if not authenticated

    // User is authenticated - process request
    return NextResponse.json({
      success: true,
      message: 'Action completed successfully',
    });
  } catch (error) {
    if (error instanceof Error && error.message === 'Unauthorized') {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      );
    }

    console.error('Protected route error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
