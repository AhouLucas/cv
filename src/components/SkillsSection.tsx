import { Wrench } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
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
    courses: ["Models in Neuroscience", "Physical Systems Modelling", "Optimization", "Linear Control", "Graph Theory", "Stochastic Processes", "PDEs"]
  },
  {
    name: "Algorithms & Data Structures",
    courses: ["Algorithms, Data Structures & Complexity", "Numerical Methods"]
  },
  {
    name: "Low level Programming",
    courses: ["GPU Programming in C++", "Computer Systems", "Efficient Programming in C"]
  }
];

const programmingLanguages: ProgrammingLanguage[] = [
  { name: "Python", level: "Fluent", iconPath: PythonImage },
  { name: "C/C++", level: "Fluent", iconPath: CImage },
  { name: "Java", level: "Intermediate", iconPath: JavaImage },
  { name: "Rust", level: "Beginner", iconPath: RustImage },
  { name: "TypeScript", level: "Beginner", iconPath: TypeScriptImage },
  { name: "Golang", level: "Beginner", iconPath: GolangImage },
];

const otherSkills = [
  "OpenCL", "Docker", "Version Control (Git)", "SQLite", "Python Packages (NumPy, SciPy, Pandas, Matplotlib)",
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
              className="bg-resume-surface border-resume-border hover:bg-resume-surface-hover hover:shadow-hover transition-default"
            >
              <Accordion type="single" collapsible className="w-full">
                <AccordionItem value={`item-${index}`} className="border-none">
                  <AccordionTrigger className="px-6 pt-6 pb-3 hover:no-underline">
                    <span className="text-resume-text-primary text-lg font-semibold text-left">
                      {area.name}
                    </span>
                  </AccordionTrigger>
                  <AccordionContent className="px-6 pb-6 pt-0">
                    <p className="text-sm text-resume-text-secondary mb-2">Relevant Courses:</p>
                    <ul className="space-y-2 list-disc pl-4 marker:text-resume-accent">
                      {area.courses.map((course, courseIndex) => (
                        <li key={courseIndex} className="text-sm text-resume-text-secondary">
                          {course}
                        </li>
                      ))}
                    </ul>
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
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
