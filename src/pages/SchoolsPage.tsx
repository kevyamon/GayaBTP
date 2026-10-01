import React, { useState, useEffect, useCallback } from 'react';
import { GraduationCap, ArrowLeft, Loader2, Award, BookOpen, Compass } from 'lucide-react';
import { Link } from 'react-router-dom';
import { schoolService, ISchoolItem } from '../services/school.service';
import { SchoolCard } from '../components/school/SchoolCard';
import { SchoolFilters } from '../components/school/SchoolFilters';

export const SchoolsPage: React.FC = () => {
  const [schools, setSchools] = useState<ISchoolItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCity, setSelectedCity] = useState('');
  const [selectedSpecialty, setSelectedSpecialty] = useState('');

  const fetchSchools = useCallback(async () => {
    setIsLoading(true);
    try {
      const data = await schoolService.getSchools({
        search: searchQuery || undefined,
        city: selectedCity || undefined,
        specialty: selectedSpecialty || undefined,
      });
      setSchools(data.schools);
    } catch {
      // Fallback
    } finally {
      setIsLoading(false);
    }
  }, [searchQuery, selectedCity, selectedSpecialty]);

  useEffect(() => {
    fetchSchools();
  }, [fetchSchools]);

  const handleReset = () => {
    setSearchQuery('');
    setSelectedCity('');
    setSelectedSpecialty('');
  };

  return (
    <div className="min-h-screen pt-4 sm:pt-8 pb-32 sm:pb-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-8 animate-in fade-in duration-300">
      {/* 1. Bouton Retour */}
      <div className="flex items-center justify-between">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-slate-600 dark:text-slate-300 hover:text-brand-primary transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Retour à l’accueil</span>
        </Link>
      </div>

      {/* 2. Hero Header */}
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-emerald-500/10 text-emerald-800 dark:text-emerald-300 text-xs font-black uppercase tracking-wider">
          <GraduationCap className="w-4 h-4" />
          <span>Annuaire National de la Formation</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-black text-slate-900 dark:text-white tracking-tight leading-tight">
          Écoles & Formations aux Métiers du <span className="text-brand-primary">BTP</span>
        </h1>
        <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
          Repérez les lycées techniques, instituts polytechniques et centres d’apprentissage préparant aux carrières du génie civil, du foncier et de l’urbanisme en Côte d’Ivoire.
        </p>
      </div>

      {/* 3. Statistiques & Piliers Formations */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="p-5 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 flex items-center gap-3.5 shadow-sm">
          <div className="p-3 rounded-2xl bg-brand-primary/10 text-brand-primary dark:bg-brand-primary/20 dark:text-sky-300 shrink-0">
            <BookOpen className="w-5 h-5" />
          </div>
          <div>
            <h4 className="text-sm font-bold text-slate-900 dark:text-white">Diplômes Reconnus</h4>
            <p className="text-xs text-slate-500 dark:text-slate-400">Du CAP au Diplôme d’Ingénieur</p>
          </div>
        </div>

        <div className="p-5 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 flex items-center gap-3.5 shadow-sm">
          <div className="p-3 rounded-2xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 shrink-0">
            <Award className="w-5 h-5" />
          </div>
          <div>
            <h4 className="text-sm font-bold text-slate-900 dark:text-white">Filières Pratiques</h4>
            <p className="text-xs text-slate-500 dark:text-slate-400">Gros œuvre, Topo & Conduite de travaux</p>
          </div>
        </div>

        <div className="p-5 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 flex items-center gap-3.5 shadow-sm">
          <div className="p-3 rounded-2xl bg-amber-500/10 text-amber-600 dark:text-amber-400 shrink-0">
            <Compass className="w-5 h-5" />
          </div>
          <div>
            <h4 className="text-sm font-bold text-slate-900 dark:text-white">Couverture Nationale</h4>
            <p className="text-xs text-slate-500 dark:text-slate-400">Abidjan, Yamoussoukro, San-Pédro...</p>
          </div>
        </div>
      </div>

      {/* 4. Barre de Filtres */}
      <SchoolFilters
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        selectedCity={selectedCity}
        onCityChange={setSelectedCity}
        selectedSpecialty={selectedSpecialty}
        onSpecialtyChange={setSelectedSpecialty}
        onReset={handleReset}
      />

      {/* 5. Grille des Établissements */}
      {isLoading ? (
        <div className="p-16 flex flex-col items-center justify-center gap-3 text-slate-400">
          <Loader2 className="w-8 h-8 animate-spin text-brand-primary" />
          <span className="text-xs font-semibold">Chargement des établissements techniques...</span>
        </div>
      ) : schools.length === 0 ? (
        <div className="p-16 text-center space-y-3 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
          <p className="text-sm font-bold text-slate-800 dark:text-slate-200">
            Aucun établissement ne correspond à vos critères de recherche.
          </p>
          <button
            type="button"
            onClick={handleReset}
            className="px-4 py-2 rounded-xl bg-brand-primary text-white text-xs font-bold hover:bg-brand-primary-light transition-colors"
          >
            Réinitialiser les filtres
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {schools.map((school) => (
            <SchoolCard key={school._id} school={school} />
          ))}
        </div>
      )}

      {/* 6. Encart pour les Établissements */}
      <div className="p-6 sm:p-8 rounded-3xl bg-slate-900 text-white space-y-4 shadow-xl">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <h3 className="text-lg font-black text-white">
              Vous dirigez un centre ou une école technique BTP ?
            </h3>
            <p className="text-xs sm:text-sm text-slate-300">
              Référencez votre établissement sur GayaBTP et gagnez en visibilité auprès des futurs apprenants et entreprises partenaires.
            </p>
          </div>
          <Link
            to="/publier"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-white text-slate-950 text-xs font-black hover:bg-slate-100 transition-colors shrink-0 shadow-md"
          >
            <span>Faire référencer mon école</span>
          </Link>
        </div>
      </div>
    </div>
  );
};
