import React from 'react';
import { ArrowLeft, Smartphone } from 'lucide-react';
import { Link } from 'react-router-dom';
import { SubscriptionPlansGrid } from '../components/subscription/SubscriptionPlansGrid';

export const SubscriptionPage: React.FC = () => {
  return (
    <div className="min-h-screen pt-4 sm:pt-8 pb-32 sm:pb-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-8 animate-in fade-in duration-300">
      {/* Bouton Retour */}
      <div className="flex items-center justify-between">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-slate-600 dark:text-slate-300 hover:text-brand-primary transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Retour à l’accueil</span>
        </Link>
      </div>

      {/* Hero Header */}
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <h1 className="text-3xl sm:text-5xl font-black text-slate-900 dark:text-white tracking-tight leading-tight">
          Choisissez votre offre <span className="text-brand-primary">GayaBTP</span>.
        </h1>
        <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
          Propulsez votre entreprise BTP, géomètre ou bureau d’études sur la 1ère plateforme de référence en Côte d’Ivoire.
        </p>
      </div>

      {/* Grille des offres */}
      <SubscriptionPlansGrid />

      {/* Explication du règlement automatisé Mobile Money */}
      <div className="max-w-4xl mx-auto p-6 rounded-3xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-3">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-2xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
            <Smartphone className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-slate-900 dark:text-white">
              Paiement 100 % Automatisé & Sécurisé
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Réglez instantanément avec votre compte Wave, Orange Money, MTN MoMo ou Moov Money. Votre abonnement est activé immédiatement dès validation sur votre téléphone.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

