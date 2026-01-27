import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Award, Trophy, BadgeCheck, Star } from "lucide-react";

const achievements = [
  {
    title: "Tata ESG Virtual Experience",
    organization: "Forage",
    description:
      "Completed comprehensive virtual experience program focused on Environmental, Social, and Governance practices.",
    icon: Award,
    type: "Certification",
  },
  {
    title: "Academic Excellence",
    organization: "CVR College of Engineering",
    description:
      "Consistent academic performer with strong foundation in Data Science and Computer Science fundamentals.",
    icon: Trophy,
    type: "Academic",
  },
  {
    title: "Technical Project Simulations",
    organization: "Virtual Programs",
    description:
      "Successfully completed various technical simulations and hands-on project experiences.",
    icon: BadgeCheck,
    type: "Experience",
  },
  {
    title: "Continuous Learning",
    organization: "Self-Development",
    description:
      "Actively pursuing online courses and certifications in AI, ML, and Data Science domains.",
    icon: Star,
    type: "Ongoing",
  },
];

export const Achievements = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="achievements" className="py-24 relative bg-secondary/30">
      <div className="container mx-auto px-4">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <div className="text-center mb-16">
            <span className="text-primary text-sm font-medium tracking-wider uppercase">
              Achievements
            </span>
            <h2 className="text-3xl md:text-4xl font-bold mt-2">
              Certifications & Recognition
            </h2>
            <p className="text-muted-foreground mt-4 max-w-2xl mx-auto">
              Milestones and accomplishments in my learning journey.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {achievements.map((achievement, index) => (
              <motion.div
                key={achievement.title}
                initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="p-6 rounded-2xl glass-card hover-lift group flex gap-5"
              >
                <div className="w-14 h-14 shrink-0 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                  <achievement.icon className="w-7 h-7 text-primary" />
                </div>
                <div>
                  <span className="text-xs font-medium text-primary px-2 py-1 rounded-full bg-primary/10 mb-2 inline-block">
                    {achievement.type}
                  </span>
                  <h3 className="text-lg font-semibold mb-1">{achievement.title}</h3>
                  <p className="text-sm text-muted-foreground mb-2">
                    {achievement.organization}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {achievement.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};
