import { BookOpen } from 'lucide-react';

export const AboutSection = () => {
  return (
    <section className="bg-gradient-surface rounded-lg p-8 shadow-card border border-resume-border">
      <h2 className="text-2xl font-bold text-resume-text-primary mb-6 border-b border-resume-border pb-2 flex items-center gap-3">
        <BookOpen className="w-6 h-6 text-resume-accent" />
        About Me
      </h2>
      <p className="text-resume-text-secondary leading-relaxed text-lg">
      Engineering student with a Bachelor in Applied Mathematics and Computer Science, passionate about programming and problem-solving. 
      With strong analytical skills demonstrated through competitive hackathons and research projects, I am currently expanding my expertise through a master’s degree in Applied Mathematics.
      </p>
    </section>
  );
};