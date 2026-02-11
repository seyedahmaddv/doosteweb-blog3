'use client';

import { FormEvent, useState, useTransition } from 'react';

type CommentFormProps = {
  postId: number;
};

export function CommentForm({ postId }: CommentFormProps) {
  const [authorName, setAuthorName] = useState('');
  const [body, setBody] = useState('');
  const [message, setMessage] = useState('');
  const [pending, startTransition] = useTransition();

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    startTransition(async () => {
      const response = await fetch(`/api/posts/${postId}/comments`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ authorName, body }),
      });

      if (response.ok) {
        setAuthorName('');
        setBody('');
        setMessage('نظر شما ثبت شد و بعد از تایید نمایش داده می‌شود.');
      } else {
        setMessage('ارسال نظر انجام نشد.');
      }
    });
  };

  return (
    <form onSubmit={onSubmit}>
      <h3>ثبت نظر</h3>
      <input
        required
        placeholder="نام"
        value={authorName}
        onChange={(event) => setAuthorName(event.target.value)}
      />
      <textarea
        required
        placeholder="متن نظر"
        value={body}
        onChange={(event) => setBody(event.target.value)}
      />
      <button type="submit" disabled={pending}>
        {pending ? 'در حال ارسال...' : 'ارسال نظر'}
      </button>
      {message && <p>{message}</p>}
    </form>
  );
}
