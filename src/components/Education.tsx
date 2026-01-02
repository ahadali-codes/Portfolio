import { GraduationCap } from "lucide-react";
import { ScrollReveal } from "@/hooks/useScrollReveal";

const educationData = [
  {
    degree: "BS Software Engineering",
    institution: "Abdul Wali Khan University, Mardan",
    period: "Currently Studying",
    isCurrent: true,
  },
  {
    degree: "FSC (Pre-Engineering)",
    institution: "Al Badar College",
    period: "2020 – 2022",
    isCurrent: false,
  },
  {
    degree: "SSC (Matriculation)",
    institution: "Shaheen Academy",
    period: "2018 – 2020",
    isCurrent: false,
  },
];

const Education = () => {
  return (
    <section id="education" className="py-16 sm:py-20 md:py-24 relative">
      {/* Background decoration */}
      <div className="absolute top-1/2 left-0 w-72 h-72 bg-primary/5 rounded-full blur-3xl -translate-y-1/2 hidden sm:block" />

      <div className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <ScrollReveal animation="zoom-in">
          <div className="text-center mb-16">
            <p className="text-primary font-medium mb-2">My Journey</p>
            <h2 className="text-3xl md:text-4xl font-heading font-bold">
              Education
            </h2>
          </div>
        </ScrollReveal>

        {/* Timeline */}
        <div className="max-w-3xl mx-auto">
          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-8 top-0 bottom-0 w-px bg-border md:left-1/2 md:-translate-x-px" />

            {educationData.map((item, index) => (
              <ScrollReveal key={item.degree} animation={index % 2 === 0 ? "fade-right" : "fade-left"} delay={index * 150}>
                <div
                  className={`relative flex items-start mb-12 last:mb-0 ${
                    index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                  }`}
                >
                  {/* Timeline dot */}
                  <div className="absolute left-8 md:left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-gradient-primary shadow-glow z-10" />

                  {/* Content card */}
                  <div
                    className={`ml-16 md:ml-0 md:w-1/2 ${
                      index % 2 === 0 ? "md:pr-12" : "md:pl-12"
                    }`}
                  >
                    <div className="glass rounded-xl p-6 hover-lift">
                      <div className="flex items-start gap-4">
                        <div
                          className={`p-3 rounded-lg ${
                            item.isCurrent
                              ? "bg-gradient-primary"
                              : "bg-secondary"
                          }`}
                        >
                          <GraduationCap
                            className={`w-5 h-5 ${
                              item.isCurrent
                                ? "text-primary-foreground"
                                : "text-muted-foreground"
                            }`}
                          />
                        </div>
                        <div>
                          <span
                            className={`text-sm font-medium ${
                              item.isCurrent
                                ? "text-primary"
                                : "text-muted-foreground"
                            }`}
                          >
                            {item.period}
                          </span>
                          <h3 className="font-heading font-semibold text-lg mt-1">
                            {item.degree}
                          </h3>
                          <p className="text-muted-foreground text-sm mt-1">
                            {item.institution}
                          </p>
                        </div>
                      </div>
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

export default Education;
