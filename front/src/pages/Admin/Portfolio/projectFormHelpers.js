export const MAX_IMAGE_SIZE = 10 * 1024 * 1024;
export const ALLOWED_IMAGE_EXTS = ['.png', '.jpg', '.jpeg', '.webp'];

export const getInitialProjectForm = (project) => ({
  title: project?.title || '',
  slug: project?.slug || '',
  client: project?.client || '',
  summary: project?.summary || '',
  description: project?.description || '',
  technologies: Array.isArray(project?.technologies)
    ? project.technologies.join(', ')
    : '',
  liveUrl: project?.liveUrl || '',
  githubUrl: project?.githubUrl || '',
  isFeatured: Boolean(project?.isFeatured),
  isPublished: project ? Boolean(project.isPublished) : true,
});

export const buildProjectFormData = (form, coverFile) => {
  const payload = new FormData();
  payload.append('title', form.title.trim());
  if (form.slug.trim()) payload.append('slug', form.slug.trim());
  if (form.client.trim()) payload.append('client', form.client.trim());
  payload.append('summary', form.summary.trim());
  payload.append('description', form.description.trim());
  payload.append('technologies', form.technologies);
  payload.append('liveUrl', form.liveUrl.trim());
  payload.append('githubUrl', form.githubUrl.trim());
  payload.append('isFeatured', String(Boolean(form.isFeatured)));
  payload.append('isPublished', String(Boolean(form.isPublished)));
  if (coverFile) payload.append('coverImage', coverFile);
  return payload;
};

