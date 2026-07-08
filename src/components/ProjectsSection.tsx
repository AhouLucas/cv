import { ExternalLink, Code, ShieldCheck, Bot, Gamepad, Cpu, Gpu, Brain} from 'lucide-react';
import { FaGithub } from 'react-icons/fa';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

interface Project {
  title: string;
  icon?: React.ComponentType<any>;
  description: string;
  technologies: string[];
  githubUrl: string;
}

const projects: Project[] = [
  {
    title: "PETSurfer Pipeline",
    icon: Brain,
    description: "Automatization of PETSurfer's pipeline in the context of PET scans and biomarkers analysis for Alzheimer's disease",
    technologies: ["Python", "TUI", "PETSurfer", "Neuroscience"],
    githubUrl: "https://petsurfer-pipeline.readthedocs.io"
  },
  {
    title: "LBVH GPU",
    icon: Gpu,
    description: "GPU-accelerated LBVH tree construction for fast particle collision detection",
    technologies: ["OpenCL", "C", "Python Wrapper"],
    githubUrl: "https://github.com/AhouLucas/LBVH-GPU"
  },
  {
    title: "Scam Detection",
    icon: ShieldCheck,
    description: "HackYeah 2024 winning project: Developed a browser extension that detects scam online stores",
    technologies: ["Python", "Web Scraping", "Algorithms"],
    githubUrl: "https://github.com/Team-Denis/HackYeah2024"
  },
  {
    title: "Tetris AI Bot",
    icon: Bot,
    description: "Tetris Bot using NEAT genetic algorithm",
    technologies: ["Python", "NEAT", "AI"],
    githubUrl: "https://github.com/Team-Denis/DenisTetris"
  },
  {
    title: "NES Emulator",
    icon: Gamepad,
    description: "NES Emulator written entirely in C",
    technologies: ["C", "Emulation"],
    githubUrl: "https://github.com/AhouLucas/nes-emulator"
  },
  {
    title: "CHIP-8 Emulator",
    icon: Cpu,
    description: "CHIP-8 Interpreter written entirely in C",
    technologies: ["C", "Emulation"],
    githubUrl: "https://github.com/AhouLucas/chip8-emulator"
  }
];

export const ProjectsSection = () => {
  return (
    <section className="bg-gradient-surface rounded-lg p-8 shadow-card border border-resume-border">
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center mb-6 gap-4">
        <h2 className="text-2xl font-bold text-resume-text-primary border-b border-resume-border pb-2 flex items-center gap-3">
          <Code className="w-6 h-6 text-resume-accent" />
          Featured Projects
        </h2>
        <Button 
          variant="outline" 
          className="flex items-center justify-center border-resume-accent text-resume-accent hover:bg-resume-accent hover:text-white transition-default w-full sm:w-auto"
          onClick={() => window.open('https://github.com/AhouLucas', '_blank')}
        >
          <FaGithub className="w-4 h-4 mr-2" />
          <span className="hidden xs:inline">View All Repositories</span>
          <span className="xs:hidden">Repositories</span>
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {projects.map((project, index) => (
          <Card 
            key={index}
            className="bg-resume-surface border-resume-border hover:bg-resume-surface-hover hover:shadow-hover transition-default cursor-pointer group"
            onClick={() => window.open(project.githubUrl, '_blank')}
          >
            <CardHeader>
              <CardTitle className="flex items-center justify-between text-resume-text-primary group-hover:text-resume-accent transition-default">
                <span className="flex items-center">
                  {project.icon && <project.icon className="w-6 h-6 mr-2 flex-shrink-0" />}
                  {project.title}
                </span>
                <ExternalLink className="w-5 h-5 flex-shrink-0 opacity-0 group-hover:opacity-100 transition-default" />
              </CardTitle>
              <CardDescription className="text-resume-text-secondary">
                {project.description}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {project.technologies.map((tech, techIndex) => (
                  <span 
                    key={techIndex}
                    className="bg-resume-accent-soft text-resume-accent px-2 py-1 rounded text-xs font-medium border border-resume-accent/20"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
};