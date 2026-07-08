interface ExperienceItem {
  title: string;
  company: string;
  dateRange: string;
  description: string[];
}

const experiences: ExperienceItem[] = [
  {
    title: "Summer intern",
    company: "IoNS - UCLouvain",
    dateRange: "Jun 2026 - Jul 2026",
    description: [
      "Automatization of PETSurfer's pipeline in the context of PET scans and biomarkers analysis for Alzheimer's disease",
      "Developped a Python script and a TUI tool to facilitate the use of PETSurfer's pipeline for researchers",
    ]
  },
  {
    title: "Summer Intern",
    company: "N-SIDE S.A.",
    dateRange: "Jul 2025 - Aug 2025",
    description: ["Worked on the development of a supply chain algorithm in the context of clinical testing",
                  "Started implementing basic features in TypeScript before adding more complex functionalities",
                  "Finished by writing the core logic in Rust and compiled to WebAssembly for performance improvements"]
  },
  {
    title: "Teaching Staff",
    company: "UCLouvain",
    dateRange: "Sep 2024 - Jan 2025",
    description: ["Supervised exercise sessions for the linear algebra course for engineering students at École Polytechnique de Louvain"]
  },
  {
    title: "Research Intern",
    company: "ICTEAM - UCLouvain",
    dateRange: "Jul 2024 - Aug 2024",
    description: ["Worked on the development of a Python package for an optimization method recommendation algorithm in the ICTEAM with Pr. François Glineur and Dr. Sofiane Tanji"]
  },
  {
    title: "Teaching Staff",
    company: "UCLouvain",
    dateRange: "Jun 2023 & Jun 2024",
    description: ["Supervised preparatory sessions for high school students aiming to pass the engineering admission exam"]
  }
];

import { Briefcase } from 'lucide-react';

export const ExperienceSection = () => {
  return (
    <section className="bg-gradient-surface rounded-lg p-8 shadow-card border border-resume-border">
      <h2 className="text-2xl font-bold text-resume-text-primary mb-6 border-b border-resume-border pb-2 flex items-center gap-3">
        <Briefcase className="w-6 h-6 text-resume-accent" />
        Experience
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
                  {exp.company}
                </h4>
                {/* <p className="text-resume-text-secondary mt-2 leading-relaxed">
                  {exp.description}
                </p> */}
                <ul className="space-y-1 list-disc pl-3 text-resume-text-secondary mt-2 leading-relaxed marker:text-resume-accent">
                    {exp.description.map((desc, descIndex) => (
                      <li key={descIndex} className="">
                        {desc}
                      </li>
                    ))}
                </ul>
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