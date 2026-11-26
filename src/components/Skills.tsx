import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const skillCategories = [
  {
    title: "Programming Languages",
    skills: ["Python", "Java", "C", "JavaScript", "SQL", "R"],
  },
  {
    title: "Core Computer Science",
    skills: [
      "Data Structures & Algorithms",
      "Database Management Systems",
      "Object-Oriented Programming",
      "SQL Queries",
    ],
  },
  {
    title: "Machine Learning & AI",
    skills: [
      "Machine Learning",
      "Deep Learning",
      "Computer Vision",
      "Natural Language Processing",
      "Convolutional Neural Networks",
      "Model Training & Evaluation",
    ],
  },
  {
    title: "Frameworks & Libraries",
    skills: ["TensorFlow", "Keras", "OpenCV", "Flask", "React"],
  },
  {
    title: "Data Analysis & Visualization",
    skills: [
      "Data Analysis",
      "Exploratory Data Analysis",
      "Pandas",
      "Matplotlib",
      "Power BI",
    ],
  },
  {
    title: "Web & Developer Tools",
    skills: ["HTML/CSS", "Git/GitHub", "Jenkins", "VS Code"],
  },
];

export const Skills = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="skills" className="scroll-mt-20 border-y border-border/60 bg-secondary/20 py-20">
      <div className="container mx-auto px-4">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
        >
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <span className="text-sm font-medium uppercase text-primary">
              Skills
            </span>
            <h2 className="mt-2 text-3xl font-bold md:text-4xl">
              Technical Skills
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
              A growing toolkit across software development, data analysis, and
              artificial intelligence.
            </p>
          </div>

          <div className="mx-auto grid max-w-6xl gap-x-10 gap-y-10 sm:grid-cols-2 xl:grid-cols-3">
            {skillCategories.map((category, categoryIndex) => (
              <motion.div
                key={category.title}
                initial={{ opacity: 0, y: 16 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.4, delay: categoryIndex * 0.06 }}
                className="border-t border-border pt-5"
              >
                <h3 className="mb-4 text-sm font-semibold text-foreground">
                  {category.title}
                </h3>
                <ul className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <li
                      key={skill}
                      className="rounded-sm border border-border bg-background px-3 py-1.5 text-sm text-secondary-foreground"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};
