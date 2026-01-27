import { Github, Linkedin, Mail, Heart } from "lucide-react";

const socialLinks = [
  { icon: Github, href: "https://github.com/prasad-2601", label: "GitHub" },
  { icon: Linkedin, href: "https://www.linkedin.com/in/bhanuprasad-lattupally-b02060377", label: "LinkedIn" },
  { icon: Mail, href: "mailto:bhanuprasadlattupally@gmail.com", label: "Email" },
];

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-12 border-t border-border">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-center md:text-left">
            <a href="#" className="text-xl font-bold gradient-text">
              Lattupally Bhanu Prasad
            </a>
            <p className="text-sm text-muted-foreground mt-2">
              AI Engineer & Data Science Student
            </p>
          </div>

          <div className="flex items-center gap-4">
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors"
                aria-label={social.label}
              >
                <social.icon className="w-4 h-4" />
              </a>
            ))}
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-border text-center">
          <p className="text-sm text-muted-foreground flex items-center justify-center gap-1">
            © {currentYear} Lattupally Bhanu Prasad. Made with
            <Heart className="w-4 h-4 text-red-500 fill-red-500" />
            in Hyderabad
          </p>
        </div>
      </div>
    </footer>
  );
};
