import React, { useState, useEffect } from 'react';
import { LayoutDashboard, FileText, Building, CreditCard, ArrowLeft } from 'lucide-react';
import { Link, Navigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { DashboardHeader } from '../components/dashboard/DashboardHeader';
import { DashboardOverviewTab } from '../components/dashboard/DashboardOverviewTab';
import { DashboardListingsTab } from '../components/dashboard/DashboardListingsTab';
import { DashboardProTab } from '../components/dashboard/DashboardProTab';
import { DashboardSubscriptionTab } from '../components/dashboard/DashboardSubscriptionTab';

type DashboardTab = 'overview' | 'listings' | 'pro' | 'subscription';

export const UserDashboardPage: React.FC = () => {
  const { user, isLoading, isAuthenticated, refreshUser } = useAuth();
  const [activeTab, setActiveTab] = useState<DashboardTab>('overview');
  const [isFetchingFresh, setIsFetchingFresh] = useState(true);

  useEffect(() => {
    let isMounted = true;
    const loadFreshUserData = async () => {
      try {
        await refreshUser();
      } finally {
        if (isMounted) {
          setIsFetchingFresh(false);
        }
      }
    };
    loadFreshUserData();
    return () => {
      isMounted = false;
    };
  }, []);

  const isPro = user?.role === 'professionnel';

  // Affichage du Skeleton complet pendant le chargement initial ou l'obtention des vraies données
  if (isLoading || isFetchingFresh) {
    return (
      <div className="min-h-screen pt-4 sm:pt-6 pb-36 sm:pb-40 lg:pb-16 px-3 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-5 sm:space-y-6 animate-pulse">
        {/* Lien retour skeleton */}
        <div className="h-4 w-32 bg-slate-200 dark:bg-slate-800 rounded-md" />

        {/* Header Dashboard Skeleton */}
        <div className="bg-white dark:bg-brand-dark-surface rounded-2xl sm:rounded-3xl border border-slate-100 dark:border-white/5 overflow-hidden shadow-soft">
          {/* Bannière de couverture skeleton */}
          <div className="h-36 sm:h-52 w-full bg-slate-200 dark:bg-slate-800 relative">
            <div className="absolute top-3.5 right-3.5 h-7 w-36 bg-slate-300 dark:bg-slate-700 rounded-full" />
          </div>

          <div className="px-5 sm:px-8 pb-6 sm:pb-8 pt-0 relative">
            {/* Avatar & Actions skeleton */}
            <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4 -mt-12 sm:-mt-16 mb-4">
              <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl sm:rounded-3xl bg-slate-300 dark:bg-slate-700 ring-4 ring-white dark:ring-brand-dark-surface shrink-0" />
              <div className="flex flex-wrap gap-2 w-full sm:w-auto justify-end">
                <div className="h-9 w-32 bg-slate-200 dark:bg-slate-800 rounded-xl" />
                <div className="h-9 w-36 bg-slate-200 dark:bg-slate-800 rounded-xl" />
                <div className="h-9 w-28 bg-slate-200 dark:bg-slate-800 rounded-xl" />
              </div>
            </div>

            {/* Titres & Badges skeleton */}
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <div className="h-7 w-48 bg-slate-300 dark:bg-slate-700 rounded-lg" />
                <div className="h-5 w-24 bg-slate-200 dark:bg-slate-800 rounded-full" />
              </div>

              {/* Ligne coordonnées skeleton */}
              <div className="flex flex-wrap gap-4 pt-1">
                <div className="h-4 w-44 bg-slate-200 dark:bg-slate-800 rounded" />
                <div className="h-4 w-32 bg-slate-200 dark:bg-slate-800 rounded" />
                <div className="h-4 w-28 bg-slate-200 dark:bg-slate-800 rounded" />
                <div className="h-4 w-36 bg-slate-200 dark:bg-slate-800 rounded" />
              </div>

              {/* Bio skeleton */}
              <div className="h-14 w-full bg-slate-100 dark:bg-white/5 rounded-xl p-3 mt-2" />
            </div>
          </div>
        </div>

        {/* Navigation des Onglets skeleton */}
        <div className="flex gap-2 border-b border-slate-200 dark:border-white/10 pb-2">
          <div className="h-10 w-36 bg-slate-200 dark:bg-slate-800 rounded-xl" />
          <div className="h-10 w-36 bg-slate-200 dark:bg-slate-800 rounded-xl" />
        </div>

        {/* Cartes métriques skeleton */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
          <div className="h-28 rounded-2xl bg-white dark:bg-brand-dark-surface border border-slate-100 dark:border-white/5 p-4" />
          <div className="h-28 rounded-2xl bg-white dark:bg-brand-dark-surface border border-slate-100 dark:border-white/5 p-4" />
          <div className="h-28 rounded-2xl bg-white dark:bg-brand-dark-surface border border-slate-100 dark:border-white/5 p-4" />
        </div>
      </div>
    );
  }

  if (!isLoading && !isAuthenticated) {
    return <Navigate to="/login?redirect=/dashboard" replace />;
  }

  const tabs: { id: DashboardTab; label: string; icon: React.ElementType }[] = [
    { id: 'overview', label: 'Vue d’ensemble', icon: LayoutDashboard },
    { id: 'listings', label: 'Mes Annonces', icon: FileText },
    ...(isPro
      ? [
          { id: 'pro' as DashboardTab, label: 'Espace Professionnel', icon: Building },
          { id: 'subscription' as DashboardTab, label: 'Abonnement & Badges', icon: CreditCard },
        ]
      : []),
  ];

  return (
    <div className="min-h-screen pt-4 sm:pt-6 pb-36 sm:pb-40 lg:pb-16 px-3 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-5 sm:space-y-6">
      {/* Bouton Retour Rapide à l'Accueil */}
      <div className="flex items-center justify-between">
        <Link
          to="/"
          className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-slate-600 dark:text-slate-300 hover:text-brand-primary dark:hover:text-sky-300 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Retour à l’accueil</span>
        </Link>
      </div>

      {/* 1. En-tête Utilisateur / Pro avec Bannière Couverture */}
      <DashboardHeader />

      {/* 2. Navigation des Onglets */}
      <div className="flex items-center gap-2 overflow-x-auto no-scrollbar border-b border-brand-light-border dark:border-brand-dark-border pb-2">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold whitespace-nowrap transition-all cursor-pointer ${
                isActive
                  ? 'bg-brand-primary text-white shadow-sm'
                  : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-brand-dark-surface'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* 3. Contenu de l'Onglet Actif */}
      <div className="animate-in fade-in duration-200">
        {activeTab === 'overview' && <DashboardOverviewTab />}
        {activeTab === 'listings' && <DashboardListingsTab />}
        {activeTab === 'pro' && isPro && <DashboardProTab />}
        {activeTab === 'subscription' && isPro && <DashboardSubscriptionTab />}
      </div>
    </div>
  );
};
