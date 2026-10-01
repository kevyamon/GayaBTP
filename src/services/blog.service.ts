import { api } from './api';

export type BlogCategory =
  | 'BTP'
  | 'immobilier'
  | 'foncier'
  | 'construction'
  | 'procedures_administratives'
  | 'ACD'
  | 'topographie'
  | 'conseils_pratiques'
  | 'metiers'
  | 'formation'
  | 'emploi';

export interface IBlogPostItem {
  _id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  coverImage?: string;
  category: BlogCategory;
  author: string;
  status: 'draft' | 'published' | 'archived';
  publishedAt?: string;
  tags: string[];
  viewsCount: number;
  readTimeMinutes?: number;
}

export interface BlogFilterParams {
  category?: string;
  search?: string;
  page?: number;
  limit?: number;
}

export const MOCK_BLOG_POSTS: IBlogPostItem[] = [
  {
    _id: 'post-1',
    title: 'Comprendre l’ACD (Arrêté de Concession Définitive) en Côte d’Ivoire',
    slug: 'comprendre-acd-arrete-concession-definitive-cote-divoire',
    excerpt: 'L’ACD est l’unique titre conférant la pleine propriété foncière en Côte d’Ivoire. Découvrez les 5 étapes clés pour sécuriser votre terrain sans risque.',
    content: `## Qu’est-ce que l’ACD ?
L’Arrêté de Concession Définitive (ACD) est le document juridique suprême délivré par le Ministère de la Construction, du Logement et de l’Urbanisme (MCLU). Il transforme une détention coutumière en un titre de propriété inattaquable publié au Livre Foncier de la DGI.

### Les 5 étapes indispensables :
1. **L’Attestation Villageoise & Bornage Contradictoire :** Vérifier que le lotisseur détient une approbation ministérielle du plan de lotissement.
2. **La Demande de Concession Provisoire (DCP) :** Dépôt du dossier physique ou en ligne sur le guichet unique du foncier.
3. **Le Bornage Technique par un Géomètre Agréé :** Bornage géoréférencé avec attribution du numéro IDUFCI unique.
4. **Le Paiement des Droits Fiscaux :** Règlement des droits d’enregistrement et de timbre auprès de la Direction Générale des Impôts (DGI).
5. **La Signature Ministérielle et Publication :** Émission du livret ACD et inscription formelle à la conservation de la propriété foncière.

### Conseil GayaBTP :
Ne versez aucun acompte sur un terrain sans avoir préalablement vérifié la régularité du lotissement sur le portail officiel du MCLU ou via notre outil de calcul des frais fonciers.`,
    coverImage: 'https://images.unsplash.com/photo-1541888946425-d0fbb186156a?auto=format&fit=crop&w=1200&q=80',
    category: 'ACD',
    author: 'Maître Koffi N’Guessan (Juriste Foncier)',
    status: 'published',
    publishedAt: '2026-02-15T10:00:00.000Z',
    tags: ['ACD', 'Foncier', 'MCLU', 'DGI', 'Sécurité'],
    viewsCount: 1420,
    readTimeMinutes: 6,
  },
  {
    _id: 'post-2',
    title: 'Permis de Construire à Abidjan : Guide Pratique et Démarches 2026',
    slug: 'permis-de-construire-abidjan-guide-pratique-demarches',
    excerpt: 'Construire sans permis expose à des amendes et à la démolition. Voici la liste des pièces et le circuit d’approbation du Guichet Unique.',
    content: `## Pourquoi le Permis de Construire est-il Obligatoire ?
En République de Côte d’Ivoire, toute construction de bâtiment (résidentiel, commercial ou industriel) nécessite l’obtention préalable d’un permis de construire délivré par la commission d’examen des plans du MCLU.

### Pièces constitutives du dossier :
- Titre de propriété (ACD ou Certificat de Mutation de Propriété CMP).
- Plans d’architecture signés par un Architecte agréé à l’Ordre National des Architectes de Côte d’Ivoire (ONACI).
- Plans de structure et notes de calcul rédigés par un Ingénieur Génie Civil inscrit à l’OICI.
- Rapport d’étude de sol géotechnique (laboratoire certifié).
- Devis descriptif et estimatif des travaux.

### Délais et vérifications :
Le délai moyen d’instruction au Guichet Unique du Permis de Construire (GUPC) est d’environ 30 à 45 jours calendaires lorsque le dossier est complet.`,
    coverImage: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1200&q=80',
    category: 'construction',
    author: 'Équipe GayaBTP Architecture',
    status: 'published',
    publishedAt: '2026-03-01T14:30:00.000Z',
    tags: ['Permis de Construire', 'GUPC', 'ONACI', 'BTP'],
    viewsCount: 980,
    readTimeMinutes: 5,
  },
  {
    _id: 'post-3',
    title: 'IDUFCI : Tout Savoir sur l’Identifiant Unique du Foncier en Côte d’Ivoire',
    slug: 'idufci-identifiant-unique-foncier-cote-divoire',
    excerpt: 'Comment l’IDUFCI révolutionne la traçabilité des parcelles et empêche la double vente de terrains en Côte d’Ivoire.',
    content: `## La Révolution Numérique du Cadastre Ivoirien
L’IDUFCI (Identifiant Unique du Foncier de Côte d’Ivoire) est un code alphanumérique unique attribué à chaque parcelle cadastrée par le Système Intégré de Gestion du Foncier Urbain (SIGFU).

### Avantages majeurs pour l’acquéreur :
- **Fin des litiges de double vente :** Une seule parcelle ne peut être associée qu’à un seul titre et un seul propriétaire légal.
- **Consultation cartographique instantanée :** Localisation satellite précise avec coordonnées GPS WGS84.
- **Accélération des transactions notariales :** Les notaires vérifient la validité en temps réel sur la base de données DGI/MCLU.`,
    coverImage: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1200&q=80',
    category: 'foncier',
    author: 'Ing. Yao Marc (Géomètre-Expert)',
    status: 'published',
    publishedAt: '2026-03-12T09:15:00.000Z',
    tags: ['IDUFCI', 'SIGFU', 'Cadastre', 'Foncier'],
    viewsCount: 1250,
    readTimeMinutes: 4,
  },
];

