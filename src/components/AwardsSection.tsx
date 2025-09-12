interface Award {
  title: string;
  organization: string;
  dateRange: string;
  description: string;
}

const awards: Award[] = [
  {
    title: "Outstanding Innovation Award",
    organization: "Tech Innovations Inc.",
    dateRange: "2023",
    description: "Recognized for developing a machine learning system that improved user engagement by 45% and generated $2M in additional revenue."
  },
  {
    title: "Best Mobile App - Developer's Choice",
    organization: "Bay Area Dev Conference",
    dateRange: "2022",
    description: "Won first place for building a React Native app that helps developers track and optimize their coding productivity."
  },
  {
    title: "Academic Excellence Scholarship",
    organization: "Stanford University",
    dateRange: "2018",
    description: "Merit-based scholarship awarded to top 5% of graduate students in Computer Science program."
  },
  {
    title: "Hackathon Grand Prize Winner",
    organization: "Silicon Valley Code Challenge",
    dateRange: "2021",
    description: "Led team to victory by creating an AI-powered code review tool that reduces review time by 60%."
  }
];

import { Award } from 'lucide-react';

export const AwardsSection = () => {
  return (
    <section className="bg-gradient-surface rounded-lg p-8 shadow-card border border-resume-border">
      <h2 className="text-2xl font-bold text-resume-text-primary mb-6 border-b border-resume-border pb-2 flex items-center gap-3">
        <Award className="w-6 h-6 text-resume-accent" />
        Awards & Recognition
      </h2>
      <div className="space-y-6">
        {awards.map((award, index) => (
          <div key={index} className="relative pl-8 border-l-2 border-resume-accent">
            <div className="absolute w-4 h-4 bg-resume-accent rounded-full -left-2 top-0"></div>
            <div className="flex flex-col lg:flex-row lg:justify-between lg:items-start gap-2">
              <div className="flex-1">
                <h3 className="text-xl font-semibold text-resume-text-primary">
                  {award.title}
                </h3>
                <h4 className="text-lg text-resume-accent font-medium">
                  {award.organization}
                </h4>
                <p className="text-resume-text-secondary mt-2 leading-relaxed">
                  {award.description}
                </p>
              </div>
              <div className="lg:text-right">
                <span className="text-resume-accent font-medium bg-resume-accent-soft px-3 py-1 rounded-full text-sm">
                  {award.dateRange}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};