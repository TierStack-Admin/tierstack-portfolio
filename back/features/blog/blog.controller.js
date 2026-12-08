import * as blogService from './blog.service.js';
import { ApiResponse } from '../../utils/apiResponse.js';
import { safeDeleteFile } from '../../utils/file.util.js';

export const getPosts = async (req, res, next) => {
  try {
    const isAdmin = req.user?.role === 'admin';
    const { category } = req.query;
    const posts = await blogService.getPosts({ isAdmin, category });
    new ApiResponse(200, posts).send(res);
  } catch (error) {
    next(error);
  }
};

export const getPostBySlug = async (req, res, next) => {
  try {
    const isAdmin = req.user?.role === 'admin';
    const post = await blogService.getPostBySlug(req.params.slug, isAdmin);
    new ApiResponse(200, post).send(res);
  } catch (error) {
    next(error);
  }
};

export const getPostById = async (req, res, next) => {
  try {
    const post = await blogService.getPostById(req.params.id);
    new ApiResponse(200, post).send(res);
  } catch (error) {
    next(error);
  }
};

export const createPost = async (req, res, next) => {
  try {
    const post = await blogService.createPost(req.validatedBody, req.file);
    new ApiResponse(201, post, 'Blog post created successfully').send(res);
  } catch (error) {
    if (req.file?.path) await safeDeleteFile(req.file.path);
    next(error);
  }
};

export const updatePost = async (req, res, next) => {
  try {
    const post = await blogService.updatePost(req.params.id, req.validatedBody, req.file);
    new ApiResponse(200, post, 'Blog post updated successfully').send(res);
  } catch (error) {
    if (req.file?.path) await safeDeleteFile(req.file.path);
    next(error);
  }
};

export const deletePost = async (req, res, next) => {
  try {
    await blogService.deletePost(req.params.id);
    new ApiResponse(200, null, 'Blog post deleted successfully').send(res);
  } catch (error) {
    next(error);
  }
};

