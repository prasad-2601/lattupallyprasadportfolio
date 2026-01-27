import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { ExternalLink, Github, Brain, Camera, Hand, Map, ShoppingCart } from "lucide-react";
import { Button } from "@/components/ui/button";

const projects = [
  {
    title: "Facial Expression Recognition",
    description:
      "A CNN-based system that detects and classifies human facial expressions in real-time using deep learning techniques.",
    tech: ["Python", "TensorFlow", "CNN", "Flask", "OpenCV"],
    icon: Camera,
    color: "from-blue-500 to-cyan-500",
  },
  {
    title: "Deepfake Face Detection",
    description:
      "An AI-powered solution to detect manipulated/deepfake images using convolutional neural networks.",
    tech: ["Python", "CNN", "Deep Learning", "NumPy"],
    icon: Brain,
    color: "from-purple-500 to-pink-500",
  },
  {
    title: "Hand Gesture Mouse Control",
    description:
      "Control your computer mouse using hand gestures captured through webcam using computer vision.",
    tech: ["Python", "OpenCV", "MediaPipe", "PyAutoGUI"],
    icon: Hand,
    color: "from-green-500 to-emerald-500",
  },
  {
    title: "Smart Digital Tourism Guide",
    description:
      "An ML and NLP-powered application that provides intelligent tourism recommendations and information.",
    tech: ["Python", "NLP", "Machine Learning", "Flask"],
    icon: Map,
    color: "from-orange-500 to-yellow-500",
  },
  {
    title: "Price Comparison Web App",
    description:
      "A web application that compares prices across multiple e-commerce platforms to find the best deals.",
    tech: ["Python", "Web Scraping", "Flask", "HTML/CSS"],
    icon: ShoppingCart,
    color: "from-red-500 to-rose-500",
  },
];

export const Projects = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="projects" className="py-24 relative">
      <div className="container mx-auto px-4">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <div className="text-center mb-16">
            <span className="text-primary text-sm font-medium tracking-wider uppercase">
              Projects
            </span>
            <h2 className="text-3xl md:text-4xl font-bold mt-2">
              Featured Work
            </h2>
            <p className="text-muted-foreground mt-4 max-w-2xl mx-auto">
              A collection of projects showcasing my skills in AI, Machine Learning,
              and Software Development.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {projects.map((project, index) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group relative rounded-2xl overflow-hidden glass-card hover-lift"
              >
                {/* Gradient Header */}
                <div
                  className={`h-32 bg-gradient-to-br ${project.color} p-6 flex items-end`}
                >
                  <div className="w-12 h-12 rounded-xl bg-background/20 backdrop-blur-sm flex items-center justify-center">
                    <project.icon className="w-6 h-6 text-white" />
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 className="text-lg font-semibold mb-2 group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-sm text-muted-foreground mb-4 line-clamp-3">
                    {project.description}
                  </p>

                  {/* Tech Stack */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tech.map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-1 text-xs rounded-md bg-secondary text-secondary-foreground"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Actions */}
                  <div className="flex gap-3">
                    <Button variant="outline" size="sm" className="flex-1" asChild>
                      <a href="#" target="_blank" rel="noopener noreferrer">
                        <Github className="w-4 h-4 mr-2" />
                        Code
                      </a>
                    </Button>
                    <Button size="sm" className="flex-1" asChild>
                      <a href="#" target="_blank" rel="noopener noreferrer">
                        <ExternalLink className="w-4 h-4 mr-2" />
                        Demo
                      </a>
                    </Button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};
