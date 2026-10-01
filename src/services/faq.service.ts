import { api } from './api';

export type FaqCategory =
  | 'general'
  | 'foncier'
  | 'professionnels'
  | 'immobilier'
  | 'paiements'
  | 'certification';

export interface IFaqItem {
  _id: string;
  question: string;
  answer: string;
  category: FaqCategory;
  order: number;
}

export const MOCK_FAQS: IFaqItem[] = [
  {
    _id: 'faq-1',
    question: 'Comment vérifier l’authenticité d’un titre foncier sur GayaBTP ?',
    answer: 'Rendez-vous sur notre module « Vérification Foncière » où vous avez accès direct aux portails officiels de l’État ivoirien (MCLU, DGI, IDUFCI, OGECI). Vous pouvez également mandater un géomètre-expert ou un notaire vérifié via notre annuaire pro.',
    category: 'foncier',
    order: 1,
  },
  {
    _id: 'faq-2',
    question: 'Qu’est-ce que le badge vérifié GayaBTP pour les professionnels ?',
    answer: 'Le badge vérifié certifie qu’une entreprise BTP ou un artisan a soumis ses justificatifs juridiques et professionnels officiels (RCCM, DFE, CNI du gérant, diplôme ou agrément à l’Ordre). Cela garantit aux particuliers un niveau maximal de sérieux et de conformité.',
    category: 'certification',
    order: 2,
  },
  {
    _id: 'faq-3',
    question: 'Comment fonctionne le règlement des formules d’abonnement ?',
    answer: 'Les abonnements professionnels sont réglés instantanément par Mobile Money (Wave, Orange Money, MTN MoMo, Moov Money). Votre compte et vos avantages sont activés automatiquement dès validation sur votre téléphone.',
    category: 'paiements',
    order: 3,
  },
  {
    _id: 'faq-4',
    question: 'Puis-je publier une annonce immobilière ou foncière gratuitement ?',
    answer: 'Oui, tout particulier peut déposer une annonce de vente ou de location sur GayaBTP. Les annonces sont soumises à une modération de conformité par notre équipe avant publication.',
    category: 'immobilier',
    order: 4,
  },
  {
    _id: 'faq-5',
    question: 'Comment sont calculés les frais de notaire et de bornage sur le simulateur ?',
    answer: 'Notre calculateur foncier intègre le barème officiel de la Chambre des Notaires de Côte d’Ivoire, les droits d’enregistrement fiscaux de la DGI (environ 4 à 7 % selon la nature du bien) ainsi que les tarifs moyens de bornage contradictoire par un géomètre agréé.',
    category: 'foncier',
    order: 5,
  },
  {
    _id: 'faq-6',
    question: 'Comment contacter le support technique ou un conseiller juridique ?',
    answer: 'Vous pouvez nous contacter directement par WhatsApp au service d’assistance GayaBTP, par email à contactgayabtp@gmail.com ou via le formulaire de contact disponible sur la plateforme.',
    category: 'general',
    order: 6,
  },
];

class FaqService {
  async getFaqs(category?: string): Promise<IFaqItem[]> {
    try {
      const response = await api.get('/faq', { params: { category } });
      if (response.data && response.data.data && Array.isArray(response.data.data)) {
        return response.data.data;
      }
      return this.filterMock(category);
    } catch {
      return this.filterMock(category);
    }
  }

  private filterMock(category?: string): IFaqItem[] {
    if (!category || category === 'all') return MOCK_FAQS;
    return MOCK_FAQS.filter((f) => f.category === category);
  }
}

export const faqService = new FaqService();
