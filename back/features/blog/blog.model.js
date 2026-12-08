import mongoose from 'mongoose';

export const BLOG_CATEGORIES = [
  'Engineering',
  'Architecture',
  'Product',
  'Design',
  'DevOps',
  'Company',
];

const blogPostSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Post title is required'],
      trim: true,
    },
    slug: {
      type: String,
      required: [true, 'Post slug is required'],
      unique: true,
      lowercase: true,
      trim: true,
    },
    excerpt: {
      type: String,
      required: [true, 'Post excerpt is required'],
      trim: true,
    },
    content: {
      type: String,
      required: [true, 'Post content is required'],
    },
    category: {
      type: String,
      enum: BLOG_CATEGORIES,
      default: 'Engineering',
    },
    coverImage: {
      type: String,
      trim: true,
      default: '',
    },
    authorName: {
      type: String,
      trim: true,
      default: 'TierStack Team',
    },
    readTimeMinutes: {
      type: Number,
      default: 3,
      min: 1,
    },
    isPublished: {
      type: Boolean,
      default: false,
    },
    publishedAt: {
      type: Date,
      default: null,
    },
  },
  { timestamps: true }
);

export const BlogPost = mongoose.model('BlogPost', blogPostSchema);

