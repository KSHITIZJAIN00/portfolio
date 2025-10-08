import { ArrowRight, ExternalLink, Github } from "lucide-react";

const projects = [
  {
  id: 1,
  title: "Real Time Voice Modulation System",
  description: "Real-time voice modulation system with encryption, cross-language communication, and secure audio file sharing",
  image: "/projects/real.png",
  tags: ["React", "TailwindCSS", "Python", "Flask", "Node.js", "MongoDB"],
  demoUrl: "https://real-time-voice-modulation-system.onrender.com/",
  githubUrl: "https://github.com/KSHITIZJAIN00/Real_Time_Voice_Modulation_Application",
},
  {
  id: 2,
  title: "TaskMe – Cloud-Based Task Management System",
  description: "Agile task management app with real-time updates, Scrum boards, and GitHub OAuth integration.",
  image: "/projects/Screenshot 2025-10-08 205446.png",
  tags: ["Node.js", "Express.js", "MongoDB", "WebSocket" ,"Github O auth"],
  demoUrl: "https://task-manager-application-qpqz.onrender.com/log-in",
  githubUrl: "https://github.com/KSHITIZJAIN00/TASK_ME_-Cloud_based_task_manager-",

  },
  {
  id: 3,
  title: "Blinkify – AI-Powered Quick Commerce Platform",
  description: "Quick commerce platform with AI recommendations, real-time order tracking, and seamless user experience.",
  image: "/projects/Screenshot 2025-10-08 205743.png",
  tags: ["React.js", "Node.js", "TensorFlow", "Python", "WebSocket"],
  demoUrl: "https://blinkify-kj7a.onrender.com/",
  githubUrl: "https://github.com/KSHITIZJAIN00/Blinkit",
},
{
  id: 4,
  title: "Hotel Management Application",
  description: "Full-stack application for room booking, availability management, and admin dashboard insights.",
  image: "/projects/Screenshot 2025-10-08 210849.png",
  tags: ["React.js", "Node.js", "Express.js", "MongoDB"],
  demoUrl: "#",
  githubUrl: "https://github.com/KSHITIZJAIN00/Hotel_Managemet_application",
}
,
{
  id: 5,
  title: "PromptFlow – AI-Powered Function Call Pipeline",
  description: "Modular AI pipeline transforming natural language queries into structured, interpretable function-call sequences.",
  image: "/projects/Screenshot 2025-10-08 211252.png",
  tags: ["Python", "HuggingFace", "Transformers", "AI", "Function Pipeline"],
  demoUrl: "#",
  githubUrl: "https://github.com/KSHITIZJAIN00/PromptFlow-AI-Powered-Function-Call-Pipeline",
},
{
  id: 6,
  title: "Atmos",
  description: "Real-time weather forecasting app with location-based updates and dynamic UI.",
  image: "/projects/433037815-e2683de3-87e9-427e-9f99-5d57cbf21071.jpg",
  tags: ["React.js", "Node.js", "API Integration", "Tailwind CSS"],
  demoUrl: "#",
  githubUrl: "https://github.com/KSHITIZJAIN00/whethaer_app",
}

];

export const ProjectsSection = () => {
  return (
    <section id="projects" className="py-24 px-4 relative">
      <div className="container mx-auto max-w-5xl">
        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center">
          {" "}
          Featured <span className="text-primary"> Projects </span>
        </h2>

        <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
          Here are some of my recent projects. Each project was carefully
          crafted with attention to detail, performance, and user experience.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, key) => (
            <div
              key={key}
              className="group bg-card rounded-lg overflow-hidden shadow-xs card-hover"
            >
              <div className="h-48 overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>

              <div className="p-6">
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag) => (
                    <span className="px-2 py-1 text-xs font-medium border rounded-full bg-secondary text-secondary-foreground">
                      {tag}
                    </span>
                  ))}
                </div>

                <h3 className="text-xl font-semibold mb-1"> {project.title}</h3>
                <p className="text-muted-foreground text-sm mb-4">
                  {project.description}
                </p>
                <div className="flex justify-between items-center">
                  <div className="flex space-x-3">
                    <a
                      href={project.demoUrl}
                      target="_blank"
                      className="text-foreground/80 hover:text-primary transition-colors duration-300"
                    >
                      <ExternalLink size={20} />
                    </a>
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      className="text-foreground/80 hover:text-primary transition-colors duration-300"
                    >
                      <Github size={20} />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <a
            className="cosmic-button w-fit flex items-center mx-auto gap-2"
            target="_blank"
            href="https://github.com/KSHITIZJAIN00"
          >
            Check My Github <ArrowRight size={16} />
          </a>
        </div>
      </div>
    </section>
  );
};
