import { BlogPost } from './blog.model.js';
import { ApiError } from '../../utils/apiError.js';
import { safeDeleteFile, toPublicUploadPath } from '../../utils/file.util.js';

const POST_FIELDS = [
  'title',
  'slug',
  'excerpt',
  'content',
  'category',
  'authorName',
  'readTimeMinutes',
  'isPublished',
];

const pickPostFields = (data) => {
  const picked = {};
  for (const field of POST_FIELDS) {
    if (data[field] !== undefined) picked[field] = data[field];
  }
  return picked;
};

export const getPosts = async ({ isAdmin = false, category } = {}) => {
  const query = {};
  if (!isAdmin) query.isPublished = true;
  if (category) query.category = category;

  return await BlogPost.find(query).sort({ publishedAt: -1, createdAt: -1 });
};

export const getPostBySlug = async (slug, isAdmin = false) => {
  const normalizedSlug = String(slug).toLowerCase().trim();
  const post = await BlogPost.findOne({ slug: normalizedSlug });
  if (!post || (!isAdmin && !post.isPublished)) {
    throw new ApiError(404, 'Blog post not found');
  }
  return post;
};

export const getPostById = async (id) => {
  const post = await BlogPost.findById(id);
  if (!post) throw new ApiError(404, 'Blog post not found');
  return post;
};

export const createPost = async (data, file) => {
  const existing = await BlogPost.findOne({ slug: data.slug });
  if (existing) {
    throw new ApiError(400, 'A blog post with this slug already exists');
  }

  const payload = {
    ...pickPostFields(data),
    ...(file && { coverImage: toPublicUploadPath(file.filename) }),
    ...(data.isPublished && { publishedAt: new Date() }),
  };

  return await BlogPost.create(payload);
};

export const updatePost = async (id, data, file) => {
  const existing = await BlogPost.findById(id);
  if (!existing) throw new ApiError(404, 'Blog post not found');

  if (data.slug && data.slug !== existing.slug) {
    const slugOwner = await BlogPost.findOne({ slug: data.slug });
    if (slugOwner) throw new ApiError(400, 'A blog post with this slug already exists');
  }

  const shouldSetPublishedAt = data.isPublished === true && !existing.publishedAt;
  const oldCoverImage = existing.coverImage;

  const payload = {
    ...pickPostFields(data),
    ...(file && { coverImage: toPublicUploadPath(file.filename) }),
    ...(shouldSetPublishedAt && { publishedAt: new Date() }),
  };

  const updated = await BlogPost.findByIdAndUpdate(id, payload, {
    new: true,
    runValidators: true,
  });

  if (file && oldCoverImage && oldCoverImage !== updated.coverImage) {
    await safeDeleteFile(oldCoverImage);
  }

  return updated;
};

export const deletePost = async (id) => {
  const post = await BlogPost.findByIdAndDelete(id);
  if (!post) throw new ApiError(404, 'Blog post not found');
  if (post.coverImage) await safeDeleteFile(post.coverImage);
  return post;
};

