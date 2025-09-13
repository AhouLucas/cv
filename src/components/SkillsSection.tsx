import { useState } from 'react';
import { ChevronDown, ChevronUp, Settings, Wrench } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import PythonImage from '@/assets/icons/languages/python.svg';
import CImage from '@/assets/icons/languages/c.svg';
import JavaImage from '@/assets/icons/languages/java.svg';
import RustImage from '@/assets/icons/languages/rust.svg';
import TypeScriptImage from '@/assets/icons/languages/typescript.svg';
import GolangImage from '@/assets/icons/languages/golang.svg';

interface AreaOfInterest {
  name: string;
  courses: string[];
}

interface ProgrammingLanguage {
  name: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced' | 'Fluent';
  iconPath: string;
}

const areasOfInterest: AreaOfInterest[] = [
  {
    name: "Machine Learning & AI",
    courses: ["Statistics", "Data Science", "AI", "Stochastic Optimal Control and Reinforcement Learning"]
  },
  {
    name: "Mathematical Modelling",
    courses: ["Optimization", "Linear Control", "Graph Theory", "Numerical Methods", "Stochastic Processes", "PDEs"]
  },
  {
    name: "Algorithms & Data Structures",
    courses: ["Algorithms, Data Structures & Complexity"]
  },
  {
    name: "Low level Programming",
    courses: ["Computer Systems", "Efficient Programming in C"]
  }
];

const programmingLanguages: ProgrammingLanguage[] = [
  { name: "Python", level: "Fluent", iconPath: PythonImage },
  { name: "C", level: "Fluent", iconPath: CImage },
  { name: "Java", level: "Advanced", iconPath: JavaImage },
  { name: "Rust", level: "Intermediate", iconPath: RustImage },
  { name: "TypeScript", level: "Intermediate", iconPath: TypeScriptImage },
  { name: "Golang", level: "Beginner", iconPath: GolangImage },
];

const otherSkills = [
  "Docker", "Version Control (Git)", "SQLite", "Python Packages (NumPy, SciPy, Pandas, Matplotlib)",
];

const getLevelColor = (level: string) => {
  switch (level) {
    case 'Fluent': return 'bg-red-500';
    case 'Advanced': return 'bg-orange-500';
    case 'Intermediate': return 'bg-yellow-500';
    case 'Beginner': return 'bg-green-500';
    default: return 'bg-gray-500';
  }
};

export const SkillsSection = () => {
  const [expandedCards, setExpandedCards] = useState<Set<number>>(new Set());

  const toggleCard = (index: number) => {
    const newExpanded = new Set(expandedCards);
    if (newExpanded.has(index)) {
      newExpanded.delete(index);
    } else {
      newExpanded.add(index);
    }
    setExpandedCards(newExpanded);
  };

  return (
    <section className="bg-gradient-surface rounded-lg p-8 shadow-card border border-resume-border">
      <h2 className="text-2xl font-bold text-resume-text-primary mb-6 border-b border-resume-border pb-2 flex items-center gap-3">
        <Wrench className="w-6 h-6 text-resume-accent" />
        Skills
      </h2>

      {/* Areas of Interest */}
      <div className="mb-8">
        <h3 className="text-xl font-semibold text-resume-text-primary mb-4">Areas of Interest</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {areasOfInterest.map((area, index) => (
            <Card 
              key={index} 
              className="bg-resume-surface border-resume-border hover:bg-resume-surface-hover hover:shadow-hover transition-default cursor-pointer"
              onClick={() => toggleCard(index)}
            >
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center justify-between text-resume-text-primary text-lg">
                  {area.name}
                  {expandedCards.has(index) ? 
                    <ChevronUp className="w-5 h-5 text-resume-accent" /> : 
                    <ChevronDown className="w-5 h-5 text-resume-accent" />
                  }
                </CardTitle>
              </CardHeader>
              {expandedCards.has(index) && (
                <CardContent className="pt-0">
                  <p className="text-sm text-resume-text-secondary mb-2">Relevant Courses:</p>
                  <ul className="space-y-2 list-disc pl-4 marker:text-resume-accent">
                    {area.courses.map((course, courseIndex) => (
                      <li key={courseIndex} className="text-sm text-resume-text-secondary">
                        {course}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              )}
            </Card>
          ))}
        </div>
      </div>

      {/* Programming Languages */}
      <div className="mb-8">
        <h3 className="text-xl font-semibold text-resume-text-primary mb-4">Programming Languages</h3>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {programmingLanguages.map((lang, index) => (
            <div key={index} className="text-center">
              <div className="bg-resume-surface border border-resume-border rounded-lg p-4 hover:bg-resume-surface-hover hover:shadow-hover transition-default">
                <div className="w-8 h-8 mx-auto mb-2 flex items-center justify-center">
                  <img 
                    src={lang.iconPath} 
                    alt={`${lang.name} icon`}
                    className="w-20 h-20 object-contain"
                    onError={(e) => {
                      // Fallback to text if SVG fails to load
                      const target = e.currentTarget as HTMLImageElement;
                      const fallback = target.nextElementSibling as HTMLElement;
                      target.style.display = 'none';
                      if (fallback) fallback.style.display = 'block';
                    }}
                  />
                  <span className="text-resume-accent font-bold text-sm hidden">{lang.name.charAt(0)}</span>
                </div>
                <h4 className="text-resume-text-primary font-medium text-sm mb-2">{lang.name}</h4>
                <span className={`inline-block px-2 py-1 rounded-full text-xs text-white ${getLevelColor(lang.level)}`}>
                  {lang.level}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Other Skills */}
      <div>
        <h3 className="text-xl font-semibold text-resume-text-primary mb-4">Other Programming Skills</h3>
        <div className="flex flex-wrap gap-2">
          {otherSkills.map((skill, index) => (
            <span 
              key={index}
              className="bg-resume-accent-soft text-resume-accent px-3 py-1 rounded-full text-sm font-medium border border-resume-accent/20 hover:bg-resume-accent hover:text-white transition-default cursor-default"
            >
              {skill}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};
