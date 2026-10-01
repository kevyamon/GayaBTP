import { api } from './api';

export interface ISchoolItem {
  _id: string;
  name: string;
  city: string;
  district?: string;
  address?: string;
  phone?: string;
  email?: string;
  website?: string;
  specialties: string[];
  description?: string;
  status: 'published' | 'archived';
  createdAt?: string;
}

export interface SchoolFiltersParams {
  city?: string;
  specialty?: string;
  search?: string;
  page?: number;
  limit?: number;
}

export interface SchoolsResponse {
  schools: ISchoolItem[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

export const MOCK_SCHOOLS: ISchoolItem[] = [
  {
    _id: 'sch-1',
    name: 'INP-HB (Institut National Polytechnique Félix Houphouët-Boigny)',
    city: 'Yamoussoukro',
    district: 'Zone Universitaire',
    address: 'BP 1093 Yamoussoukro',
    phone: '+225 30 64 66 66',
    email: 'contact@inphb.ci',
    website: 'https://inphb.ci',
    specialties: ['Génie Civil', 'Topographie & Géomatique', 'Génie Mécanique', 'Énergétique BTP'],
    description: 'Grande école d’excellence formant les ingénieurs de conception et techniciens supérieurs du BTP et des infrastructures en Côte d’Ivoire.',
    status: 'published',
  },
  {
    _id: 'sch-2',
    name: 'Lycée Technique de Cocody (LTC)',
    city: 'Abidjan',
    district: 'Cocody',
    address: 'Boulevard de l’Université, Cocody',
    phone: '+225 27 22 44 12 34',
    email: 'info@ltc-abidjan.edu.ci',
    specialties: ['Bâtiment & Travaux Publics', 'Dessin d’Architecture', 'Électricité Bâtiment', 'Génie Civil (BT/BTS)'],
    description: 'Établissement public de référence assurant la formation technique secondaire et tertiaire dans les métiers du bâtiment et de la construction.',
    status: 'published',
  },
  {
    _id: 'sch-3',
    name: 'Lycée Professionnel des Métiers du Bâtiment de San-Pédro',
    city: 'San-Pédro',
    district: 'Balmer',
    address: 'Zone Industrielle Portuaire',
    phone: '+225 27 34 71 80 90',
    email: 'lpmb.sanpedro@formation.ci',
    specialties: ['Maçonnerie & Gros Œuvre', 'Plomberie & Fluides', 'Menuiserie Bois & Alu', 'Topographie'],
    description: 'Pôle d’apprentissage technique moderne certifié pour former les ouvriers qualifiés et conducteurs de travaux du littoral ivoirien.',
    status: 'published',
  },
  {
    _id: 'sch-4',
    name: 'École Supérieure des Travaux Publics (ESTP / INP-HB)',
    city: 'Yamoussoukro',
    district: 'Campus Sud',
    address: 'Yamoussoukro Nord',
    phone: '+225 30 64 67 00',
    email: 'estp@inphb.ci',
    specialties: ['Routes & Ouvrages d’Art', 'Hydraulique & Assainissement', 'Urbanisme', 'Gestion de Projets BTP'],
    description: 'Spécialisée dans les grands projets d’infrastructures de transport, de génie hydraulique et d’aménagement du territoire.',
    status: 'published',
  },
  {
    _id: 'sch-5',
    name: 'Lycée Professionnel de Yopougon (LPI)',
    city: 'Abidjan',
    district: 'Yopougon',
    address: 'Yopougon Zone Industrielle',
    phone: '+225 27 23 45 67 89',
    email: 'contact@lpi-yop.ci',
    specialties: ['Génie Civil', 'Construction Métallique', 'Peinture & Finitions', 'Électrotechnique'],
    description: 'Centre de formation industrielle formant des techniciens directement opérationnels sur les chantiers de construction.',
    status: 'published',
  },
  {
    _id: 'sch-6',
    name: 'Centre de Métiers BTP de Bouaké (CFP Bouaké)',
    city: 'Bouaké',
    district: 'Air France 1',
    address: 'Route de Katiola, Bouaké',
    phone: '+225 27 31 63 20 11',
    email: 'cfp.bouake@formation.ci',
    specialties: ['Conducteur d’Engins BTP', 'Topographie & Bornage', 'Maçonnerie Générale', 'Ferronnerie'],
    description: 'Formation professionnelle aux compétences pratiques des chantiers et à la conduite d’engins lourds.',
    status: 'published',
  },
];

class SchoolService {
  async getSchools(params: SchoolFiltersParams = {}): Promise<SchoolsResponse> {
    try {
      const response = await api.get('/schools', { params });
      if (response.data && response.data.data && Array.isArray(response.data.data)) {
        return {
          schools: response.data.data,
          pagination: response.data.pagination || {
            page: params.page || 1,
            limit: params.limit || 12,
            total: response.data.data.length,
            totalPages: 1,
          },
        };
      }
      return {
        schools: MOCK_SCHOOLS,
        pagination: { page: 1, limit: 12, total: MOCK_SCHOOLS.length, totalPages: 1 },
      };
    } catch {
      // Fallback résilient si le backend n'a pas encore de seed en base
      let filtered = [...MOCK_SCHOOLS];
      if (params.city) {
        filtered = filtered.filter((s) => s.city.toLowerCase() === params.city?.toLowerCase());
      }
      if (params.specialty) {
        filtered = filtered.filter((s) => s.specialties.includes(params.specialty!));
      }
      if (params.search) {
        const q = params.search.toLowerCase();
        filtered = filtered.filter(
          (s) =>
            s.name.toLowerCase().includes(q) ||
            s.description?.toLowerCase().includes(q) ||
            s.city.toLowerCase().includes(q)
        );
      }
      return {
        schools: filtered,
        pagination: { page: 1, limit: 12, total: filtered.length, totalPages: 1 },
      };
    }
  }

  async getSchoolById(id: string): Promise<ISchoolItem> {
    try {
      const response = await api.get(`/schools/${id}`);
      return response.data.data;
    } catch {
      const found = MOCK_SCHOOLS.find((s) => s._id === id);
      if (found) return found;
      throw new Error('Établissement introuvable.');
    }
  }
}

export const schoolService = new SchoolService();
