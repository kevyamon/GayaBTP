import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, Calendar, Clock, User, Share2, Eye, Loader2, BookOpen } from 'lucide-react';
import { blogService, IBlogPostItem } from '../services/blog.service';
import { useToast } from '../contexts/ToastContext';

export const BlogPostDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { success } = useToast();
  const [post, setPost] = useState<IBlogPostItem | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchPost = async () => {
      if (!id) return;
      setIsLoading(true);
      try {
        const data = await blogService.getPostBySlugOrId(id);
        setPost(data);
      } catch {
        navigate('/blog');
      } finally {
        setIsLoading(false);
      }
    };
    fetchPost();
  }, [id, navigate]);

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: post?.title,
        url: window.location.href,
      }).catch(() => {});
    } else {
      navigator.clipboard.writeText(window.location.href);
      success('Lien de l’article copié dans le presse-papier !');
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center text-slate-400">
        <Loader2 className="w-8 h-8 animate-spin text-brand-primary" />
      </div>
    );
  }

  if (!post) return null;

  const formattedDate = post.publishedAt
    ? new Date(post.publishedAt).toLocaleDateString('fr-FR', {
        day: '2-digit',
        month: 'long',
        year: 'numeric',
      })
    : 'Récemment';

  return (
    <article className="min-h-screen pt-4 sm:pt-8 pb-32 sm:pb-24 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto space-y-8 animate-in fade-in duration-300">
      {/* 1. Bouton Retour */}
      <div className="flex items-center justify-between">
        <Link
          to="/blog"
          className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-slate-600 dark:text-slate-300 hover:text-brand-primary transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Retour au Blog</span>
        </Link>

        <button
          type="button"
          onClick={handleShare}
          className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-slate-100 dark:bg-white/10 text-xs font-bold text-slate-700 dark:text-slate-200 hover:bg-brand-primary hover:text-white transition-colors cursor-pointer"
        >
          <Share2 className="w-3.5 h-3.5" />
          <span>Partager</span>
        </button>
      </div>

      {/* 2. En-tête de l'Article */}
      <div className="space-y-4 text-center sm:text-left">
        <div className="flex flex-wrap items-center gap-2">
          <span className="px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider bg-brand-primary/10 text-brand-primary dark:bg-brand-primary/20 dark:text-sky-300">
            {post.category}
          </span>
          {post.readTimeMinutes && (
            <span className="text-xs text-slate-400 font-semibold flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" />
              <span>{post.readTimeMinutes} min de lecture</span>
            </span>
          )}
        </div>

        <h1 className="text-2xl sm:text-4xl font-black text-slate-900 dark:text-white leading-tight tracking-tight">
          {post.title}
        </h1>

        <div className="flex flex-wrap items-center gap-4 text-xs text-slate-500 dark:text-slate-400 pt-1 border-b border-slate-100 dark:border-slate-800 pb-4">
          <span className="flex items-center gap-1.5 font-bold text-slate-800 dark:text-slate-200">
            <User className="w-4 h-4 text-brand-primary" />
            <span>{post.author}</span>
          </span>
          <span className="flex items-center gap-1">
            <Calendar className="w-3.5 h-3.5" />
            <span>{formattedDate}</span>
          </span>
          <span className="flex items-center gap-1">
            <Eye className="w-3.5 h-3.5" />
            <span>{post.viewsCount || 1} vues</span>
          </span>
        </div>
      </div>

      {/* 3. Image de Couverture */}
      {post.coverImage && (
        <div className="w-full h-64 sm:h-96 rounded-3xl overflow-hidden shadow-lg">
          <img src={post.coverImage} alt={post.title} className="w-full h-full object-cover" />
        </div>
      )}

      {/* 4. Corps de l'Article */}
      <div className="prose prose-slate dark:prose-invert max-w-none text-xs sm:text-sm leading-relaxed space-y-4">
        {post.content.split('\n\n').map((paragraph, index) => {
          if (paragraph.startsWith('## ')) {
            return (
              <h2 key={index} className="text-lg sm:text-xl font-black text-slate-900 dark:text-white pt-4">
                {paragraph.replace('## ', '')}
              </h2>
            );
          }
          if (paragraph.startsWith('### ')) {
            return (
              <h3 key={index} className="text-base sm:text-lg font-bold text-slate-900 dark:text-white pt-2">
                {paragraph.replace('### ', '')}
              </h3>
            );
          }
          return (
            <p key={index} className="text-slate-700 dark:text-slate-300 leading-relaxed">
              {paragraph}
            </p>
          );
        })}
      </div>

      {/* 5. Auteur & Callout Recommandation */}
      <div className="p-6 rounded-3xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-3">
        <div className="flex items-center gap-3">
          <div className="p-3 rounded-2xl bg-brand-primary/10 text-brand-primary dark:bg-brand-primary/20 dark:text-sky-300">
            <BookOpen className="w-6 h-6" />
          </div>
          <div>
            <h4 className="text-sm font-bold text-slate-900 dark:text-white">Expertise Foncier & BTP GayaBTP</h4>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Rédigé et relu par nos experts en droit foncier, géomètres agréés et ingénieurs BTP.
            </p>
          </div>
        </div>
      </div>
    </article>
  );
};
