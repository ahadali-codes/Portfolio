import { Mail, Phone, Linkedin, Github, MessageCircle } from "lucide-react";
import whatsappQR from "@/assets/whatsapp-qr.png";
import fiverrLogo from "@/assets/fiverr-svgrepo-com.svg";
import { ScrollReveal } from "@/hooks/useScrollReveal";

const contactInfo = [
  {
    icon: Phone,
    label: "Phone",
    value: "+92 324-1099675",
    href: "tel:+923241099675",
  },
  {
    icon: Mail,
    label: "Email",
    value: "ahad53292@gmail.com",
    href: "mailto:ahad53292@gmail.com",
  },
  {
    icon: Linkedin,
    label: "LinkedIn",
    value: "ahad-ali-codes",
    href: "https://www.linkedin.com/in/ahad-ali-codes/",
  },
  {
    icon: Github,
    label: "GitHub",
    value: "ahadali-codes",
    href: "https://github.com/ahadali-codes",
  },
];

const Contact = () => {
  return (
    <section id="contact" className="py-16 sm:py-20 md:py-24 relative">
      {/* Background decoration */}
      <div className="absolute top-1/2 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl -translate-y-1/2 hidden sm:block" />
      <div className="absolute bottom-0 left-1/4 w-72 h-72 bg-accent/5 rounded-full blur-3xl hidden sm:block" />

      <div className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <ScrollReveal animation="blur-in">
          <div className="text-center mb-16">
            <p className="text-primary font-medium mb-2">Get in touch</p>
            <h2 className="text-3xl md:text-4xl font-heading font-bold mb-4 relative inline-block">
              <span className="relative z-10 inline-block">
                Let's Work Together
              </span>
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              Have a project in mind or want to collaborate? Feel free to reach
              out. I'm always excited to work on new challenges!
            </p>
          </div>
        </ScrollReveal>

        <div className="max-w-4xl mx-auto">
          {/* Contact Cards */}
          <div className="grid sm:grid-cols-2 gap-6 mb-12">
            {contactInfo.map((item, index) => (
              <ScrollReveal key={item.label} animation="zoom-in" delay={index * 100}>
                <a
                  href={item.href}
                  target={item.label === "Phone" || item.label === "Email" ? undefined : "_blank"}
                  rel={item.label === "Phone" || item.label === "Email" ? undefined : "noopener noreferrer"}
                  className="group glass rounded-xl p-6 hover-lift block"
                >
                  <div className="flex items-center gap-4">
                    <div className="p-3 rounded-lg bg-gradient-primary group-hover:shadow-glow transition-shadow duration-300">
                      <item.icon className="w-5 h-5 text-primary-foreground" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">
                        {item.label}
                      </p>
                      <p className="font-medium group-hover:text-primary transition-colors">
                        {item.value}
                      </p>
                    </div>
                  </div>
                </a>
              </ScrollReveal>
            ))}
          </div>

          {/* CTA */}
          <ScrollReveal animation="flip-up" delay={400}>
            <div className="text-center">
              <div className="glass rounded-2xl p-8 md:p-12">
                <div className="flex flex-col md:flex-row items-center justify-center gap-8">
                  <div className="text-center md:text-left">
                    <h3 className="text-2xl font-heading font-bold mb-4">
                      Ready to start a project?
                    </h3>
                    <p className="text-muted-foreground mb-6 max-w-md">
                      Drop me a message and let's bring your ideas to life.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
                      <a
                        href="https://www.fiverr.com/s/6YZlzzX"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group relative inline-flex items-center justify-center gap-2 sm:gap-3 px-4 sm:px-6 md:px-8 py-3 sm:py-3.5 md:py-4 bg-gradient-to-r from-[#1DBF73] to-[#19A463] text-white font-semibold rounded-lg sm:rounded-xl hover:from-[#19A463] hover:to-[#1DBF73] hover:scale-105 active:scale-95 transition-all duration-300 shadow-lg hover:shadow-2xl hover:shadow-[#1DBF73]/30 overflow-hidden text-sm sm:text-base"
                      >
                        {/* Animated background effect */}
                        <span className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/20 to-white/0 translate-x-[-200%] group-hover:translate-x-[200%] transition-transform duration-1000" />
                        
                        {/* Fiverr Icon - SVG Logo */}
                        <img 
                          src={fiverrLogo} 
                          alt="Fiverr" 
                          className="w-5 h-5 sm:w-6 sm:h-6 relative z-10 transition-transform duration-300 group-hover:scale-110"
                          style={{ filter: 'brightness(0) invert(1)' }}
                        />
                        <span className="relative z-10 text-sm sm:text-base">Hire me on Fiverr</span>
                        
                        {/* Arrow indicator */}
                        <svg className="w-5 h-5 relative z-10 transition-transform duration-300 group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                        </svg>
                      </a>
                      <a
                        href="https://wa.link/r3l8ow"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 px-4 sm:px-6 py-3 bg-[#25D366] text-white font-semibold rounded-lg hover:bg-[#20BD5A] hover:scale-105 transition-all duration-300 text-sm sm:text-base"
                      >
                        <MessageCircle className="w-5 h-5" />
                        WhatsApp
                      </a>
                    </div>
                  </div>
                  <div className="flex-shrink-0">
                    <div className="glass p-4 rounded-xl">
                      <img 
                        src={whatsappQR} 
                        alt="WhatsApp QR Code" 
                        className="w-32 h-32 md:w-40 md:h-40"
                        loading="lazy"
                        decoding="async"
                      />
                      <p className="text-xs text-muted-foreground text-center mt-2">Scan to chat</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
};

export default Contact;
