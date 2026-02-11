'use client';

import { useState, useTransition } from 'react';

type PostLikeButtonProps = {
  postId: number;
  initialLikes: number;
};

export function PostLikeButton({ postId, initialLikes }: PostLikeButtonProps) {
  const [likes, setLikes] = useState(initialLikes);
  const [pending, startTransition] = useTransition();

  const onLike = () => {
    startTransition(async () => {
      const response = await fetch(`/api/posts/${postId}/like`, { method: 'POST' });
      if (!response.ok) return;
      const payload = (await response.json()) as { likes: number };
      setLikes(payload.likes);
    });
  };

  return (
    <button type="button" onClick={onLike} disabled={pending}>
      ❤️ {likes} {pending ? '...' : ''}
    </button>
  );
}
