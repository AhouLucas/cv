import { ResumeHeader } from '@/components/ResumeHeader';
import { AboutSection } from '@/components/AboutSection';
import { ExperienceSection } from '@/components/ExperienceSection';
import { EducationSection } from '@/components/EducationSection';
import { SkillsSection } from '@/components/SkillsSection';
import { AwardsSection } from '@/components/AwardsSection';
import { ProjectsSection } from '@/components/ProjectsSection';
import { LanguagesSection } from '@/components/LanguagesSection';

const Resume = () => {
  return (
    <div className="min-h-screen bg-resume-bg">
      <div className="max-w-6xl mx-auto p-6 space-y-8">
        <ResumeHeader />
        <AboutSection />
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <ExperienceSection />
          <div className="grid grid-rows-1 gap-8 h-full">
              <EducationSection />
              <LanguagesSection />
          </div>
        </div>
        
        <SkillsSection />
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <AwardsSection />
          <ProjectsSection />
        </div>
        
      </div>
    </div>
  );
};

export default Resume;