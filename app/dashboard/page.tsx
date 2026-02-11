import { DashboardClient } from '@/components/DashboardClient';
import { getPendingComments, getPublishedPosts } from '@/lib/posts';

export default async function DashboardPage() {
  const [pendingComments, posts] = await Promise.all([getPendingComments(), getPublishedPosts()]);

  return (
    <section>
      <h1>پیشخوان مدیریت</h1>
      <p>از اینجا می‌توانید پست جدید بسازید و نظرات را تایید کنید.</p>
      <p>تعداد کل پست‌های منتشر شده: {posts.length}</p>
      <DashboardClient pendingComments={pendingComments} />
    </section>
  );
}
