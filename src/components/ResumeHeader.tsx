import { Mail, Phone, MapPin, Github, Linkedin, Download } from 'lucide-react';
import { Button } from '@/components/ui/button';
import profilePhoto from '@/assets/profile-photo.jpg';

export const ResumeHeader = () => {
  return (
    <header className="bg-gradient-surface rounded-lg p-8 shadow-card border border-resume-border">
      <div className="flex flex-col md:flex-row gap-8 items-start">
        {/* Profile Photo */}
        <div className="flex-shrink-0">
          <img
            src={profilePhoto}
            alt="Professional headshot"
            className="w-32 h-32 rounded-full object-cover border-4 border-resume-accent shadow-hover"
          />
        </div>

        {/* Name and Contact Info */}
        <div className="flex-1 space-y-6">
          <div>
            <h1 className="text-4xl md:text-5xl font-bold text-resume-text-primary mb-2">
              John Doe
            </h1>
            <h2 className="text-xl text-resume-accent font-medium">
              Full Stack Developer
            </h2>
          </div>

          {/* Contact Information */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex items-center gap-3 text-resume-text-secondary">
              <MapPin className="w-4 h-4 text-resume-accent" />
              <span>123 Main Street, City, State 12345</span>
            </div>
            <div className="flex items-center gap-3 text-resume-text-secondary">
              <Mail className="w-4 h-4 text-resume-accent" />
              <span>john.doe@email.com</span>
            </div>
            <div className="flex items-center gap-3 text-resume-text-secondary">
              <Phone className="w-4 h-4 text-resume-accent" />
              <span>+1 (555) 123-4567</span>
            </div>
            <div className="flex items-center gap-3">
              <Github className="w-4 h-4 text-resume-accent" />
              <a 
                href="https://github.com/johndoe" 
                className="text-resume-text-secondary hover:text-resume-accent transition-smooth"
              >
                github.com/johndoe
              </a>
            </div>
            <div className="flex items-center gap-3">
              <Linkedin className="w-4 h-4 text-resume-accent" />
              <a 
                href="https://linkedin.com/in/johndoe" 
                className="text-resume-text-secondary hover:text-resume-accent transition-smooth"
              >
                linkedin.com/in/johndoe
              </a>
            </div>
          </div>

          {/* PDF Download Button */}
          <div className="flex justify-end">
            <Button 
              variant="outline" 
              className="border-resume-accent text-resume-accent hover:bg-resume-accent hover:text-white transition-smooth"
            >
              <Download className="w-4 h-4 mr-2" />
              Download PDF
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
};