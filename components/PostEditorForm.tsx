'use client';

import { useState, useTransition } from 'react';
import { SimpleEditor } from '@/components/SimpleEditor';

type PostEditorFormProps = {
  onCreated?: () => void;
};

export function PostEditorForm({ onCreated }: PostEditorFormProps) {
  const [title, setTitle] = useState('');
  const [slug, setSlug] = useState('');
  const [excerpt, setExcerpt] = useState('');
  const [tags, setTags] = useState('');
  const [content, setContent] = useState('<p>پست جدید...</p>');
  const [relatedIds, setRelatedIds] = useState('');
  const [message, setMessage] = useState('');
  const [pending, startTransition] = useTransition();

  const submit = () => {
    startTransition(async () => {
      const response = await fetch('/api/posts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title,
          slug,
          excerpt,
          content,
          tags: tags
            .split(',')
            .map((tag) => tag.trim())
            .filter(Boolean),
          relatedIds: relatedIds
            .split(',')
            .map((value) => Number.parseInt(value.trim(), 10))
            .filter((value) => Number.isInteger(value)),
        }),
      });

      if (!response.ok) {
        setMessage('ایجاد پست انجام نشد.');
        return;
      }

      setMessage('پست ایجاد شد.');
      setTitle('');
      setSlug('');
      setExcerpt('');
      setTags('');
      setContent('<p>پست جدید...</p>');
      setRelatedIds('');
      onCreated?.();
    });
  };

  return (
    <section>
      <h2>ایجاد پست جدید</h2>
      <input placeholder="عنوان" value={title} onChange={(event) => setTitle(event.target.value)} />
      <input placeholder="slug" value={slug} onChange={(event) => setSlug(event.target.value)} />
      <textarea
        placeholder="خلاصه"
        value={excerpt}
        onChange={(event) => setExcerpt(event.target.value)}
      />
      <input
        placeholder="تگ‌ها (comma separated)"
        value={tags}
        onChange={(event) => setTags(event.target.value)}
      />
      <input
        placeholder="related post ids (comma separated)"
        value={relatedIds}
        onChange={(event) => setRelatedIds(event.target.value)}
      />
      <SimpleEditor content={content} onChange={setContent} />
      <button type="button" disabled={pending} onClick={submit}>
        {pending ? '...' : 'ذخیره پست'}
      </button>
      {message && <p>{message}</p>}
    </section>
  );
}
