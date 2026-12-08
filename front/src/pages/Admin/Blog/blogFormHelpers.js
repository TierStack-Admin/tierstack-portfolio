export const MAX_IMAGE_SIZE = 10 * 1024 * 1024;
export const ALLOWED_IMAGE_EXTS = ['.png', '.jpg', '.jpeg', '.webp'];

export const getInitialBlogForm = (post) => ({
  title: post?.title || '',
  slug: post?.slug || '',
  category: post?.category || 'Engineering',
  authorName: post?.authorName || 'TierStack Team',
  excerpt: post?.excerpt || '',
  content: post?.content || '',
  isPublished: Boolean(post?.isPublished),
});

export const buildBlogFormData = (form, coverFile) => {
  const payload = new FormData();
  payload.append('title', form.title.trim());
  if (form.slug.trim()) payload.append('slug', form.slug.trim());
  payload.append('category', form.category);
  if (form.authorName.trim()) payload.append('authorName', form.authorName.trim());
  payload.append('excerpt', form.excerpt.trim());
  payload.append('content', form.content.trim());
  payload.append('isPublished', String(Boolean(form.isPublished)));
  if (coverFile) payload.append('coverImage', coverFile);
  return payload;
};

