'use client';

import { useState } from 'react';
import { PostEditorForm } from '@/components/PostEditorForm';

type PendingComment = {
  id: number;
  authorName: string;
  body: string;
  post: {
    title: string;
  };
};

type DashboardClientProps = {
  pendingComments: PendingComment[];
};

export function DashboardClient({ pendingComments }: DashboardClientProps) {
  const [items, setItems] = useState(pendingComments);

  const approve = async (id: number) => {
    const response = await fetch(`/api/comments/${id}/approve`, { method: 'POST' });
    if (!response.ok) return;
    setItems((previous) => previous.filter((item) => item.id !== id));
  };

  return (
    <div>
      <PostEditorForm />
      <section>
        <h2>مدیریت نظرات در انتظار تایید</h2>
        {items.length === 0 ? <p>موردی برای تایید وجود ندارد.</p> : null}
        {items.map((comment) => (
          <article key={comment.id}>
            <h4>{comment.post.title}</h4>
            <strong>{comment.authorName}</strong>
            <p>{comment.body}</p>
            <button type="button" onClick={() => approve(comment.id)}>
              تایید نظر
            </button>
          </article>
        ))}
      </section>
    </div>
  );
}
