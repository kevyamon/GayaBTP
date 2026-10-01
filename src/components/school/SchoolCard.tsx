import React from 'react';
import { MapPin, Phone, Mail, Globe, GraduationCap, Building2, ExternalLink } from 'lucide-react';
import { ISchoolItem } from '../../services/school.service';

interface SchoolCardProps {
  school: ISchoolItem;
}

export const SchoolCard: React.FC<SchoolCardProps> = ({ school }) => {
  return (
    <div className="flex flex-col justify-between rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 p-6 shadow-sm hover:shadow-md transition-all group">
      <div className="space-y-4">
        {/* En-tête : Badge Ville + Icône Établissement */}
        <div className="flex items-start justify-between gap-3">
          <div className="p-3 rounded-2xl bg-brand-primary/10 text-brand-primary dark:bg-brand-primary/20 dark:text-sky-300 group-hover:scale-105 transition-transform shrink-0">
            <GraduationCap className="w-6 h-6" />
          </div>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-200">
            <MapPin className="w-3.5 h-3.5 text-brand-primary" />
            <span>{school.city}{school.district ? ` • ${school.district}` : ''}</span>
          </span>
        </div>

        {/* Titre & Description */}
        <div className="space-y-2">
          <h3 className="text-base sm:text-lg font-black text-slate-900 dark:text-white leading-snug group-hover:text-brand-primary transition-colors">
            {school.name}
          </h3>
          {school.description && (
            <p className="text-xs text-slate-600 dark:text-slate-400 line-clamp-3 leading-relaxed">
              {school.description}
            </p>
          )}
        </div>

        {/* Filières & Spécialités */}
        {school.specialties && school.specialties.length > 0 && (
          <div className="space-y-1.5 pt-1">
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
              Filières enseignées
            </span>
            <div className="flex flex-wrap gap-1.5">
              {school.specialties.map((spec, i) => (
                <span
                  key={i}
                  className="px-2.5 py-0.5 rounded-lg text-[11px] font-semibold bg-emerald-50 text-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-300 border border-emerald-200/60 dark:border-emerald-800/40"
                >
                  {spec}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Coordonnées & Actions */}
      <div className="pt-6 mt-4 border-t border-slate-100 dark:border-slate-800/80 space-y-3">
        {school.address && (
          <p className="text-[11px] text-slate-500 dark:text-slate-400 flex items-center gap-1.5 truncate">
            <Building2 className="w-3.5 h-3.5 shrink-0 text-slate-400" />
            <span className="truncate">{school.address}</span>
          </p>
        )}

        <div className="flex flex-wrap items-center gap-2 pt-1">
          {school.phone && (
            <a
              href={`tel:${school.phone}`}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-white/10 text-slate-800 dark:text-slate-200 hover:bg-brand-primary hover:text-white dark:hover:bg-brand-primary text-xs font-bold transition-colors cursor-pointer"
            >
              <Phone className="w-3.5 h-3.5" />
              <span>Appeler</span>
            </a>
          )}

          {school.email && (
            <a
              href={`mailto:${school.email}`}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-white/10 text-slate-800 dark:text-slate-200 hover:bg-brand-primary hover:text-white dark:hover:bg-brand-primary text-xs font-bold transition-colors cursor-pointer"
            >
              <Mail className="w-3.5 h-3.5" />
              <span>Email</span>
            </a>
          )}

          {school.website && (
            <a
              href={school.website}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-brand-primary/10 text-brand-primary hover:bg-brand-primary hover:text-white text-xs font-bold transition-colors ml-auto cursor-pointer"
            >
              <Globe className="w-3.5 h-3.5" />
              <span>Site Web</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          )}
        </div>
      </div>
    </div>
  );
};
