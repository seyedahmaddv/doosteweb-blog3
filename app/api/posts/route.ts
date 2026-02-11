import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function POST(request: Request) {
  const body = (await request.json()) as {
    title?: string;
    slug?: string;
    excerpt?: string;
    content?: string;
    tags?: string[];
    relatedIds?: number[];
  };

  if (!body.title || !body.slug || !body.content) {
    return NextResponse.json({ error: 'title, slug, content are required' }, { status: 400 });
  }

  const post = await prisma.post.create({
    data: {
      title: body.title,
      slug: body.slug,
      excerpt: body.excerpt ?? '',
      content: body.content,
      tags: body.tags ?? [],
      relatedPosts: {
        connect: (body.relatedIds ?? []).map((id) => ({ id })),
      },
    },
  });

  return NextResponse.json(post, { status: 201 });
}
