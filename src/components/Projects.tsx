import { ExternalLink, Github, Folder, ChevronLeft, ChevronRight, Search } from "lucide-react";
import { ScrollReveal } from "@/hooks/useScrollReveal";
import { useState, useEffect } from "react";
import { Carousel, CarouselContent, CarouselItem } from "@/components/ui/carousel";
import { useIsMobile } from "@/hooks/use-mobile";

const githubProjects = [
  {
    title: "Travel Agency Project",
    description: "A modern travel agency website with booking features and stunning visuals",
    repo: "ahadali-codes/Travel-agency-project",
  },
  {
    title: "Animated Landing Page",
    description: "Creative landing page with smooth CSS animations and transitions",
    repo: "ahadali-codes/animated-landing-page",
  },
  {
    title: "Analog Clock",
    description: "Beautiful analog clock built with vanilla JavaScript and CSS",
    repo: "ahadali-codes/AnalogeClock",
  },
  {
    title: "WildScape",
    description: "Nature-inspired website showcasing wildlife and landscapes",
    repo: "ahadali-codes/WildScape",
  },
  {
    title: "Tribute Page",
    description: "Elegant tribute page with clean typography and layout",
    repo: "ahadali-codes/Tribute-Page",
  },
  {
    title: "Login Form",
    description: "Modern and secure login form with validation",
    repo: "ahadali-codes/LoginForm",
  },
  {
    title: "Gusto Italiano",
    description: "Italian restaurant website with menu and reservations",
    repo: "ahadali-codes/Gusto-Italiano",
  },
  {
    title: "Simple Blog",
    description: "Clean and minimal blog template with responsive design",
    repo: "ahadali-codes/SimpleBlog",
  },
];

