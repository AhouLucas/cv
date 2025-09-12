interface EducationItem {
  degree: string;
  institution: string;
  location: string;
  dateRange: string;
  description: string;
}

const education: EducationItem[] = [
  {
    degree: "Master of Science in Computer Science",
    institution: "Stanford University",
    location: "Stanford, CA",
    dateRange: "2017 - 2019",
    description: "Specialized in Machine Learning and Distributed Systems. Thesis on scalable microservices architecture. GPA: 3.8/4.0"
  },
  {
    degree: "Bachelor of Science in Software Engineering",
    institution: "University of California, Berkeley",
    location: "Berkeley, CA",
    dateRange: "2013 - 2017",
    description: "Core coursework in algorithms, data structures, and software design. Dean's List for 6 semesters. GPA: 3.7/4.0"
  }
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
                  {edu.institution} • {edu.location}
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