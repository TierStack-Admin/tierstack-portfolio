import jwt from 'jsonwebtoken';
import { User } from './auth.model.js';
import { config } from '../../config/env.js';
import { ApiError } from '../../utils/apiError.js';

const ALLOWED_ROLES = ['admin', 'user'];

const generateToken = (user) => {
  return jwt.sign(
    { id: user._id, role: user.role, email: user.email },
    config.jwtSecret,
    { expiresIn: config.jwtExpiresIn || '1d' }
  );
};

const formatUser = (user) => ({
  id: user._id,
  name: user.name,
  email: user.email,
  role: user.role,
});

export const registerUser = async ({ name, email, password, role }) => {
  const normalizedEmail = String(email).trim().toLowerCase();
  const existingUser = await User.findOne({ email: normalizedEmail });
  if (existingUser) {
    throw new ApiError(400, 'User with this email already exists');
  }

  const safeRole = ALLOWED_ROLES.includes(role) ? role : 'user';
  const user = await User.create({
    name: String(name).trim(),
    email: normalizedEmail,
    password,
    role: safeRole,
  });

  const token = generateToken(user);
  return { token, user: formatUser(user) };
};

export const loginUser = async ({ email, password }) => {
  const normalizedEmail = String(email).trim().toLowerCase();
  // Explicitly select password field since it is omitted by default in the schema
  const user = await User.findOne({ email: normalizedEmail }).select('+password');
  if (!user) {
    throw new ApiError(401, 'Invalid email or password');
  }

  const isPasswordMatched = await user.comparePassword(password);
  if (!isPasswordMatched) {
    throw new ApiError(401, 'Invalid email or password');
  }

  const token = generateToken(user);
  return { token, user: formatUser(user) };
};

export const getUserById = async (userId) => {
  const user = await User.findById(userId);
  if (!user) {
    throw new ApiError(404, 'User not found');
  }
  return formatUser(user);
};
