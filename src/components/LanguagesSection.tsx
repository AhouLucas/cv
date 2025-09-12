interface Language {
  name: string;
  level: 'Native' | 'Fluent' | 'Conversational' | 'Basic';
  flag: string;
}

const languages: Language[] = [
  { name: "English", level: "Native", flag: "🇺🇸" },
  { name: "Spanish", level: "Fluent", flag: "🇪🇸" },
  { name: "French", level: "Conversational", flag: "🇫🇷" },
  { name: "Japanese", level: "Basic", flag: "🇯🇵" }
];

const getLevelColor = (level: string) => {
  switch (level) {
    case 'Native': return 'bg-green-500';
    case 'Fluent': return 'bg-blue-500';
    case 'Conversational': return 'bg-yellow-500';
    case 'Basic': return 'bg-orange-500';
    default: return 'bg-gray-500';
  }
};

const getLevelWidth = (level: string) => {
  switch (level) {
    case 'Native': return 'w-full';
    case 'Fluent': return 'w-4/5';
    case 'Conversational': return 'w-3/5';
    case 'Basic': return 'w-2/5';
    default: return 'w-1/5';
  }
};

import { Globe } from 'lucide-react';

export const LanguagesSection = () => {
  return (
    <section className="bg-gradient-surface rounded-lg p-8 shadow-card border border-resume-border">
      <h2 className="text-2xl font-bold text-resume-text-primary mb-6 border-b border-resume-border pb-2 flex items-center gap-3">
        <Globe className="w-6 h-6 text-resume-accent" />
        Languages
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {languages.map((language, index) => (
          <div key={index} className="space-y-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="text-2xl">{language.flag}</span>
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