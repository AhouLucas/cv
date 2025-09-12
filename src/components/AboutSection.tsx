import { BookOpen } from 'lucide-react';

export const AboutSection = () => {
  return (
    <section className="bg-gradient-surface rounded-lg p-8 shadow-card border border-resume-border">
      <h2 className="text-2xl font-bold text-resume-text-primary mb-6 border-b border-resume-border pb-2 flex items-center gap-3">
        <BookOpen className="w-6 h-6 text-resume-accent" />
        About Me
      </h2>
      <p className="text-resume-text-secondary leading-relaxed text-lg">
        Passionate full-stack developer with 5+ years of experience building scalable web applications. 
        I specialize in React, Node.js, and cloud technologies, with a strong focus on creating intuitive 
        user experiences and robust backend systems. I thrive in collaborative environments and am always 
        eager to learn new technologies and tackle complex challenges that drive innovation and business growth.
      </p>
    </section>
  );
};