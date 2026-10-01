import React, { useState } from 'react';
import { Check, ArrowRight, Loader2, Zap } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { useToast } from '../../contexts/ToastContext';
import { subscriptionService } from '../../services/subscription.service';

import starterBadge from '../../assets/Souscription/Starter.png';
import proBadge from '../../assets/Souscription/Pro.png';
import premiumBadge from '../../assets/Souscription/Premium.png';

export const SubscriptionPlansGrid: React.FC = () => {
  const { user } = useAuth();
  const { success, error } = useToast();
  const navigate = useNavigate();
  const [loadingSlug, setLoadingSlug] = useState<string | null>(null);

  const handleSelectPlan = async (planSlug: 'starter' | 'pro' | 'premium') => {
    if (!user) {
      navigate('/login?redirect=/tarifs');
      return;
    }

    setLoadingSlug(planSlug);
    try {
      const result = await subscriptionService.initiatePayment(planSlug, 'wave');
      if (result.checkoutUrl) {
        success('Redirection vers le paiement sécurisé...');
        window.location.href = result.checkoutUrl;
      }
    } catch (err: unknown) {
      const errMessage = (err as { response?: { data?: { message?: string } } })?.response?.data?.message;
      error(errMessage || 'Impossible d’initialiser la session de paiement.');
    } finally {
      setLoadingSlug(null);
    }
  };

  return (
    <div className="w-full max-w-6xl mx-auto px-4 py-6">
      {/* Grille des 3 Cartes de Forfaits */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-10 items-stretch pt-20 sm:pt-24">
        {/* CARTE 1 : STARTER */}
        <div className="relative flex flex-col justify-between rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 p-6 pt-20 sm:pt-22 shadow-lg hover:shadow-xl transition-all">
          {/* Médaillon Débordant Starter */}
          <div className="absolute -top-16 sm:-top-18 left-1/2 -translate-x-1/2 w-32 h-32 sm:w-36 sm:h-36 drop-shadow-lg pointer-events-none">
            <img src={starterBadge} alt="Badge Bronze Starter" className="w-full h-full object-contain" />
          </div>

          <div className="space-y-4">
            <div className="text-center space-y-1">
              <span className="text-xs font-black tracking-widest text-amber-700 dark:text-amber-400 uppercase">
                STARTER
              </span>
              <h3 className="text-2xl font-black text-slate-900 dark:text-white">Starter</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">Pour démarrer</p>
            </div>

            <div className="h-px bg-slate-100 dark:bg-slate-800 my-3" />

            <ul className="space-y-2.5 text-xs text-slate-700 dark:text-slate-300">
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Profil professionnel complet</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>1 service affiché</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Badge Bronze officiel</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Contact direct client</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>QR Code profil</span>
              </li>
              <li className="flex items-center gap-2 text-slate-400 dark:text-slate-600 line-through">
                <Check className="w-4 h-4 text-slate-300 dark:text-slate-700 shrink-0" />
                <span>Mise en avant résultats</span>
              </li>
              <li className="flex items-center gap-2 text-slate-400 dark:text-slate-600 line-through">
                <Check className="w-4 h-4 text-slate-300 dark:text-slate-700 shrink-0" />
                <span>Statistiques visibilité</span>
              </li>
              <li className="flex items-center gap-2 text-slate-400 dark:text-slate-600 line-through">
                <Check className="w-4 h-4 text-slate-300 dark:text-slate-700 shrink-0" />
                <span>Bannière page d’accueil</span>
              </li>
            </ul>
          </div>

          <div className="pt-6 space-y-4">
            <div className="text-center">
              <span className="text-2xl font-black text-slate-900 dark:text-white">14 900</span>
              <span className="text-xs text-slate-500 font-bold ml-1">FCFA / mois</span>
            </div>

            <button
              type="button"
              onClick={() => handleSelectPlan('starter')}
              disabled={loadingSlug !== null}
              className="w-full py-3 px-4 rounded-2xl border-2 border-slate-900 dark:border-white font-bold text-xs text-slate-900 dark:text-white hover:bg-slate-900 hover:text-white dark:hover:bg-white dark:hover:text-slate-900 transition-all cursor-pointer flex items-center justify-center gap-2 disabled:opacity-50"
            >
              {loadingSlug === 'starter' ? <Loader2 className="w-4 h-4 animate-spin" /> : <span>Choisir Starter</span>}
            </button>
          </div>
        </div>

        {/* CARTE 2 : PRO (RECOMMANDÉ) */}
        <div className="relative flex flex-col justify-between rounded-3xl bg-slate-950 text-white border-2 border-amber-500 p-6 pt-22 sm:pt-24 shadow-2xl scale-105 z-10">
          {/* Tag Recommandé (Positionné nettement au-dessus du médaillon) */}
          <div className="absolute -top-26 sm:-top-28 left-1/2 -translate-x-1/2 z-20 px-4 py-1 rounded-full bg-amber-500 text-slate-950 font-black text-[11px] sm:text-xs tracking-wider uppercase shadow-xl whitespace-nowrap">
            RECOMMANDÉ
          </div>

          {/* Médaillon Débordant Pro */}
          <div className="absolute -top-18 sm:-top-20 left-1/2 -translate-x-1/2 w-36 h-36 sm:w-40 sm:h-40 drop-shadow-2xl z-10 pointer-events-none">
            <img src={proBadge} alt="Badge Argent Pro" className="w-full h-full object-contain" />
          </div>

          <div className="space-y-4">
            <div className="text-center space-y-1">
              <span className="text-xs font-black tracking-widest text-slate-300 uppercase">
                PRO
              </span>
              <h3 className="text-3xl font-black text-white">Pro</h3>
              <p className="text-xs text-slate-300 font-medium">Le plus populaire</p>
            </div>

            <div className="h-px bg-white/10 my-3" />

            <ul className="space-y-2.5 text-xs text-slate-200">
              <li className="flex items-center gap-2 font-bold text-amber-300">
                <Zap className="w-4 h-4 text-amber-400 shrink-0" />
                <span>Tout le Starter inclus</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-amber-400 shrink-0" />
                <span>5 services affichés</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-amber-400 shrink-0" />
                <span>Badge Argent officiel</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-amber-400 shrink-0" />
                <span>Mise en avant dans les résultats</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-amber-400 shrink-0" />
                <span>Statistiques de visibilité</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-amber-400 shrink-0" />
                <span>Demandes de devis illimitées</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-amber-400 shrink-0" />
                <span>Bannière page d’accueil</span>
              </li>
            </ul>
          </div>

          <div className="pt-6 space-y-4">
            <div className="text-center">
              <span className="text-3xl font-black text-white">34 900</span>
              <span className="text-xs text-slate-300 font-bold ml-1">FCFA / mois</span>
            </div>

            <button
              type="button"
              onClick={() => handleSelectPlan('pro')}
              disabled={loadingSlug !== null}
              className="w-full py-3.5 px-4 rounded-2xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs transition-all cursor-pointer flex items-center justify-center gap-2 shadow-lg disabled:opacity-50"
            >
              {loadingSlug === 'pro' ? (
                <Loader2 className="w-4 h-4 animate-spin text-slate-950" />
              ) : (
                <>
                  <span>Choisir Pro</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </div>
        </div>

        {/* CARTE 3 : PREMIUM */}
        <div className="relative flex flex-col justify-between rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 p-6 pt-20 sm:pt-22 shadow-lg hover:shadow-xl transition-all">
          {/* Médaillon Débordant Premium */}
          <div className="absolute -top-16 sm:-top-18 left-1/2 -translate-x-1/2 w-32 h-32 sm:w-36 sm:h-36 drop-shadow-lg pointer-events-none">
            <img src={premiumBadge} alt="Badge Or Premium" className="w-full h-full object-contain" />
          </div>

          <div className="space-y-4">
            <div className="text-center space-y-1">
              <span className="text-xs font-black tracking-widest text-amber-600 dark:text-amber-400 uppercase">
                PREMIUM
              </span>
              <h3 className="text-2xl font-black text-slate-900 dark:text-white">Premium</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">Visibilité maximale</p>
            </div>

            <div className="h-px bg-slate-100 dark:bg-slate-800 my-3" />

            <ul className="space-y-2.5 text-xs text-slate-700 dark:text-slate-300">
              <li className="flex items-center gap-2 font-bold text-amber-600 dark:text-amber-400">
                <Zap className="w-4 h-4 text-amber-500 shrink-0" />
                <span>Tout le Pro inclus</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Priorité absolue dans les résultats</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Badge Or avec effet brillant</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Présence en tête de page d’accueil</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Statistiques avancées & conversions</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Support dédié prioritaire 7j/7</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Visibilité maximale garantie</span>
              </li>
            </ul>
          </div>

          <div className="pt-6 space-y-4">
            <div className="text-center">
              <span className="text-2xl font-black text-amber-600 dark:text-amber-400">64 900</span>
              <span className="text-xs text-slate-500 font-bold ml-1">FCFA / mois</span>
            </div>

            <button
              type="button"
              onClick={() => handleSelectPlan('premium')}
              disabled={loadingSlug !== null}
              className="w-full py-3 px-4 rounded-2xl bg-amber-600 hover:bg-amber-500 text-white font-bold text-xs transition-all cursor-pointer flex items-center justify-center gap-2 shadow-sm disabled:opacity-50"
            >
              {loadingSlug === 'premium' ? <Loader2 className="w-4 h-4 animate-spin" /> : <span>Choisir Premium</span>}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
