import { api } from './api';

export interface SubscriptionPlanItem {
  id: string;
  slug: 'starter' | 'pro' | 'premium';
  name: string;
  priceFCFA: number;
  durationDays: number;
  features: string[];
  hasProBadge: boolean;
  isPopular?: boolean;
}

export interface InitiatePaymentResponse {
  checkoutUrl: string;
  reference: string;
  amountFCFA: number;
}

export interface UserPayment {
  _id: string;
  reference: string;
  amountFCFA: number;
  paymentMethod: string;
  status: 'pending' | 'verified' | 'rejected';
  createdAt: string;
  planId?: {
    _id: string;
    name: string;
    priceFCFA: number;
  };
}

class SubscriptionService {
  /**
   * Initialise une session de paiement automatique GeniusPay
   */
  async initiatePayment(
    planSlug: 'starter' | 'pro' | 'premium',
    paymentMethod: string = 'wave'
  ): Promise<InitiatePaymentResponse> {
    const response = await api.post('/payments/initiate', {
      planSlug,
      paymentMethod,
    });
    return response.data.data;
  }

  /**
   * Récupère l'historique des paiements de l'utilisateur connecté
   */
  async getMyPayments(page: number = 1, limit: number = 20): Promise<{
    payments: UserPayment[];
    pagination: { page: number; limit: number; total: number; totalPages: number };
  }> {
    const response = await api.get('/payments/my', {
      params: { page, limit },
    });
    return response.data;
  }
}

export const subscriptionService = new SubscriptionService();
