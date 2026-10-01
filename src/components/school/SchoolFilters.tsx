import React from 'react';
import { Search, MapPin, Layers, X } from 'lucide-react';

interface SchoolFiltersProps {
  searchQuery: string;
  onSearchChange: (value: string) => void;
  selectedCity: string;
  onCityChange: (city: string) => void;
  selectedSpecialty: string;
  onSpecialtyChange: (specialty: string) => void;
  onReset: () => void;
}

const CITIES = ['Abidjan', 'Yamoussoukro', 'Bouaké', 'San-Pédro', 'Korhogo', 'Man'];

const SPECIALTIES = [
  'Génie Civil',
  'Bâtiment & Travaux Publics',
  'Topographie & Géomatique',
  'Dessin d’Architecture',
  'Électricité Bâtiment',
  'Plomberie & Fluides',
  'Routes & Ouvrages d’Art',
  'Conducteur d’Engins BTP',
];

export const SchoolFilters: React.FC<SchoolFiltersProps> = ({
  searchQuery,
  onSearchChange,
  selectedCity,
  onCityChange,
  selectedSpecialty,
  onSpecialtyChange,
  onReset,
}) => {
  const hasActiveFilters = searchQuery || selectedCity || selectedSpecialty;

  return (
    <div className="space-y-4 p-5 sm:p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 shadow-sm">
      {/* 1. Barre de Recherche Principale */}
      <div className="relative">
        <Search className="w-5 h-5 absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
        <input
          type="text"
          placeholder="Rechercher une école, un lycée technique, une filière (ex: Topographie, Génie Civil)..."
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          className="w-full pl-12 pr-10 py-3 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-black/30 text-slate-900 dark:text-white placeholder-slate-400 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-brand-primary/40 transition-all shadow-inner"
        />
        {searchQuery && (
          <button
            type="button"
            onClick={() => onSearchChange('')}
            className="absolute right-3.5 top-1/2 -translate-y-1/2 p-1 rounded-full text-slate-400 hover:text-slate-600 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* 2. Filtres Villes & Filtres Filières */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
        {/* Sélecteur de Ville */}
        <div className="flex items-center gap-2 p-2.5 rounded-2xl bg-slate-50 dark:bg-black/20 border border-slate-200/80 dark:border-slate-800">
          <MapPin className="w-4 h-4 text-brand-primary shrink-0 ml-1" />
          <select
            value={selectedCity}
            onChange={(e) => onCityChange(e.target.value)}
            className="w-full bg-transparent text-xs font-semibold text-slate-800 dark:text-slate-200 focus:outline-none cursor-pointer"
          >
            <option value="">Toutes les villes de Côte d’Ivoire</option>
            {CITIES.map((c) => (
              <option key={c} value={c} className="dark:bg-slate-900 text-slate-900 dark:text-white">
                {c}
              </option>
            ))}
          </select>
        </div>

        {/* Sélecteur de Spécialité */}
        <div className="flex items-center gap-2 p-2.5 rounded-2xl bg-slate-50 dark:bg-black/20 border border-slate-200/80 dark:border-slate-800">
          <Layers className="w-4 h-4 text-emerald-600 shrink-0 ml-1" />
          <select
            value={selectedSpecialty}
            onChange={(e) => onSpecialtyChange(e.target.value)}
            className="w-full bg-transparent text-xs font-semibold text-slate-800 dark:text-slate-200 focus:outline-none cursor-pointer"
          >
            <option value="">Toutes les filières BTP</option>
            {SPECIALTIES.map((s) => (
              <option key={s} value={s} className="dark:bg-slate-900 text-slate-900 dark:text-white">
                {s}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Bouton Réinitialiser si filtres actifs */}
      {hasActiveFilters && (
        <div className="flex justify-end pt-1">
          <button
            type="button"
            onClick={onReset}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-rose-600 hover:text-rose-700 transition-colors cursor-pointer"
          >
            <X className="w-3.5 h-3.5" />
            <span>Effacer les filtres</span>
          </button>
        </div>
      )}
    </div>
  );
};
