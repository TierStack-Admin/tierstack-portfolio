import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { getAssetUrl } from '../../utils/api';
import { fetchBlogPostBySlug } from '../../services/blogApi';
import CtaBanner from '../../components/common/CtaBanner';
import ReadingProgressBar from './ReadingProgressBar';
import ArticleHeader from './ArticleHeader';
import ArticleNotFound from './ArticleNotFound';
import RelatedPosts from './RelatedPosts';

const ArticleSkeleton = () => (
  <div className="bg-surface-off-white min-h-screen animate-pulse">
    <div className="h-72 bg-[#0b1a13]" />
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-12 space-y-4">
      <div className="h-24 bg-white rounded-2xl border border-outline-variant/20" />
      <div className="h-5 w-full bg-surface-light-gray rounded" />
      <div className="h-5 w-5/6 bg-surface-light-gray rounded" />
      <div className="h-5 w-4/6 bg-surface-light-gray rounded" />
    </div>
  </div>
);

const ArticleView = ({ slug }) => {
  const navigate = useNavigate();
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);
  const [error, setError] = useState('');
  const [imageError, setImageError] = useState(false);

  useEffect(() => {
    let active = true;
    fetchBlogPostBySlug(slug)
      .then((data) => {
        if (!active) return;
        setPost(data);
        setNotFound(false);
        setError('');
      })
      .catch((err) => {
        if (!active) return;
        if (err.response?.status === 404) setNotFound(true);
        else setError('Unable to load this article. Please try again later.');
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [slug]);

  if (loading) return <ArticleSkeleton />;
  if (notFound || error || !post) return <ArticleNotFound notFound={notFound} error={error} />;

  const coverUrl = getAssetUrl(post.coverImage);
  const showCover = Boolean(coverUrl && !imageError);
  const paragraphs = String(post.content || '')
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean);

  return (
    <div className="bg-surface-off-white min-h-screen">
      <ReadingProgressBar />
      <ArticleHeader post={post} hasCoverImage={showCover} />

      {showCover && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.12 }}
          className="max-w-4xl mx-auto px-4 sm:px-6 -mt-12 sm:-mt-20 relative z-20 mb-12"
        >
          <div className="rounded-2xl overflow-hidden shadow-2xl border border-outline-variant/20 bg-[#10241B]">
            <img
              src={coverUrl}
              alt={post.title}
              onError={() => setImageError(true)}
              className="w-full max-h-[460px] object-cover"
            />
          </div>
        </motion.div>
      )}

      <div className={`max-w-3xl mx-auto px-4 sm:px-6 ${showCover ? 'pt-2' : 'pt-12'} pb-10`}>
        <blockquote className="border-l-4 border-primary-container bg-white rounded-r-2xl p-6 sm:p-7 shadow-sm text-base sm:text-lg font-medium text-on-surface leading-relaxed mb-10">
          {post.excerpt}
        </blockquote>

        <div className="space-y-6 text-lg leading-8 text-on-surface/90">
          {paragraphs.map((paragraph, index) => (
            <p key={index} className="whitespace-pre-line">
              {paragraph}
            </p>
          ))}
        </div>
      </div>

      <RelatedPosts currentSlug={post.slug} />

      <section className="py-14 pb-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <CtaBanner
          headline="Have a project in mind? Let's engineer it together"
          subheadline="Connect with our engineering team to design and deliver resilient enterprise software."
          buttonText="Contact Us"
          buttonAction={() => navigate('/contact')}
          variant="dark"
        />
      </section>
    </div>
  );
};

const BlogPostDetail = () => {
  const { slug } = useParams();
  return <ArticleView key={slug} slug={slug} />;
};

export default BlogPostDetail;
