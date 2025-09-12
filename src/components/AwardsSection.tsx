interface Award {
  title: string;
  dateRange: string;
  description: string;
}

const awards: Award[] = [
  {
    title: "HackYeah 2024 - Biggest Hackathon in Europe",
    dateRange: "Sep 2024",
    description: "Won first place at Europe’s biggest stationary hackathon in the Cybersecurity task"
  },
  {
    title: "Hackathon 24h 3rd Edition by CECI-BEST",
    dateRange: "April 2024",
    description: "Won first place at CECI-BEST's 3rd Edition 24h hackathon"
  },
  {
    title: "Gamejam organized by Louvain-li-Nux",
    dateRange: "March 2024",
    description: "Third place in a 24h gamejam organized by Louvain-li-Nux"
  },
  {
    title: "Hackathon 24h 2nd Edition by CECI-BEST",
    dateRange: "Nov 2023",
    description: "Second place at CECI-BEST's 2nd Edition 24h hackathon"
  },
  {
    title: "Hackathon 24h 1st Edition by CECI-BEST",
    dateRange: "March 2023",
    description: "Third place at CECI-BEST's 1st Edition 24h hackathon"
  }
];

import { Award } from 'lucide-react';

export const AwardsSection = () => {
  return (
    <section className="bg-gradient-surface rounded-lg p-8 shadow-card border border-resume-border">
      <h2 className="text-2xl font-bold text-resume-text-primary mb-6 border-b border-resume-border pb-2 flex items-center gap-3">
        <Award className="w-6 h-6 text-resume-accent" />
        Awards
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
                {/* <h4 className="text-lg text-resume-accent font-medium">
                  {award.organization}
                </h4> */}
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