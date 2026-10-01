import React, { useState, useEffect } from 'react';
import { Award, History, Loader2 } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { subscriptionService, UserPayment } from '../../services/subscription.service';
import { SubscriptionPlansGrid } from '../subscription/SubscriptionPlansGrid';

export const DashboardSubscriptionTab: React.FC = () => {
  const { proProfile } = useAuth();
  const [payments, setPayments] = useState<UserPayment[]>([]);
  const [isLoadingHistory, setIsLoadingHistory] = useState(false);

  useEffect(() => {
    const fetchHistory = async () => {
      setIsLoadingHistory(true);
      try {
        const data = await subscriptionService.getMyPayments(1, 10);
        if (data && data.payments) {
          setPayments(data.payments);
        }
      } catch {
        // En cas d'erreur de récupération d'historique, silencieux
      } finally {
        setIsLoadingHistory(false);
      }
    };
    fetchHistory();
  }, []);

  const hasActiveSubscription = !!proProfile?.subscriptionId;

  return (
    <div className="space-y-8 animate-in fade-in duration-200">
      {/* 1. Statut Actuel de l'Abonnement */}
      <div className="p-6 rounded-3xl bg-white dark:bg-brand-dark-surface border border-brand-light-border dark:border-brand-dark-border shadow-soft">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="p-3.5 rounded-2xl bg-brand-primary/10 text-brand-primary dark:bg-brand-primary/20 dark:text-sky-300">
              <Award className="w-7 h-7" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-lg font-black text-slate-900 dark:text-white">
                  Formule Active
                </h3>
                <span
                  className={`px-3 py-0.5 rounded-full text-xs font-black ${
                    hasActiveSubscription
                      ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300'
                      : 'bg-slate-100 text-slate-700 dark:bg-white/10 dark:text-slate-300'
                  }`}
                >
                  {hasActiveSubscription ? 'Abonnement Actif' : 'Formule Découverte (Gratuit)'}
                </span>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                {hasActiveSubscription
                  ? 'Vos avantages de visibilité et votre badge Pro sont actifs sur toute la plateforme.'
                  : 'Passez à la vitesse supérieure pour débloquer le badge Pro officiel et booster votre carnet de commandes.'}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* 2. Grille de souscription et surclassement */}
      <div className="space-y-3">
        <div className="text-center">
          <h2 className="text-xl font-black text-slate-900 dark:text-white">
            {hasActiveSubscription ? 'Changer ou renouveler ma formule' : 'Choisir une formule Pro'}
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Activation instantanée par paiement Mobile Money sécurisé (Wave, Orange Money, MTN MoMo, Moov Money)
          </p>
        </div>

        <SubscriptionPlansGrid />
      </div>

      {/* 3. Historique des Règlements */}
      <div className="p-6 rounded-3xl bg-white dark:bg-brand-dark-surface border border-brand-light-border dark:border-brand-dark-border shadow-soft space-y-4">
        <div className="flex items-center gap-2">
          <History className="w-5 h-5 text-brand-primary" />
          <h3 className="text-base font-bold text-slate-900 dark:text-white">
            Historique de mes Transactions
          </h3>
        </div>

        {isLoadingHistory ? (
          <div className="p-8 flex items-center justify-center text-slate-400">
            <Loader2 className="w-5 h-5 animate-spin" />
          </div>
        ) : payments.length === 0 ? (
          <p className="text-xs text-slate-400 py-4">Aucune transaction enregistrée pour le moment.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 dark:bg-white/5 border-b border-slate-100 dark:border-white/10 text-slate-400 uppercase text-[10px]">
                <tr>
                  <th className="py-2.5 px-3">Référence</th>
                  <th className="py-2.5 px-3">Date</th>
                  <th className="py-2.5 px-3">Montant</th>
                  <th className="py-2.5 px-3">Méthode</th>
                  <th className="py-2.5 px-3 text-right">Statut</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-white/5">
                {payments.map((p) => (
                  <tr key={p._id}>
                    <td className="py-2.5 px-3 font-mono font-bold text-slate-800 dark:text-slate-200">
                      {p.reference}
                    </td>
                    <td className="py-2.5 px-3 text-slate-400">
                      {new Date(p.createdAt).toLocaleDateString('fr-FR')}
                    </td>
                    <td className="py-2.5 px-3 font-bold text-slate-900 dark:text-white">
                      {p.amountFCFA.toLocaleString('fr-FR')} FCFA
                    </td>
                    <td className="py-2.5 px-3 uppercase text-slate-500 font-bold">
                      {p.paymentMethod}
                    </td>
                    <td className="py-2.5 px-3 text-right">
                      <span
                        className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold ${
                          p.status === 'verified'
                            ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300'
                            : p.status === 'pending'
                            ? 'bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-300'
                            : 'bg-rose-100 text-rose-700 dark:bg-rose-950 dark:text-rose-300'
                        }`}
                      >
                        {p.status === 'verified' ? 'Encaissé' : p.status === 'pending' ? 'En attente' : 'Échoué'}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};
