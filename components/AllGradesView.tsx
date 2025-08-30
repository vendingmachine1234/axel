import React from 'react';
import { searchableGrades } from '../data/searchData';
import BackIcon from './icons/BackIcon';
import { useLanguage } from '../contexts/LanguageContext';

interface AllGradesViewProps {
  onBack: () => void;
  onSelectGrade: (gradeId: string) => void;
}

const AllGradesView: React.FC<AllGradesViewProps> = ({ onBack, onSelectGrade }) => {
  const { t } = useLanguage();

  return (
    <div className="absolute inset-0 bg-gray-900 z-50 flex flex-col animate-fade-in">
      <style>{`
          @keyframes fade-in {
            from { opacity: 0; }
            to { opacity: 1; }
          }
          .animate-fade-in {
            animation: fade-in 0.3s ease-in-out;
          }
        `}</style>
      <header className="flex-shrink-0 p-4 border-b border-gray-800 flex items-center relative">
        <button 
          onClick={onBack} 
          className="p-2 -ml-2 text-white hover:bg-gray-800 rounded-full transition-colors absolute z-10" 
          aria-label="Go back"
        >
          <BackIcon className="w-6 h-6" />
        </button>
        <h1 className="text-xl font-bold text-white text-center w-full">{t('abacaGrades')}</h1>
      </header>

      <main className="flex-grow overflow-y-auto">
        <div className="grid grid-cols-2 gap-4 p-4">
          {searchableGrades.map((grade) => (
            <button
              key={grade.id}
              onClick={() => onSelectGrade(grade.id)}
              className="bg-gray-800 rounded-lg overflow-hidden border border-gray-700 group transform transition-transform active:scale-95 text-left focus:outline-none focus:ring-2 focus:ring-green-500"
            >
              <img src={grade.imageUrl} alt={t(grade.nameKey)} className="w-full h-32 object-cover" />
              <div className="p-4">
                <h3 className="font-semibold text-white group-hover:text-green-400 transition-colors">{t(grade.nameKey)}</h3>
              </div>
            </button>
          ))}
        </div>
      </main>
    </div>
  );
};

export default AllGradesView;
