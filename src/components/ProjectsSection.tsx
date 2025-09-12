import { ExternalLink, Github, Code } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

interface Project {
  title: string;
  description: string;
  technologies: string[];
  githubUrl: string;
}

const projects: Project[] = [
  {
    title: "E-Commerce Platform",
    description: "Full-stack e-commerce solution with real-time inventory management, payment processing, and admin dashboard. Built with React, Node.js, and PostgreSQL.",
    technologies: ["React", "Node.js", "PostgreSQL", "Stripe API", "AWS"],
    githubUrl: "https://github.com/johndoe/ecommerce-platform"
  },
  {
    title: "AI Code Assistant",
    description: "VS Code extension that provides intelligent code suggestions and automated refactoring using machine learning. Trained on 100k+ code repositories.",
    technologies: ["TypeScript", "Python", "TensorFlow", "VS Code API"],
    githubUrl: "https://github.com/johndoe/ai-code-assistant"
  },
  {
    title: "Real-time Chat Application",
    description: "Scalable chat application supporting 10k+ concurrent users with features like file sharing, emoji reactions, and video calls.",
    technologies: ["React", "Socket.io", "MongoDB", "WebRTC", "Docker"],
    githubUrl: "https://github.com/johndoe/realtime-chat"
  },
  {
    title: "Task Management Dashboard",
    description: "Project management tool with Kanban boards, time tracking, and team collaboration features. Includes analytics and reporting.",
    technologies: ["Next.js", "GraphQL", "Prisma", "Redis", "Vercel"],
    githubUrl: "https://github.com/johndoe/task-dashboard"
  }
];

export const ProjectsSection = () => {
  return (
    <section className="bg-gradient-surface rounded-lg p-8 shadow-card border border-resume-border">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-resume-text-primary border-b border-resume-border pb-2 flex items-center gap-3">
          <Code className="w-6 h-6 text-resume-accent" />
          Featured Projects
        </h2>
        <Button 
          variant="outline" 
          className="border-resume-accent text-resume-accent hover:bg-resume-accent hover:text-white transition-smooth"
          onClick={() => window.open('https://github.com/johndoe', '_blank')}
        >
          <Github className="w-4 h-4 mr-2" />
          View All Repositories
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {projects.map((project, index) => (
          <Card 
            key={index}
            className="bg-resume-surface border-resume-border hover:bg-resume-surface-hover hover:shadow-hover transition-smooth cursor-pointer group"
            onClick={() => window.open(project.githubUrl, '_blank')}
          >
            <CardHeader>
              <CardTitle className="flex items-center justify-between text-resume-text-primary group-hover:text-resume-accent transition-smooth">
                {project.title}
                <ExternalLink className="w-5 h-5 opacity-0 group-hover:opacity-100 transition-smooth" />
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