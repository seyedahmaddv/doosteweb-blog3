import { prisma } from '@/lib/prisma';

export async function getPublishedPosts() {
  return prisma.post.findMany({
    where: { isPublished: true },
    orderBy: { createdAt: 'desc' },
    include: {
      _count: {
        select: {
          likes: true,
          comments: {
            where: { isApproved: true },
          },
        },
      },
    },
  });
}

export async function getPostBySlug(slug: string) {
  return prisma.post.findUnique({
    where: { slug },
    include: {
      likes: true,
      comments: {
        where: { isApproved: true },
        orderBy: { createdAt: 'desc' },
      },
      relatedPosts: {
        where: { isPublished: true },
        take: 3,
      },
      _count: {
        select: {
          likes: true,
          comments: {
            where: { isApproved: true },
          },
        },
      },
    },
  });
}

export async function getPendingComments() {
  return prisma.comment.findMany({
    where: { isApproved: false },
    include: { post: true },
    orderBy: { createdAt: 'desc' },
  });
}
