import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { GraduationCap, MapPin, Briefcase, Heart } from "lucide-react";

const highlights = [
  {
    icon: GraduationCap,
    title: "Education",
    description: "B.Tech in AI & Data Science at CVR College of Engineering, 2023–2027",
  },
  {
    icon: MapPin,
    title: "Location",
    description: "Hyderabad, India",
  },
  {
    icon: Briefcase,
    title: "Focus",
    description: "AI Engineering & Data Science",
  },
  {
    icon: Heart,
    title: "Passion",
    description: "Building intelligent solutions",
  },
];

export const About = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="py-24 relative">
      <div className="container mx-auto px-4">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto"
        >
          <div className="text-center mb-16">
            <span className="text-primary text-sm font-medium tracking-wider uppercase">
              About Me
            </span>
            <h2 className="text-3xl md:text-4xl font-bold mt-2">
              Passionate About AI & Innovation
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="space-y-6"
            >
              <p className="text-muted-foreground leading-relaxed">
                I'm Lattupally Bhanu Prasad, a dedicated Computer Science student specializing 
                in AI & Data Science at CVR College of Engineering. I firmly believe that the 
                best way to learn is by experiencing the work firsthand. Rather than just 
                absorbing theory, I dive into hands-on projects that challenge me to think 
                critically and solve real problems. This experiential approach has shaped my 
                understanding of machine learning, deep learning, and data analytics.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                From building CNN-based facial expression recognition systems to developing 
                NLP-powered tourism guides, each project has been a stepping stone in my 
                learning journey. I embrace failures as lessons and celebrate small wins as 
                motivation to push further. My curiosity drives me to explore cutting-edge 
                technologies, while my practical mindset ensures I can translate ideas into 
                working solutions. I'm always eager to collaborate, learn from industry 
                professionals, and contribute meaningfully to innovative projects that make 
                a real-world impact.
              </p>
              <div className="flex flex-wrap gap-3">
                {["Problem Solver", "Team Player", "Quick Learner", "Adaptable"].map(
                  (skill) => (
                    <span
                      key={skill}
                      className="px-4 py-2 rounded-full bg-secondary text-secondary-foreground text-sm font-medium"
                    >
                      {skill}
                    </span>
                  )
                )}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 40 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="grid grid-cols-2 gap-4"
            >
              {highlights.map((item, index) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.4, delay: 0.4 + index * 0.1 }}
                  className="p-5 rounded-xl glass-card hover-lift group"
                >
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center mb-3 group-hover:bg-primary/20 transition-colors">
                    <item.icon className="w-5 h-5 text-primary" />
                  </div>
                  <h3 className="font-semibold text-sm mb-1">{item.title}</h3>
                  <p className="text-xs text-muted-foreground">{item.description}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
