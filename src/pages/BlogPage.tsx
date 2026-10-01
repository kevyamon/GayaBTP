import React, { useState, useEffect, useCallback } from 'react';
import { BookOpen, Search, ArrowLeft, Loader2, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import { blogService, IBlogPostItem } from '../services/blog.service';
import { BlogCard } from '../components/blog/BlogCard';

const CATEGORIES: { id: string; label: string }[] = [
  { id: '', label: 'Tous les articles' },
  { id: 'ACD', label: 'ACD & Propriété' },
  { id: 'foncier', label: 'Droit Foncier' },
  { id: 'construction', label: 'Permis & Construction' },
  { id: 'topographie', label: 'Topographie & Bornage' },
  { id: 'BTP', label: 'Métiers du BTP' },
];

export const BlogPage: React.FC = () => {
  const [posts, setPosts] = useState<IBlogPostItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState('');
  const [searchQuery, setSearchQuery] = useState('');

  const fetchPosts = useCallback(async () => {
    setIsLoading(true);
    try {
      const data = await blogService.getPosts({
        category: selectedCategory || undefined,
        search: searchQuery || undefined,
      });
      setPosts(data.posts);
    } catch {
      // Fallback
    } finally {
      setIsLoading(false);
    }
  }, [selectedCategory, searchQuery]);

  useEffect(() => {
    fetchPosts();
  }, [fetchPosts]);

  const featuredPost = posts[0];
  const regularPosts = posts.slice(1);

  return (
    <div className="min-h-screen pt-4 sm:pt-8 pb-32 sm:pb-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-8 animate-in fade-in duration-300">
      {/* 1. Bouton Retour */}
      <div className="flex items-center justify-between">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-slate-600 dark:text-slate-300 hover:text-brand-primary transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Retour à l’accueil</span>
        </Link>
      </div>

      {/* 2. Hero Header */}
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-brand-primary/10 text-brand-primary dark:bg-brand-primary/20 dark:text-sky-300 text-xs font-black uppercase tracking-wider">
          <BookOpen className="w-4 h-4" />
          <span>Guides & Décryptages Juridiques</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-black text-slate-900 dark:text-white tracking-tight leading-tight">
          Blog Foncier, Immobilier & <span className="text-brand-primary">BTP</span>
        </h1>
        <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
          Toutes les clés pour sécuriser vos acquisitions de terrains, obtenir vos permis et maîtriser les normes de construction en Côte d’Ivoire.
        </p>
      </div>

      {/* 3. Filtres & Recherche */}
      <div className="space-y-4 max-w-4xl mx-auto">
        <div className="relative">
          <Search className="w-5 h-5 absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="Rechercher un article (ex: ACD, Permis de construire, IDUFCI, Bornage)..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-12 pr-4 py-3.5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-900 dark:text-white placeholder-slate-400 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-brand-primary/40 shadow-sm"
          />
        </div>

        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1 justify-start sm:justify-center">
          {CATEGORIES.map((cat) => {
            const isActive = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-4 py-2 rounded-full text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${
                  isActive
                    ? 'bg-brand-primary text-white shadow-sm'
                    : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-200/80 dark:border-slate-800'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* 4. Chargement ou Affichage des Articles */}
      {isLoading ? (
        <div className="p-16 flex flex-col items-center justify-center gap-3 text-slate-400">
          <Loader2 className="w-8 h-8 animate-spin text-brand-primary" />
          <span className="text-xs font-semibold">Chargement des articles...</span>
        </div>
      ) : posts.length === 0 ? (
        <div className="p-16 text-center rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-2">
          <p className="text-sm font-bold text-slate-800 dark:text-slate-200">
            Aucun article trouvé pour cette recherche.
          </p>
        </div>
      ) : (
        <div className="space-y-8">
          {/* Article en vedette */}
          {featuredPost && (
            <div className="rounded-3xl overflow-hidden bg-slate-950 text-white p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-2 gap-6 items-center shadow-xl">
              <div className="space-y-4">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500 text-slate-950 text-[11px] font-black uppercase">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>À la une</span>
                </span>
                <h2 className="text-xl sm:text-3xl font-black text-white leading-tight hover:text-brand-primary transition-colors">
                  <Link to={`/blog/${featuredPost.slug || featuredPost._id}`}>
                    {featuredPost.title}
                  </Link>
                </h2>
                <p className="text-xs sm:text-sm text-slate-300 line-clamp-3 leading-relaxed">
                  {featuredPost.excerpt}
                </p>
                <div className="pt-2">
                  <Link
                    to={`/blog/${featuredPost.slug || featuredPost._id}`}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-2xl bg-brand-primary hover:bg-brand-primary-light text-white text-xs font-bold transition-all"
                  >
                    <span>Lire le guide complet</span>
                  </Link>
                </div>
              </div>

              <div className="relative h-64 sm:h-72 rounded-2xl overflow-hidden shadow-lg">
                <img
                  src={featuredPost.coverImage}
                  alt={featuredPost.title}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          )}

          {/* Grille des autres articles */}
          {regularPosts.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {regularPosts.map((post) => (
                <BlogCard key={post._id} post={post} />
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
