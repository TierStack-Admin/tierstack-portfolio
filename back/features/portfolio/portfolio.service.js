import { Project } from './portfolio.model.js';
import { ApiError } from '../../utils/apiError.js';
import { safeDeleteFile } from '../../utils/file.util.js';

const PROJECT_FIELDS = [
  'title',
  'slug',
  'client',
  'summary',
  'description',
  'coverImage',
  'technologies',
  'liveUrl',
  'githubUrl',
  'isFeatured',
  'isPublished',
];

const pickProjectFields = (data) => {
  const picked = {};
  for (const field of PROJECT_FIELDS) {
    if (data[field] !== undefined) {
      picked[field] = data[field];
    }
  }
  return picked;
};

export const getAllProjects = async (includeUnpublished = false, { featured } = {}) => {
  const query = {};
  if (!includeUnpublished) query.isPublished = true;
  if (featured === true || featured === 'true') query.isFeatured = true;

  return await Project.find(query).sort({ isFeatured: -1, createdAt: -1 });
};

export const getProjectBySlug = async (slug, includeUnpublished = false) => {
  const normalizedSlug = String(slug).toLowerCase().trim();
  const project = await Project.findOne({ slug: normalizedSlug });
  if (!project || (!includeUnpublished && !project.isPublished)) {
    throw new ApiError(404, 'Project not found');
  }
  return project;
};

export const getProjectById = async (id) => {
  const project = await Project.findById(id);
  if (!project) {
    throw new ApiError(404, 'Project not found');
  }
  return project;
};

export const createProject = async (projectData) => {
  const existingProject = await Project.findOne({ slug: projectData.slug });
  if (existingProject) {
    throw new ApiError(400, 'A project with this slug already exists');
  }
  return await Project.create(pickProjectFields(projectData));
};

export const updateProject = async (id, updateData) => {
  const existing = await Project.findById(id);
  if (!existing) {
    throw new ApiError(404, 'Project not found');
  }

  if (updateData.slug && updateData.slug !== existing.slug) {
    const slugOwner = await Project.findOne({ slug: updateData.slug });
    if (slugOwner) {
      throw new ApiError(400, 'A project with this slug already exists');
    }
  }

  const oldCoverImage = existing.coverImage;
  const project = await Project.findByIdAndUpdate(id, pickProjectFields(updateData), {
    new: true,
    runValidators: true,
  });

  if (updateData.coverImage && oldCoverImage && oldCoverImage !== updateData.coverImage) {
    await safeDeleteFile(oldCoverImage);
  }

  return project;
};

export const deleteProject = async (id) => {
  const project = await Project.findByIdAndDelete(id);
  if (!project) {
    throw new ApiError(404, 'Project not found');
  }
  await safeDeleteFile(project.coverImage);
  return project;
};
