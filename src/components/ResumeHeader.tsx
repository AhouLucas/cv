import { Mail, Phone, MapPin, Download, FileText } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { Button } from '@/components/ui/button';
import profilePhoto from '@/assets/profile-photo.jpg';
import pdfResume from '@/assets/latex/resume.pdf';

export const ResumeHeader = () => {
  return (
    <header className="bg-gradient-surface rounded-lg p-8 shadow-card border border-resume-border">
      <div className="flex flex-col md:flex-row gap-8 items-start">
        {/* Profile Photo */}
        <div className="flex-shrink-0 w-48 h-48 rounded-full  border-4 border-resume-accent shadow-hover overflow-hidden">
          <img
            src={profilePhoto}
            alt="Professional headshot"
            fetchPriority="high"
            loading="eager"
            onLoad={(e) => (e.currentTarget.style.opacity = '1')}
            className="w-full h-full object-cover opacity-0 transition-opacity duration-1000"
          />
        </div>

        {/* Name and Contact Info */}
        <div className="flex-1 space-y-6">
          <div>
            <h1 className="text-4xl md:text-5xl font-bold text-resume-text-primary mb-2">
              Lucas Ahou
            </h1>
            <h2 className="text-xl text-resume-accent font-medium">
              Engineering Student in Applied Mathematics
            </h2>
          </div>

          {/* Contact Information */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex items-center gap-3 text-resume-text-secondary">
              <MapPin className="w-4 h-4 text-resume-accent" />
              <span>Louvain-la-Neuve, Belgium</span>
            </div>
            <div className="flex items-center gap-3 text-resume-text-secondary">
              <Mail className="w-4 h-4 text-resume-accent" />
              <span>ahou.lucas@gmail.com</span>
            </div>
            <div className="flex items-center gap-3">
              <FaGithub className="w-4 h-4 text-resume-accent" />
              <a 
                href="https://github.com/AhouLucas" 
                className="text-resume-text-secondary hover:text-resume-accent transition-smooth"
                target="_blank"
              >
                GitHub
              </a>
            </div>
            <div className="flex items-center gap-3">
              <FaLinkedin className="w-4 h-4 text-resume-accent" />
              <a 
                href="https://www.linkedin.com/in/lucas-ahou-a345592a0/" 
                className="text-resume-text-secondary hover:text-resume-accent transition-smooth"
                target="_blank"
              >
                LinkedIn
              </a>
            </div>
          </div>

          {/* PDF Download Button */}
          <div className="flex justify-end">
            <Button 
              variant="outline" 
              className="border-resume-accent text-resume-accent hover:bg-resume-accent hover:text-white transition-default"
              onClick={() => {
                window.open(pdfResume, '_blank');
              }}
            >
              <FileText className="w-4 h-4" />
              See PDF
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
};