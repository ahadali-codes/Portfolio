import { ArrowDown, Github, Linkedin, Mail, Download } from "lucide-react";
import profileImage from "@/assets/ahad-ali-profile.png";

const Hero = () => {
  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center relative overflow-hidden pt-20"
    >
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 -right-32 w-96 h-96 bg-primary/10 rounded-full blur-3xl animate-pulse-slow" />
        <div className="absolute bottom-1/4 -left-32 w-96 h-96 bg-accent/10 rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: '2s' }} />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col lg:flex-row items-center justify-center gap-8 lg:gap-12">
          {/* Text Content */}
          <div className="flex-1 text-center lg:text-left">
            <p className="text-primary font-medium mb-4 animate-fade-up">
              Hello, I'm
            </p>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-heading font-bold mb-6 animate-fade-up stagger-1">
              Ahad Ali
            </h1>
          <h2 className="text-xl md:text-2xl text-muted-foreground mb-6 animate-fade-up stagger-2">
            Frontend Web Developer,{" "}
            <span className="text-gradient">WordPress Specialist</span> &{" "}
            <span className="text-gradient">SEO Specialist</span>
          </h2>
            <p className="text-muted-foreground max-w-lg mx-auto lg:mx-0 mb-8 animate-fade-up stagger-3">
              Crafting beautiful, user-centric web experiences with clean code
              and creative solutions.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-3 justify-center lg:justify-start animate-fade-up stagger-4">
              <a
                href="#contact"
                className="inline-flex items-center justify-center px-6 py-3 md:px-5 md:py-2.5 bg-gradient-primary text-primary-foreground font-semibold rounded-lg hover:opacity-90 hover:scale-105 transition-all duration-300 shadow-glow text-sm md:text-sm"
              >
                Contact Me
              </a>
              <a
                href="#projects"
                className="inline-flex items-center justify-center px-6 py-3 md:px-5 md:py-2.5 border border-border text-foreground font-semibold rounded-lg hover:bg-secondary hover:scale-105 transition-all duration-300 text-sm md:text-sm"
              >
                View Projects
              </a>
              <a
                href="/Ahad-Ali-CV.pdf"
                download
                className="inline-flex items-center justify-center gap-2 px-6 py-3 md:px-5 md:py-2.5 border border-primary text-primary font-semibold rounded-lg hover:bg-primary hover:text-primary-foreground hover:scale-105 transition-all duration-300 text-sm md:text-sm"
              >
                <Download size={16} />
                Download CV
              </a>
            </div>

            {/* Social Links */}
            <div className="flex gap-4 justify-center lg:justify-start mt-8 animate-fade-up stagger-5">
              <a
                href="https://github.com/ahadali-codes"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-full border border-border hover:border-primary hover:text-primary hover:scale-110 hover:shadow-glow transition-all duration-300"
              >
                <Github size={20} />
              </a>
              <a
                href="https://www.linkedin.com/in/ahad-ali-codes/"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-full border border-border hover:border-primary hover:text-primary hover:scale-110 hover:shadow-glow transition-all duration-300"
              >
                <Linkedin size={20} />
              </a>
              <a
                href="mailto:ahad53292@gmail.com"
                className="p-3 rounded-full border border-border hover:border-primary hover:text-primary hover:scale-110 hover:shadow-glow transition-all duration-300"
              >
                <Mail size={20} />
              </a>
            </div>
          </div>

          {/* Profile Image */}
          <div className="flex-1 flex justify-center lg:justify-end animate-scale-in stagger-2">
            <div className="relative">
              {/* Glow effect */}
              <div className="absolute inset-0 bg-gradient-primary rounded-full blur-3xl opacity-30 scale-110 animate-pulse-slow" />
              {/* Image container */}
              <div className="relative w-72 h-72 md:w-96 md:h-96 rounded-full overflow-hidden border-4 border-primary/30 shadow-card animate-float">
                <img
                  src={profileImage}
                  alt="Ahad Ali - Frontend Web Developer"
                  className="w-full h-full object-cover object-top"
                  loading="eager"
                  decoding="async"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <a href="#about" className="text-muted-foreground hover:text-primary transition-colors">
            <ArrowDown size={24} />
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
