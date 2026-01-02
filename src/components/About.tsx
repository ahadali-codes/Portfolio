import { Code2, Palette, Zap } from "lucide-react";
import { ScrollReveal } from "@/hooks/useScrollReveal";

const highlights = [
  {
    icon: Code2,
    title: "Clean Code",
    description: "Writing maintainable, scalable code following best practices",
  },
  {
    icon: Palette,
    title: "Creative Design",
    description: "Crafting visually stunning and user-friendly interfaces",
  },
  {
    icon: Zap,
    title: "Performance",
    description: "Optimizing for speed and seamless user experiences",
  },
];

const About = () => {
  return (
    <section id="about" className="py-16 sm:py-20 md:py-24 relative">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <ScrollReveal animation="blur-in">
          <div className="text-center mb-16">
            <p className="text-primary font-medium mb-2">Get to know me</p>
            <h2 className="text-3xl md:text-4xl font-heading font-bold">
              About Me
            </h2>
          </div>
        </ScrollReveal>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* About Text */}
          <ScrollReveal animation="fade-left" delay={100}>
            <div className="space-y-6">
              <p className="text-lg text-muted-foreground leading-relaxed">
                I'm a passionate{" "}
                <span className="text-foreground font-medium">
                  Software Engineering student
                </span>{" "}
                and{" "}
                <span className="text-foreground font-medium">
                  freelance web developer
                </span>{" "}
                dedicated to creating exceptional digital experiences.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                With a strong focus on{" "}
                <span className="text-primary">frontend development</span>,{" "}
                <span className="text-primary">WordPress</span>, and{" "}
                <span className="text-primary">SEO optimization</span>, I build
                clean, scalable, and user-friendly solutions that help businesses
                establish a powerful online presence.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Currently pursuing my BS in Software Engineering at Abdul Wali
                Khan University, I combine academic knowledge with practical
                freelance experience to deliver results that exceed expectations.
              </p>

              <div className="pt-4">
                <a
                  href="#contact"
                  className="group/link relative inline-flex items-center gap-2 px-6 py-3 text-primary font-medium rounded-lg overflow-hidden transition-all duration-300 hover:scale-105"
                >
                  {/* Animated background */}
                  <span className="absolute inset-0 bg-gradient-primary opacity-0 group-hover/link:opacity-10 rounded-lg transition-opacity duration-300" />
                  
                  {/* Text */}
                  <span className="relative z-10">Let's work together</span>
                  
                  {/* Arrow with animation */}
                  <span className="relative z-10 text-xl transition-transform duration-300 group-hover/link:translate-x-2 group-hover/link:scale-110">
                    →
                  </span>
                  
                  {/* Animated underline */}
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-primary group-hover/link:w-full transition-all duration-500 ease-out" />
                </a>
              </div>
            </div>
          </ScrollReveal>

          {/* Highlight Cards */}
          <div className="grid gap-6">
            {highlights.map((item, index) => (
              <ScrollReveal key={item.title} animation="slide-rotate" delay={200 + index * 100}>
                <div className="glass rounded-xl p-6 hover-lift">
                  <div className="flex items-start gap-4">
                    <div className="p-3 rounded-lg bg-gradient-primary">
                      <item.icon className="w-6 h-6 text-primary-foreground" />
                    </div>
                    <div>
                      <h3 className="font-heading font-semibold text-lg mb-2">
                        {item.title}
                      </h3>
                      <p className="text-muted-foreground text-sm">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
