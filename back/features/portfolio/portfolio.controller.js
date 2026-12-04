import * as portfolioService from './portfolio.service.js';
import { ApiResponse } from '../../utils/apiResponse.js';
import { safeDeleteFile, toPublicUploadPath } from '../../utils/file.util.js';

export const getProjects = async (req, res, next) => {
  try {
    const includeUnpublished = req.user?.role === 'admin';
    const { featured } = req.query;
    const projects = await portfolioService.getAllProjects(includeUnpublished, { featured });
    new ApiResponse(200, projects).send(res);
  } catch (error) {
    next(error);
  }
};

export const getProject = async (req, res, next) => {
  try {
    const includeUnpublished = req.user?.role === 'admin';
    const project = await portfolioService.getProjectBySlug(req.params.slug, includeUnpublished);
    new ApiResponse(200, project).send(res);
  } catch (error) {
    next(error);
  }
};

export const getProjectById = async (req, res, next) => {
  try {
    const project = await portfolioService.getProjectById(req.params.id);
    new ApiResponse(200, project).send(res);
  } catch (error) {
    next(error);
  }
};

export const createProject = async (req, res, next) => {
  try {
    const projectData = {
      ...req.validatedBody,
      coverImage: toPublicUploadPath(req.file.filename),
    };
    const project = await portfolioService.createProject(projectData);
    new ApiResponse(201, project, 'Project created successfully').send(res);
  } catch (error) {
    await safeDeleteFile(req.file?.path);
    next(error);
  }
};

export const updateProject = async (req, res, next) => {
  try {
    const updateData = {
      ...req.validatedBody,
      ...(req.file && { coverImage: toPublicUploadPath(req.file.filename) }),
    };
    const project = await portfolioService.updateProject(req.params.id, updateData);
    new ApiResponse(200, project, 'Project updated successfully').send(res);
  } catch (error) {
    await safeDeleteFile(req.file?.path);
    next(error);
  }
};

export const deleteProject = async (req, res, next) => {
  try {
    await portfolioService.deleteProject(req.params.id);
    new ApiResponse(200, null, 'Project deleted successfully').send(res);
  } catch (error) {
    next(error);
  }
};
