import { Link } from 'react-router-dom';
import { getAssetUrl } from '../../../utils/api';
import { formatBlogDate } from '../../../services/blogApi';
import StatusBadge from '../components/StatusBadge';

const BlogTable = ({ posts, onEdit, onDelete }) => {
  if (posts.length === 0) {
    return (
      <div className="bg-white rounded-2xl border border-outline-variant/30 p-12 text-center shadow-sm">
        <p className="font-display font-semibold text-on-surface text-lg">No blog posts yet</p>
        <p className="text-sm text-on-surface-variant mt-1">Click &ldquo;+ New Post&rdquo; to draft your first article.</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl border border-outline-variant/30 shadow-sm overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-surface-light-gray/70 border-b border-outline-variant/30 text-xs font-bold uppercase tracking-wider text-on-surface-variant">
              <th className="px-5 py-3.5">Post</th>
              <th className="px-5 py-3.5">Category</th>
              <th className="px-5 py-3.5">Status</th>
              <th className="px-5 py-3.5">Date</th>
              <th className="px-5 py-3.5 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-outline-variant/20 text-sm">
            {posts.map((post) => (
              <tr key={post._id} className="hover:bg-surface-off-white transition-colors">
                <td className="px-5 py-3.5">
                  <div className="flex items-center gap-3">
                    {post.coverImage ? (
                      <img
                        src={getAssetUrl(post.coverImage)}
                        alt={post.title}
                        className="w-14 h-10 rounded-lg object-cover bg-surface-light-gray border border-outline-variant/30 flex-shrink-0"
                      />
                    ) : (
                      <div className="w-14 h-10 rounded-lg bg-secondary-fixed/30 text-accent-dark-green flex items-center justify-center flex-shrink-0">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z" />
                        </svg>
                      </div>
                    )}
                    <div className="min-w-0">
                      <p className="font-semibold text-on-surface truncate max-w-[240px]">{post.title}</p>
                      <p className="text-xs text-on-surface-variant truncate max-w-[240px]">/{post.slug}</p>
                    </div>
                  </div>
                </td>
                <td className="px-5 py-3.5">
                  <span className="px-2.5 py-0.5 rounded-md bg-surface-light-gray text-xs font-medium text-on-surface">
                    {post.category}
                  </span>
                </td>
                <td className="px-5 py-3.5">
                  <StatusBadge status={post.isPublished ? 'Published' : 'Draft'} />
                </td>
                <td className="px-5 py-3.5 text-xs text-on-surface-variant whitespace-nowrap">
                  {formatBlogDate(post.publishedAt || post.createdAt)}
                </td>
                <td className="px-5 py-3.5 text-right whitespace-nowrap space-x-2">
                  {post.isPublished && (
                    <Link
                      to={`/blog/${post.slug}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-block px-3 py-1.5 rounded-lg text-xs font-semibold border border-outline-variant/50 text-accent-dark-green hover:bg-surface-light-gray transition-colors"
                    >
                      View
                    </Link>
                  )}
                  <button type="button" onClick={() => onEdit(post)} className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-accent-dark-green text-surface-off-white hover:bg-on-surface transition-colors">
                    Edit
                  </button>
                  <button type="button" onClick={() => onDelete(post)} className="px-3 py-1.5 rounded-lg text-xs font-semibold text-red-600 border border-red-200 hover:bg-red-50 transition-colors">
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default BlogTable;

