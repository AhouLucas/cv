interface EducationItem {
  degree: string;
  institution: string;
  dateRange: string;
  description: string;
}

const education: EducationItem[] = [
  {
    degree: "Erasmus+ Exchange Program",
    institution: "KTH Royal Institute of Technology",
    dateRange: "Aug 2026 - Jan 2027",
    description: "Participating in the Erasmus+ exchange program at KTH Royal Institute of Technology in Stockholm, Sweden"
  },
  {
    degree: "MEng in Applied Mathematics",
    institution: "UCLouvain",
    dateRange: "2025 - Present",
    description: "Currently pursuing a master's degree in Applied Mathematics at UCLouvain"
  },
  {
    degree: "BEng, Majors in Applied Mathematics and Computer Science",
    institution: "UCLouvain",
    dateRange: "2022 - 2025",
    description: "Completed a bachelor of engineering with majors in Applied Mathematics and Computer Science"
  },
  {
    degree: "High School Diploma",
    institution: "Lycée Martin V",
    dateRange: "2016 - 2022",
    description: "Completed high school with majors in Mathematics and Science"
  },
];

import { GraduationCap } from 'lucide-react';

export const EducationSection = () => {
  return (
    <section className="bg-gradient-surface rounded-lg p-8 shadow-card border border-resume-border">
      <h2 className="text-2xl font-bold text-resume-text-primary mb-6 border-b border-resume-border pb-2 flex items-center gap-3">
        <GraduationCap className="w-6 h-6 text-resume-accent" />
        Education
      </h2>
      <div className="space-y-6">
        {education.map((edu, index) => (
          <div key={index} className="relative pl-8 border-l-2 border-resume-accent">
            <div className="absolute w-4 h-4 bg-resume-accent rounded-full -left-2 top-0"></div>
            <div className="flex flex-col lg:flex-row lg:justify-between lg:items-start gap-2">
              <div className="flex-1">
                <h3 className="text-xl font-semibold text-resume-text-primary">
                  {edu.degree}
                </h3>
                <h4 className="text-lg text-resume-accent font-medium">
                  {edu.institution}
                </h4>
                <p className="text-resume-text-secondary mt-2 leading-relaxed">
                  {edu.description}
                </p>
              </div>
              <div className="lg:text-right">
                <span className="text-resume-accent font-medium bg-resume-accent-soft px-3 py-1 rounded-full text-sm">
                  {edu.dateRange}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};