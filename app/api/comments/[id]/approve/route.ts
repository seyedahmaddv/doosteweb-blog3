import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

type RouteContext = {
  params: Promise<{ id: string }>;
};

export async function POST(_: Request, context: RouteContext) {
  const { id } = await context.params;
  const commentId = Number.parseInt(id, 10);

  if (Number.isNaN(commentId)) {
    return NextResponse.json({ error: 'Invalid comment id' }, { status: 400 });
  }

  const comment = await prisma.comment.update({
    where: { id: commentId },
    data: { isApproved: true },
  });

  return NextResponse.json(comment);
}
