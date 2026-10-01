import React, { useState, useEffect } from 'react';
import { HelpCircle, ArrowLeft, MessageCircle, Mail, Loader2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { faqService, IFaqItem } from '../services/faq.service';
import { FaqAccordion } from '../components/faq/FaqAccordion';

export const FaqPage: React.FC = () => {
  const [faqs, setFaqs] = useState<IFaqItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    const fetchFaqs = async () => {
      setIsLoading(true);
      try {
        const data = await faqService.getFaqs();
        setFaqs(data);
      } catch {
        // Fallback
      } finally {
        setIsLoading(false);
      }
    };
    fetchFaqs();
  }, []);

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
          <HelpCircle className="w-4 h-4" />
          <span>Centre d’Aide & FAQ</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-black text-slate-900 dark:text-white tracking-tight leading-tight">
          Foire Aux <span className="text-brand-primary">Questions</span>
        </h1>
        <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
          Toutes les réponses sur les démarches foncières en Côte d’Ivoire, la certification des professionnels et les abonnements GeniusPay.
        </p>
      </div>

      {/* 3. Accordéons Interactifs */}
      {isLoading ? (
        <div className="p-16 flex flex-col items-center justify-center gap-3 text-slate-400">
          <Loader2 className="w-8 h-8 animate-spin text-brand-primary" />
          <span className="text-xs font-semibold">Chargement des réponses...</span>
        </div>
      ) : (
        <FaqAccordion
          faqs={faqs}
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
        />
      )}

      {/* 4. Encart Support & Contact Direct */}
      <div className="max-w-3xl mx-auto p-6 sm:p-8 rounded-3xl bg-slate-900 text-white space-y-4 shadow-xl">
        <div className="text-center space-y-2">
          <h3 className="text-lg font-black text-white">
            Vous avez une question spécifique ou un dossier complexe ?
          </h3>
          <p className="text-xs sm:text-sm text-slate-300">
            Notre équipe d’assistance juridique et technique est à votre écoute pour vous orienter.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <a
            href="https://wa.me/2250700000000"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold transition-all shadow-sm"
          >
            <MessageCircle className="w-4 h-4" />
            <span>Assistance WhatsApp</span>
          </a>

          <a
            href="mailto:contactgayabtp@gmail.com"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-2xl bg-white/10 hover:bg-white/20 text-white text-xs font-bold transition-all border border-white/10"
          >
            <Mail className="w-4 h-4" />
            <span>Écrire au Support</span>
          </a>
        </div>
      </div>
    </div>
  );
};
