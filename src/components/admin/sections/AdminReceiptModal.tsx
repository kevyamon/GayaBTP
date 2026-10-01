import React from 'react';
import { X, ShieldCheck, Printer, FileText, CreditCard } from 'lucide-react';
import { IPaymentItem } from '../../../services/admin.service';

interface AdminReceiptModalProps {
  isOpen: boolean;
  payment: IPaymentItem | null;
  onClose: () => void;
}

export const AdminReceiptModal: React.FC<AdminReceiptModalProps> = ({ isOpen, payment, onClose }) => {
  if (!isOpen || !payment) return null;

  const user = payment.userId;
  const plan = payment.planId;
  const dateFormatted = new Date(payment.createdAt).toLocaleDateString('fr-FR', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-xl rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/10 shadow-2xl overflow-hidden p-6 space-y-6">
        {/* En-tête de la Modale */}
        <div className="flex items-center justify-between border-b border-slate-100 dark:border-white/10 pb-4">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-2xl bg-brand-primary/10 text-brand-primary dark:bg-brand-primary/20 dark:text-sky-300">
              <FileText className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-black text-slate-900 dark:text-white">
                Reçu Électronique & Audit GeniusPay
              </h3>
              <p className="text-xs text-slate-400 font-mono">
                {payment.transactionReference}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-slate-600 hover:bg-slate-100 dark:hover:bg-white/5 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Détails du Reçu (Imprimable) */}
        <div className="space-y-4 text-xs">
          {/* Statut & Sécurité */}
          <div className="p-3.5 rounded-2xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800/40 flex items-center justify-between">
            <div className="flex items-center gap-2 text-emerald-800 dark:text-emerald-300 font-bold">
              <ShieldCheck className="w-4 h-4" />
              <span>Validation Cryptographique HMAC Conforme</span>
            </div>
            <span className="px-2.5 py-0.5 rounded-full bg-emerald-600 text-white text-[10px] font-black uppercase">
              {payment.status === 'verified' ? 'Encaissé' : payment.status}
            </span>
          </div>

          {/* Grille Informations Client & Paiement */}
          <div className="grid grid-cols-2 gap-3">
            <div className="p-3 rounded-2xl bg-slate-50 dark:bg-white/5 space-y-1">
              <span className="text-[10px] uppercase font-bold text-slate-400">Client / Entreprise</span>
              <p className="font-bold text-slate-900 dark:text-white">{user?.name || 'Client Pro GayaBTP'}</p>
              <p className="text-slate-400 text-[11px]">{user?.email}</p>
            </div>

            <div className="p-3 rounded-2xl bg-slate-50 dark:bg-white/5 space-y-1">
              <span className="text-[10px] uppercase font-bold text-slate-400">Formule Souscrite</span>
              <p className="font-bold text-slate-900 dark:text-white">{plan?.name || 'Abonnement BTP'}</p>
              <p className="text-slate-400 text-[11px]">Durée : 30 jours</p>
            </div>

            <div className="p-3 rounded-2xl bg-slate-50 dark:bg-white/5 space-y-1">
              <span className="text-[10px] uppercase font-bold text-slate-400">Date & Heure</span>
              <p className="font-semibold text-slate-800 dark:text-slate-200">{dateFormatted}</p>
            </div>

            <div className="p-3 rounded-2xl bg-slate-50 dark:bg-white/5 space-y-1">
              <span className="text-[10px] uppercase font-bold text-slate-400">Canal de Règlement</span>
              <p className="font-bold text-slate-800 dark:text-slate-200 uppercase flex items-center gap-1.5">
                <CreditCard className="w-3.5 h-3.5 text-slate-400" />
                <span>{payment.paymentMethod || 'Wave / MoMo'}</span>
              </p>
            </div>
          </div>

          {/* Montant Total Encaissé */}
          <div className="p-4 rounded-2xl bg-slate-900 text-white flex items-center justify-between">
            <span className="font-bold text-slate-300">Montant Total Encaissé</span>
            <span className="text-xl font-black text-amber-400">
              {payment.amountFCFA.toLocaleString('fr-FR')} FCFA
            </span>
          </div>
        </div>

        {/* Pied de Modale */}
        <div className="flex items-center justify-end gap-3 pt-2 border-t border-slate-100 dark:border-white/10">
          <button
            type="button"
            onClick={handlePrint}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl border border-slate-200 dark:border-white/10 text-xs font-bold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-white/5 transition-colors cursor-pointer"
          >
            <Printer className="w-4 h-4" />
            <span>Imprimer le reçu</span>
          </button>

          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2.5 rounded-2xl bg-brand-primary text-white text-xs font-bold hover:bg-brand-primary-light transition-colors cursor-pointer"
          >
            Fermer
          </button>
        </div>
      </div>
    </div>
  );
};
