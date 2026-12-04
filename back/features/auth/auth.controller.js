import * as authService from './auth.service.js';
import { ApiResponse } from '../../utils/apiResponse.js';

export const register = async (req, res, next) => {
  try {
    const { name, email, password, role } = req.body;
    const data = await authService.registerUser({ name, email, password, role });
    new ApiResponse(201, data, 'User registered successfully').send(res);
  } catch (error) {
    next(error);
  }
};

export const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const data = await authService.loginUser({ email, password });
    new ApiResponse(200, data, 'Logged in successfully').send(res);
  } catch (error) {
    next(error);
  }
};

export const getMe = async (req, res, next) => {
  try {
    const user = await authService.getUserById(req.user.id);
    new ApiResponse(200, user).send(res);
  } catch (error) {
    next(error);
  }
};
