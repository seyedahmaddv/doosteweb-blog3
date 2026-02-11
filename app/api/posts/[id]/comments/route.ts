import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

type RouteContext = {
  params: Promise<{ id: string }>;
};

export async function POST(request: Request, context: RouteContext) {
  const { id } = await context.params;
  const postId = Number.parseInt(id, 10);
  const payload = (await request.json()) as {
    authorName?: string;
    body?: string;
  };

  if (Number.isNaN(postId) || !payload.authorName || !payload.body) {
    return NextResponse.json({ error: 'Invalid payload' }, { status: 400 });
  }

  const comment = await prisma.comment.create({
    data: {
      postId,
      authorName: payload.authorName,
      body: payload.body,
    },
  });

  return NextResponse.json(comment, { status: 201 });
}
