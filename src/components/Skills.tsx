import { Code, Globe, Search, Layout, Palette, Terminal, ChevronLeft, ChevronRight } from "lucide-react";
import { Progress } from "@/components/ui/progress";
import { ScrollReveal } from "@/hooks/useScrollReveal";
import { Carousel, CarouselContent, CarouselItem } from "@/components/ui/carousel";
import { useIsMobile } from "@/hooks/use-mobile";
import { useState, useEffect } from "react";

const skills = [
  {
    icon: Code,
    title: "Frontend Development",
    description: "HTML, CSS, JavaScript, React, and modern frameworks",
    color: "from-primary to-accent",
    level: 90,
  },
  {
    icon: Globe,
    title: "WordPress Development",
    description: "Custom themes, plugins, and full-site builds",
    color: "from-accent to-primary",
    level: 85,
  },
  {
    icon: Search,
    title: "SEO Optimization",
    description: "On-page SEO, performance optimization, and analytics",
    color: "from-primary to-accent",
    level: 80,
  },
  {
    icon: Layout,
    title: "Responsive Design",
    description: "Mobile-first, cross-browser compatible layouts",
    color: "from-accent to-primary",
    level: 88,
  },
  {
    icon: Palette,
    title: "UI/UX Design",
    description: "User-centered design with attention to detail",
    color: "from-primary to-accent",
    level: 75,
  },
  {
    icon: Terminal,
    title: "Version Control",
    description: "Git, GitHub, and collaborative workflows",
    color: "from-accent to-primary",
    level: 82,
  },
];

const Skills = () => {
  const isMobile = useIsMobile();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [api, setApi] = useState<any>(null);

  useEffect(() => {
    if (!api) return;
    
    api.on("select", () => {
      setCurrentIndex(api.selectedScrollSnap());
    });
  }, [api]);

  const scrollPrev = () => {
    api?.scrollPrev();
  };

  const scrollNext = () => {
    api?.scrollNext();
  };

  return (
    <section id="skills" className="py-16 sm:py-20 md:py-24 relative">
      {/* Background decoration */}
      <div className="absolute top-1/3 right-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl hidden sm:block" />

      <div className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <ScrollReveal animation="flip-up">
          <div className="text-center mb-16">
            <p className="text-primary font-medium mb-2">What I do best</p>
            <h2 className="text-3xl md:text-4xl font-heading font-bold">
              Skills & Expertise
            </h2>
          </div>
        </ScrollReveal>

        {/* Skills Grid / Slider */}
        {isMobile ? (
          <ScrollReveal animation="zoom-in" delay={200}>
            <div className="relative">
              {/* Slider Navigation - Outside container */}
              <button
                onClick={scrollPrev}
                className="group/btn absolute left-0 top-1/2 -translate-y-1/2 -translate-x-2 sm:-translate-x-4 z-20 p-3 sm:p-4 rounded-full bg-gradient-primary text-primary-foreground shadow-glow transition-all duration-300 hover:scale-110 active:scale-95 flex items-center justify-center backdrop-blur-sm hover:shadow-2xl hover:shadow-primary/50"
                aria-label="Previous skills"
              >
                <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6 transition-transform duration-300 group-hover/btn:-translate-x-1" />
              </button>
              
              <button
                onClick={scrollNext}
                className="group/btn absolute right-0 top-1/2 -translate-y-1/2 translate-x-2 sm:translate-x-4 z-20 p-3 sm:p-4 rounded-full bg-gradient-primary text-primary-foreground shadow-glow transition-all duration-300 hover:scale-110 active:scale-95 flex items-center justify-center backdrop-blur-sm hover:shadow-2xl hover:shadow-primary/50"
                aria-label="Next skills"
              >
                <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6 transition-transform duration-300 group-hover/btn:translate-x-1" />
              </button>

              {/* Slider Container */}
              <div className="overflow-hidden mx-8 sm:mx-12 md:mx-16">
                <Carousel
                  opts={{
                    align: "start",
                    loop: true,
                    dragFree: true,
                  }}
                  setApi={setApi}
                  className="w-full"
                >
                  <CarouselContent>
                    {skills.map((skill, index) => (
                      <CarouselItem key={skill.title} className="basis-full pl-4">
                        <div className="group glass rounded-xl p-6 hover-lift h-full border border-border/50 hover:border-primary/50 transition-all duration-300">
                          <div
                            className={`inline-flex p-3 rounded-lg bg-gradient-to-br ${skill.color} mb-4 group-hover:shadow-glow transition-shadow duration-300`}
                          >
                            <skill.icon className="w-6 h-6 text-primary-foreground" />
                          </div>
                          <h3 className="font-heading font-semibold text-lg mb-2">
                            {skill.title}
                          </h3>
                          <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                            {skill.description}
                          </p>
                          <div className="space-y-1">
                            <div className="flex justify-between text-xs">
                              <span className="text-muted-foreground">Proficiency</span>
                              <span className="text-primary font-medium">{skill.level}%</span>
                            </div>
                            <Progress value={skill.level} className="h-2" />
                          </div>
                        </div>
                      </CarouselItem>
                    ))}
                  </CarouselContent>
                </Carousel>
              </div>

              {/* Slider Dots */}
              {skills.length > 1 && (
                <div className="flex justify-center gap-2 mt-8">
                  {skills.map((_, idx) => (
                    <button
                      key={idx}
                      onClick={() => {
                        const targetIndex = idx;
                        if (api) {
                          api.scrollTo(targetIndex);
                        }
                      }}
                      className={`h-2 rounded-full transition-all duration-300 ${
                        idx === currentIndex 
                          ? "w-8 bg-gradient-primary shadow-glow" 
                          : "w-2 bg-muted-foreground/30 hover:bg-muted-foreground/50"
                      }`}
                      aria-label={`Go to slide ${idx + 1}`}
                    />
                  ))}
                </div>
              )}
            </div>
          </ScrollReveal>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {skills.map((skill, index) => (
              <ScrollReveal key={skill.title} animation="rotate-in" delay={index * 100}>
                <div className="group glass rounded-xl p-6 hover-lift h-full">
                  <div
                    className={`inline-flex p-3 rounded-lg bg-gradient-to-br ${skill.color} mb-4 group-hover:shadow-glow transition-shadow duration-300`}
                  >
                    <skill.icon className="w-6 h-6 text-primary-foreground" />
                  </div>
                  <h3 className="font-heading font-semibold text-lg mb-2">
                    {skill.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                    {skill.description}
                  </p>
                  <div className="space-y-1">
                    <div className="flex justify-between text-xs">
                      <span className="text-muted-foreground">Proficiency</span>
                      <span className="text-primary font-medium">{skill.level}%</span>
                    </div>
                    <Progress value={skill.level} className="h-2" />
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default Skills;
