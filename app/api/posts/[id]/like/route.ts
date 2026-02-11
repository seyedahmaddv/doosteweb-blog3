import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

type RouteContext = {
  params: Promise<{ id: string }>;
};

export async function POST(_: Request, context: RouteContext) {
  const { id } = await context.params;
  const postId = Number.parseInt(id, 10);

  if (Number.isNaN(postId)) {
    return NextResponse.json({ error: 'Invalid post id' }, { status: 400 });
  }

  await prisma.like.create({ data: { postId } });
  const likes = await prisma.like.count({ where: { postId } });

  return NextResponse.json({ likes });
}
