import Link from 'next/link';
import { getPublishedPosts } from '@/lib/posts';

export default async function HomePage() {
  const posts = await getPublishedPosts();

  return (
    <section>
      <h1>وبلاگ من</h1>
      {posts.length === 0 ? <p>هنوز پستی منتشر نشده است.</p> : null}
      {posts.map((post) => (
        <article key={post.id}>
          <h2>
            <Link href={`/posts/${post.slug}`}>{post.title}</Link>
          </h2>
          <p>{post.excerpt}</p>
          <small>
            ❤️ {post._count.likes} | 💬 {post._count.comments}
          </small>
        </article>
      ))}
    </section>
  );
}
