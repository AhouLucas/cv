interface ExperienceItem {
  title: string;
  company: string;
  location: string;
  dateRange: string;
  description: string;
}

const experiences: ExperienceItem[] = [
  {
    title: "Senior Full Stack Developer",
    company: "Tech Innovations Inc.",
    location: "San Francisco, CA",
    dateRange: "2022 - Present",
    description: "Led development of microservices architecture serving 100k+ users. Built React applications with TypeScript and implemented CI/CD pipelines reducing deployment time by 60%."
  },
  {
    title: "Full Stack Developer",
    company: "Digital Solutions LLC",
    location: "Austin, TX",
    dateRange: "2020 - 2022",
    description: "Developed e-commerce platforms using React and Node.js. Collaborated with cross-functional teams to deliver features that increased user engagement by 40%."
  },
  {
    title: "Frontend Developer",
    company: "StartupCo",
    location: "Remote",
    dateRange: "2019 - 2020",
    description: "Built responsive web applications and mobile-first designs. Optimized application performance resulting in 50% faster load times."
  }
];

import { Briefcase } from 'lucide-react';

export const ExperienceSection = () => {
  return (
    <section className="bg-gradient-surface rounded-lg p-8 shadow-card border border-resume-border">
      <h2 className="text-2xl font-bold text-resume-text-primary mb-6 border-b border-resume-border pb-2 flex items-center gap-3">
        <Briefcase className="w-6 h-6 text-resume-accent" />
        Professional Experience
      </h2>
      <div className="space-y-6">
        {experiences.map((exp, index) => (
          <div key={index} className="relative pl-8 border-l-2 border-resume-accent">
            <div className="absolute w-4 h-4 bg-resume-accent rounded-full -left-2 top-0"></div>
            <div className="flex flex-col lg:flex-row lg:justify-between lg:items-start gap-2">
              <div className="flex-1">
                <h3 className="text-xl font-semibold text-resume-text-primary">
                  {exp.title}
                </h3>
                <h4 className="text-lg text-resume-accent font-medium">
                  {exp.company} • {exp.location}
                </h4>
                <p className="text-resume-text-secondary mt-2 leading-relaxed">
                  {exp.description}
                </p>
              </div>
              <div className="lg:text-right">
                <span className="text-resume-accent font-medium bg-resume-accent-soft px-3 py-1 rounded-full text-sm">
                  {exp.dateRange}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};