const Projects = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [itemsPerView, setItemsPerView] = useState(3);
  const [gap, setGap] = useState(24); // gap in pixels (gap-6 = 24px)
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  useEffect(() => {
    const updateItemsPerView = () => {
      const width = window.innerWidth;
      if (width < 640) {
        setItemsPerView(1);
        setGap(24);
      } else if (width < 1024) {
        setItemsPerView(2);
        setGap(24);
      } else {
        setItemsPerView(3);
        setGap(24);
      }
    };

    updateItemsPerView();
    window.addEventListener("resize", updateItemsPerView);
    return () => window.removeEventListener("resize", updateItemsPerView);
  }, []);

  // Auto-slide functionality
  useEffect(() => {
    if (!isAutoPlaying) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => {
        const maxIndex = Math.max(0, githubProjects.length - itemsPerView);
        if (prev >= maxIndex) {
          return 0; // Loop to first slide
        }
        return prev + 1;
      });
    }, 4000); // Auto-slide every 4 seconds

    return () => clearInterval(interval);
  }, [isAutoPlaying, itemsPerView]);

  const maxIndex = Math.max(0, githubProjects.length - itemsPerView);

  const nextSlide = () => {
    setIsAutoPlaying(false); // Pause autoplay when user interacts
    setCurrentIndex((prev) => {
      if (prev >= maxIndex) {
        return 0; // Loop to first slide
      }
      return prev + 1;
    });
    // Resume autoplay after 8 seconds
    setTimeout(() => setIsAutoPlaying(true), 8000);
  };

  const prevSlide = () => {
    setIsAutoPlaying(false); // Pause autoplay when user interacts
    setCurrentIndex((prev) => {
      if (prev === 0) {
        return maxIndex; // Loop to last slide
      }
      return prev - 1;
    });
    // Resume autoplay after 8 seconds
    setTimeout(() => setIsAutoPlaying(true), 8000);
  };

  return (
    <section id="projects" className="py-16 sm:py-20 md:py-24 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute bottom-1/3 left-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl hidden sm:block" />

      <div className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <ScrollReveal animation="blur-in">
          <div className="text-center mb-16">
            <p className="text-primary font-medium mb-2">My work</p>
            <h2 className="text-3xl md:text-4xl font-heading font-bold">
              My Projects
            </h2>
          </div>
        </ScrollReveal>

        {/* Projects Slider */}
        <ScrollReveal animation="zoom-in" delay={200}>
          <div className="relative">
            {/* Slider Navigation - Always visible with responsive positioning */}
            <button
              onClick={prevSlide}
              className="group/btn absolute left-0 top-1/2 -translate-y-1/2 -translate-x-2 sm:-translate-x-4 z-20 p-3 sm:p-4 rounded-full bg-gradient-primary text-primary-foreground shadow-glow transition-all duration-300 hover:scale-110 active:scale-95 flex items-center justify-center backdrop-blur-sm hover:shadow-2xl hover:shadow-primary/50"
              aria-label="Previous projects"
            >
              <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6 transition-transform duration-300 group-hover/btn:-translate-x-1" />
            </button>
            
            <button
              onClick={nextSlide}
              className="group/btn absolute right-0 top-1/2 -translate-y-1/2 translate-x-2 sm:translate-x-4 z-20 p-3 sm:p-4 rounded-full bg-gradient-primary text-primary-foreground shadow-glow transition-all duration-300 hover:scale-110 active:scale-95 flex items-center justify-center backdrop-blur-sm hover:shadow-2xl hover:shadow-primary/50"
              aria-label="Next projects"
            >
              <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6 transition-transform duration-300 group-hover/btn:translate-x-1" />
            </button>

            {/* Slider Container */}
            <div className="overflow-hidden mx-8 sm:mx-12 md:mx-16">
              <div 
                className="flex transition-transform duration-700 ease-in-out"
                style={{ 
                  gap: `${gap}px`,
                  transform: `translateX(calc(-${currentIndex * 100}% / ${itemsPerView} - ${currentIndex * (gap / itemsPerView)}px))`
                }}
              >
                {githubProjects.map((project, index) => {
                  const itemWidth = 100 / itemsPerView;
                  const totalGap = gap * (itemsPerView - 1);
                  return (
                    <div
                      key={`${project.repo}-${index}`}
                      className="flex-shrink-0"
                      style={{ 
                        width: `calc(${itemWidth}% - ${totalGap / itemsPerView}px)`,
                        minWidth: `calc(${itemWidth}% - ${totalGap / itemsPerView}px)`
                      }}
                    >
                      <div className="group relative h-full">
                        {/* Advanced card glow effect */}
                        <div className="absolute -inset-1 bg-gradient-primary rounded-2xl opacity-0 group-hover:opacity-30 blur-xl transition-all duration-700" />
                        <div className="absolute -inset-0.5 bg-gradient-primary rounded-2xl opacity-0 group-hover:opacity-20 blur-lg transition-all duration-500" />
                        
                        <div className="relative glass rounded-xl p-6 h-full flex flex-col border border-border/50 group-hover:border-primary/50 transition-all duration-500 group-hover:-translate-y-3 group-hover:shadow-2xl group-hover:shadow-primary/20 overflow-hidden">
                          {/* Animated gradient overlay on hover */}
                          <div className="absolute inset-0 bg-gradient-to-br from-primary/0 via-primary/0 to-primary/0 group-hover:from-primary/5 group-hover:via-primary/10 group-hover:to-primary/5 transition-all duration-700 pointer-events-none" />
                          
                          {/* Project number badge with pulse effect */}
                          <div className="absolute -top-3 -right-3 w-12 h-12 bg-gradient-primary rounded-full flex items-center justify-center text-primary-foreground font-bold text-sm shadow-glow group-hover:scale-110 group-hover:rotate-12 transition-all duration-500 z-10">
                            <span className="relative z-10">{String(index + 1).padStart(2, '0')}</span>
                            <div className="absolute inset-0 bg-gradient-primary rounded-full animate-ping opacity-0 group-hover:opacity-75" />
                          </div>

                          <div className="flex items-center justify-between mb-4">
                            <div className="p-2 rounded-lg bg-secondary group-hover:bg-primary/20 transition-colors duration-300">
                              <Folder className="w-5 h-5 text-primary" />
                            </div>
                            <div className="flex gap-2">
                              <a
                                href={`https://github.com/${project.repo}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="p-2 rounded-lg hover:bg-secondary transition-colors"
                              >
                                <Github className="w-4 h-4 text-muted-foreground hover:text-foreground" />
                              </a>
                              <a
                                href={`https://github.com/${project.repo}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="p-2 rounded-lg hover:bg-secondary transition-colors"
                              >
                                <ExternalLink className="w-4 h-4 text-muted-foreground hover:text-foreground" />
                              </a>
                            </div>
                          </div>
                          <h3 className="font-heading font-semibold text-lg mb-2 group-hover:text-primary transition-colors">
                            {project.title}
                          </h3>
                          <p className="text-muted-foreground text-sm leading-relaxed flex-1">
                            {project.description}
                          </p>
                          
                          {/* View Project Button */}
                          <a
                            href={`https://github.com/${project.repo}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="mt-4 inline-flex items-center gap-2 text-sm text-primary font-medium group/link"
                          >
                            <span className="relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-primary after:transition-all after:duration-300 group-hover/link:after:w-full">
                              View Project
                            </span>
                            <ExternalLink className="w-4 h-4 transition-transform group-hover/link:translate-x-1" />
                          </a>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Slider Dots */}
            {maxIndex > 0 && (
              <div className="flex justify-center gap-2 mt-8">
                {Array.from({ length: maxIndex + 1 }).map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setCurrentIndex(idx)}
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

        {/* Freelance Work Section */}
        <div className="mt-24">
          <ScrollReveal animation="flip-up">
            <div className="text-center mb-12">
              <p className="text-primary font-medium mb-2">Client projects</p>
              <h3 className="text-2xl md:text-3xl font-heading font-bold">
                Freelance Work
              </h3>
            </div>
          </ScrollReveal>

          <FreelanceWorkSection />
        </div>
      </div>
    </section>
  );
};

const Globe = ({ className }: { className?: string }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <circle cx="12" cy="12" r="10" />
    <line x1="2" y1="12" x2="22" y2="12" />
    <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
  </svg>
);

const freelanceProjects = [
  {
    title: "Kane Academy Online",
    description: "Full WordPress development for an educational platform with course management and student portal features.",
    icon: Globe,
    tag: "WordPress",
  },
  {
    title: "Lux Transportation",
    description: "Professional transportation company website with booking system and fleet showcase.",
    icon: Globe,
    tag: "WordPress",
  },
  {
    title: "Meezan Dental Supply",
    description: "SEO optimization and digital marketing for a dental supply company, improving search rankings and online visibility.",
    icon: Search,
    tag: "SEO",
  },
];

const FreelanceWorkSection = () => {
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

  if (isMobile) {
    return (
      <ScrollReveal animation="zoom-in" delay={200}>
        <div className="relative">
          {/* Slider Navigation - Outside container */}
          <button
            onClick={scrollPrev}
            className="group/btn absolute left-0 top-1/2 -translate-y-1/2 -translate-x-2 sm:-translate-x-4 z-20 p-3 sm:p-4 rounded-full bg-gradient-primary text-primary-foreground shadow-glow transition-all duration-300 hover:scale-110 active:scale-95 flex items-center justify-center backdrop-blur-sm hover:shadow-2xl hover:shadow-primary/50"
            aria-label="Previous projects"
          >
            <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6 transition-transform duration-300 group-hover/btn:-translate-x-1" />
          </button>
          
          <button
            onClick={scrollNext}
            className="group/btn absolute right-0 top-1/2 -translate-y-1/2 translate-x-2 sm:translate-x-4 z-20 p-3 sm:p-4 rounded-full bg-gradient-primary text-primary-foreground shadow-glow transition-all duration-300 hover:scale-110 active:scale-95 flex items-center justify-center backdrop-blur-sm hover:shadow-2xl hover:shadow-primary/50"
            aria-label="Next projects"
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
                {freelanceProjects.map((project, index) => {
                  const IconComponent = project.icon;
                  return (
                    <CarouselItem key={project.title} className="basis-full pl-4">
                      <div className="group relative h-full">
                        {/* Advanced card glow effect */}
                        <div className="absolute -inset-1 bg-gradient-primary rounded-3xl opacity-0 group-hover:opacity-30 blur-xl transition-all duration-700" />
                        <div className="absolute -inset-0.5 bg-gradient-primary rounded-3xl opacity-0 group-hover:opacity-20 blur-lg transition-all duration-500" />
                        
                        <div className="relative glass rounded-2xl p-6 sm:p-8 hover-lift h-full overflow-hidden border border-border/50 group-hover:border-primary/50 transition-all duration-500 group-hover:-translate-y-2 group-hover:shadow-2xl group-hover:shadow-primary/20">
                          {/* Animated gradient overlay */}
                          <div className="absolute inset-0 bg-gradient-to-br from-primary/0 via-primary/0 to-accent/0 group-hover:from-primary/10 group-hover:via-primary/5 group-hover:to-accent/10 transition-all duration-700 pointer-events-none" />
                          
                          {/* Futuristic grid pattern overlay */}
                          <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none">
                            <div className="absolute inset-0" style={{
                              backgroundImage: `linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px),
                                linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)`,
                              backgroundSize: '20px 20px'
                            }} />
                          </div>
                          
                          {/* Project number badge with futuristic design */}
                          <div className="absolute -top-3 -right-3 w-14 h-14 bg-gradient-primary rounded-2xl flex items-center justify-center text-primary-foreground font-bold text-sm shadow-glow group-hover:scale-110 group-hover:rotate-12 transition-all duration-500 z-10 border-2 border-primary-foreground/20">
                            <span className="relative z-10">{String(index + 1).padStart(2, '0')}</span>
                            <div className="absolute inset-0 bg-gradient-primary rounded-2xl animate-ping opacity-0 group-hover:opacity-75" />
                            {/* Corner accent lines */}
                            <div className="absolute -top-1 -left-1 w-3 h-3 border-t-2 border-l-2 border-primary-foreground/30 rounded-tl" />
                            <div className="absolute -bottom-1 -right-1 w-3 h-3 border-b-2 border-r-2 border-primary-foreground/30 rounded-br" />
                          </div>
                          
                          {/* Icon with futuristic styling */}
                          <div className="relative mb-5">
                            <div className="inline-flex p-4 rounded-2xl bg-gradient-primary shadow-glow group-hover:scale-110 group-hover:rotate-3 transition-all duration-300 relative overflow-hidden">
                              {/* Icon glow effect */}
                              <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                              <IconComponent className="w-7 h-7 text-primary-foreground relative z-10" />
                              {/* Corner highlights */}
                              <div className="absolute top-0 left-0 w-2 h-2 bg-white/40 rounded-tl-2xl" />
                              <div className="absolute bottom-0 right-0 w-2 h-2 bg-white/40 rounded-br-2xl" />
                            </div>
                          </div>
                          
                          <div className="relative z-10">
                            <h4 className="font-heading font-bold text-lg sm:text-xl mb-3 group-hover:text-primary transition-colors relative">
                              {project.title}
                              {/* Underline effect */}
                              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-primary group-hover:w-full transition-all duration-500" />
                            </h4>
                            <p className="text-muted-foreground text-sm sm:text-base mb-5 leading-relaxed">
                              {project.description}
                            </p>
                            <div className="flex items-center gap-2">
                              <span className="inline-flex items-center px-4 py-2 text-xs font-semibold bg-primary/10 text-primary rounded-full border border-primary/20 group-hover:bg-primary/20 group-hover:border-primary/40 group-hover:shadow-glow transition-all relative overflow-hidden">
                                {/* Shimmer effect */}
                                <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000" />
                                <span className="relative z-10">{project.tag}</span>
                              </span>
                            </div>
                          </div>
                          
                          {/* Futuristic corner accents */}
                          <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-primary/15 via-primary/5 to-transparent rounded-bl-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                          <div className="absolute bottom-0 left-0 w-16 h-16 bg-gradient-to-tr from-accent/10 to-transparent rounded-tr-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                          
                          {/* Animated border glow */}
                          <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
                            <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-primary/20 via-accent/20 to-primary/20 blur-sm" />
                          </div>
                        </div>
                      </div>
                    </CarouselItem>
                  );
                })}
              </CarouselContent>
            </Carousel>
          </div>

          {/* Slider Dots */}
          {freelanceProjects.length > 1 && (
            <div className="flex justify-center gap-2 mt-8">
              {freelanceProjects.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => {
                    if (api) {
                      api.scrollTo(idx);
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
    );
  }

  return (
    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
      {freelanceProjects.map((project, index) => {
        const IconComponent = project.icon;
        return (
          <ScrollReveal key={project.title} animation={index % 2 === 0 ? "fade-left" : "fade-right"} delay={index * 100}>
            <div className="group relative h-full">
              {/* Advanced card glow effect */}
              <div className="absolute -inset-1 bg-gradient-primary rounded-3xl opacity-0 group-hover:opacity-30 blur-xl transition-all duration-700" />
              <div className="absolute -inset-0.5 bg-gradient-primary rounded-3xl opacity-0 group-hover:opacity-20 blur-lg transition-all duration-500" />
              
              <div className="relative glass rounded-2xl p-8 hover-lift h-full overflow-hidden border border-border/50 group-hover:border-primary/50 transition-all duration-500 group-hover:-translate-y-2 group-hover:shadow-2xl group-hover:shadow-primary/20">
                {/* Animated gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary/0 via-primary/0 to-accent/0 group-hover:from-primary/10 group-hover:via-primary/5 group-hover:to-accent/10 transition-all duration-700 pointer-events-none" />
                
                {/* Futuristic grid pattern overlay */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none">
                  <div className="absolute inset-0" style={{
                    backgroundImage: `linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px),
                      linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)`,
                    backgroundSize: '20px 20px'
                  }} />
                </div>
                
                {/* Project number badge with futuristic design */}
                <div className="absolute -top-3 -right-3 w-16 h-16 bg-gradient-primary rounded-2xl flex items-center justify-center text-primary-foreground font-bold text-sm shadow-glow group-hover:scale-110 group-hover:rotate-12 transition-all duration-500 z-10 border-2 border-primary-foreground/20">
                  <span className="relative z-10">{String(index + 1).padStart(2, '0')}</span>
                  <div className="absolute inset-0 bg-gradient-primary rounded-2xl animate-ping opacity-0 group-hover:opacity-75" />
                  {/* Corner accent lines */}
                  <div className="absolute -top-1 -left-1 w-3 h-3 border-t-2 border-l-2 border-primary-foreground/30 rounded-tl" />
                  <div className="absolute -bottom-1 -right-1 w-3 h-3 border-b-2 border-r-2 border-primary-foreground/30 rounded-br" />
                </div>
                
                {/* Icon with futuristic styling */}
                <div className="relative mb-5">
                  <div className="inline-flex p-4 rounded-2xl bg-gradient-primary shadow-glow group-hover:scale-110 group-hover:rotate-3 transition-all duration-300 relative overflow-hidden">
                    {/* Icon glow effect */}
                    <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    <IconComponent className="w-7 h-7 text-primary-foreground relative z-10" />
                    {/* Corner highlights */}
                    <div className="absolute top-0 left-0 w-2 h-2 bg-white/40 rounded-tl-2xl" />
                    <div className="absolute bottom-0 right-0 w-2 h-2 bg-white/40 rounded-br-2xl" />
                  </div>
                </div>
                
                <div className="relative z-10">
                  <h4 className="font-heading font-bold text-xl mb-3 group-hover:text-primary transition-colors relative">
                    {project.title}
                    {/* Underline effect */}
                    <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-primary group-hover:w-full transition-all duration-500" />
                  </h4>
                  <p className="text-muted-foreground mb-5 leading-relaxed">
                    {project.description}
                  </p>
                  <div className="flex items-center gap-2">
                    <span className="inline-flex items-center px-4 py-2 text-xs font-semibold bg-primary/10 text-primary rounded-full border border-primary/20 group-hover:bg-primary/20 group-hover:border-primary/40 group-hover:shadow-glow transition-all relative overflow-hidden">
                      {/* Shimmer effect */}
                      <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000" />
                      <span className="relative z-10">{project.tag}</span>
                    </span>
                  </div>
                </div>
                
                {/* Futuristic corner accents */}
                <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-primary/15 via-primary/5 to-transparent rounded-bl-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="absolute bottom-0 left-0 w-16 h-16 bg-gradient-to-tr from-accent/10 to-transparent rounded-tr-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                {/* Animated border glow */}
                <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
                  <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-primary/20 via-accent/20 to-primary/20 blur-sm" />
                </div>
              </div>
            </div>
          </ScrollReveal>
        );
      })}
    </div>
  );
};

export default Projects;
