import { Languages } from 'lucide-react';
import FrImage from '@/assets/icons/flags/fr.svg';
import UsImage from '@/assets/icons/flags/us.svg';
import AramaicImage from '@/assets/icons/flags/aramaic.svg';
import NlImage from '@/assets/icons/flags/nl.svg';

interface Language {
  name: string;
  level: "Beginner" | "A2" | "B1" | "Intermediate" | "B2" | "C1" | "Native";
  flagPath: string; // Changed from 'flag' to 'flagPath'
}

const languages: Language[] = [
  { name: "French", level: "Native", flagPath: FrImage },
  { name: "English", level: "C1", flagPath: UsImage },
  { name: "Aramaic", level: "Intermediate", flagPath:  AramaicImage},
  { name: "Dutch", level: "Beginner", flagPath: NlImage },
];

const getLevelColor = (level: string) => {
  switch (level) {
   case 'Native': return 'bg-red-500';
   case "C2": return 'bg-orange-400';
   case 'C1': return 'bg-orange-400';
   case 'B2': return 'bg-yellow-400';
   case "Intermediate": return 'bg-yellow-400';
   case 'B1': return 'bg-yellow-400';
   case 'A2': return 'bg-green-400';
   case 'Beginner': return 'bg-green-400';
   default: return 'bg-gray-400';
  }
};

const getLevelWidth = (level: string) => {
  switch (level) {
    case 'Native': return 'w-full';
    case 'C1': return 'w-4/5';
    case 'B2': return 'w-3/5';
    case 'Intermediate': return 'w-3/5';
    case 'B1': return 'w-2/5';
    case 'A2': return 'w-1/5';
    case 'Beginner': return 'w-1/5';
    default: return 'w-0';
  }
};

export const LanguagesSection = () => {
  return (
    <section className="bg-gradient-surface rounded-lg p-8 shadow-card border border-resume-border">
      <h2 className="text-2xl font-bold text-resume-text-primary mb-6 border-b border-resume-border pb-2 flex items-center gap-3">
        <Languages className="w-6 h-6 text-resume-accent" />
        Languages
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {languages.map((language, index) => (
          <div key={index} className="space-y-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <img
                  src={language.flagPath}
                  alt={`${language.name} flag`}
                  className="w-8 h-8 object-contain"
                />
                <span className="text-resume-text-primary font-medium">{language.name}</span>
              </div>
              <span className={`inline-block px-2 py-1 rounded-full text-xs text-white ${getLevelColor(language.level)}`}>
                {language.level}
              </span>
            </div>
            <div className="w-full bg-resume-border rounded-full h-2">
              <div 
                className={`h-2 rounded-full ${getLevelColor(language.level)} ${getLevelWidth(language.level)} transition-smooth`}
              ></div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};