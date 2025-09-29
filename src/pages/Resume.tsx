import { ResumeHeader } from '@/components/ResumeHeader';
import { AboutSection } from '@/components/AboutSection';
import { ExperienceSection } from '@/components/ExperienceSection';
import { EducationSection } from '@/components/EducationSection';
import { SkillsSection } from '@/components/SkillsSection';
import { AwardsSection } from '@/components/AwardsSection';
import { ProjectsSection } from '@/components/ProjectsSection';
import { LanguagesSection } from '@/components/LanguagesSection';
import { Particles } from '@/components/Particles';

const Resume = () => {
  return (
    <div className="min-h-screen bg-resume-bg relative">
      {/* Particles as background */}
      <div className="absolute top-0 left-0 w-full h-full z-0" style={{ minHeight: '100vh' }}>
        <Particles
          particleColors={['hsl(215, 20%, 65%)', 'hsl(270, 35%, 65%)']}
          particleCount={200}
          particleSpread={100}
          speed={0.2}
          particleBaseSize={20}
          moveParticlesOnHover={false}
          alphaParticles={true}
          disableRotation={true}
        />
      </div>

      {/* Content on top */}
      <div className="relative z-10 max-w-6xl mx-auto p-6 space-y-8">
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