class BlogService {
  async getPosts(params: BlogFilterParams = {}): Promise<{
    posts: IBlogPostItem[];
    pagination: { page: number; limit: number; total: number; totalPages: number };
  }> {
    try {
      const response = await api.get('/blog', { params });
      if (response.data && response.data.data && Array.isArray(response.data.data)) {
        return {
          posts: response.data.data,
          pagination: response.data.pagination || {
            page: params.page || 1,
            limit: params.limit || 10,
            total: response.data.data.length,
            totalPages: 1,
          },
        };
      }
      return {
        posts: MOCK_BLOG_POSTS,
        pagination: { page: 1, limit: 10, total: MOCK_BLOG_POSTS.length, totalPages: 1 },
      };
    } catch {
      let filtered = [...MOCK_BLOG_POSTS];
      if (params.category) {
        filtered = filtered.filter((p) => p.category === params.category);
      }
      if (params.search) {
        const q = params.search.toLowerCase();
        filtered = filtered.filter(
          (p) =>
            p.title.toLowerCase().includes(q) ||
            p.excerpt.toLowerCase().includes(q) ||
            p.tags.some((t) => t.toLowerCase().includes(q))
        );
      }
      return {
        posts: filtered,
        pagination: { page: 1, limit: 10, total: filtered.length, totalPages: 1 },
      };
    }
  }

  async getPostBySlugOrId(slugOrId: string): Promise<IBlogPostItem> {
    try {
      const response = await api.get(`/blog/${slugOrId}`);
      return response.data.data;
    } catch {
      const found = MOCK_BLOG_POSTS.find((p) => p.slug === slugOrId || p._id === slugOrId);
      if (found) return found;
      throw new Error('Article introuvable.');
    }
  }
}

export const blogService = new BlogService();
