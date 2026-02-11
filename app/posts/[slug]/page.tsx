import { notFound } from 'next/navigation';
import Link from 'next/link';
import { CommentForm } from '@/components/CommentForm';
import { PostLikeButton } from '@/components/PostLikeButton';
import { getPostBySlug } from '@/lib/posts';

type PostPageProps = {
  params: Promise<{ slug: string }>;
};

export default async function PostPage({ params }: PostPageProps) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);

  if (!post || !post.isPublished) {
    notFound();
  }

  return (
    <article>
      <h1>{post.title}</h1>
      <PostLikeButton postId={post.id} initialLikes={post._count.likes} />
      <section dangerouslySetInnerHTML={{ __html: post.content }} />

      <section>
        <h2>نظرات تایید شده ({post.comments.length})</h2>
        {post.comments.map((comment) => (
          <div key={comment.id}>
            <strong>{comment.authorName}</strong>
            <p>{comment.body}</p>
          </div>
        ))}
      </section>

      <CommentForm postId={post.id} />

      <section>
        <h3>پست‌های مرتبط</h3>
        <ul>
          {post.relatedPosts.map((related) => (
            <li key={related.id}>
              <Link href={`/posts/${related.slug}`}>{related.title}</Link>
            </li>
          ))}
        </ul>
      </section>
    </article>
  );
}
