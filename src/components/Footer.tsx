import { Mail, Heart, Github, Linkedin } from "lucide-react";
import logo from "@/assets/ChatGPT Image Dec 30, 2025, 03_41_23 PM.svg";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-8 border-t border-border">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 h-auto md:h-16">
          {/* Logo & Copyright */}
          <div className="flex items-center gap-4">
            <a href="#home" className="inline-block py-2 group">
              <img 
                src={logo} 
                alt="Ahad Ali" 
                className="h-16 md:h-20 lg:h-22 w-auto transition-transform duration-300 group-hover:scale-105" 
              />
            </a>
            <p className="text-muted-foreground text-sm">
              © {currentYear} Ahad Ali. All rights reserved.
            </p>
          </div>

          {/* Made with love */}
          <p className="flex items-center gap-1 text-muted-foreground text-sm">
            Made with <Heart className="w-4 h-4 text-primary fill-primary" /> by Ahad Ali
          </p>

          {/* Social Links */}
          <div className="flex gap-4">
            <a
              href="https://github.com/ahadali-codes"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-lg hover:bg-secondary text-muted-foreground hover:text-primary transition-all duration-300 hover:scale-110 active:scale-95"
              aria-label="GitHub"
            >
              <Github size={20} />
            </a>
            <a
              href="https://www.linkedin.com/in/ahad-ali-codes/"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-lg hover:bg-secondary text-muted-foreground hover:text-primary transition-all duration-300 hover:scale-110 active:scale-95"
              aria-label="LinkedIn"
            >
              <Linkedin size={20} />
            </a>
            <a
              href="mailto:ahad53292@gmail.com"
              className="p-2 rounded-lg hover:bg-secondary text-muted-foreground hover:text-primary transition-all duration-300 hover:scale-110 active:scale-95"
              aria-label="Email"
            >
              <Mail size={20} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
