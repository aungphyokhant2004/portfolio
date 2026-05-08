import Hero from "../components/Hero";
import { LuExternalLink, LuGithub } from "react-icons/lu";
// ပုံများကို Import လုပ်ခြင်း
import ecoImg from "../assets/eco.png";
import systemImg from "../assets/system.png";
import { useNavigate } from "react-router-dom";

const Home = () => {
  const navigate = useNavigate();
  // Project data များကို array ဖြင့် သိမ်းခြင်း
  const projects = [
    {
      title: "Harlan Restaurant Management System",
      desc: "A full-stack system featuring menu management, reservation systems with email notifications, and an admin dashboard.",
      tech: ["React", "Node.js", "Prisma", "SQLite", "Bootstrap"],
      image: systemImg,
      link: "#",
      github: "https://github.com/aungphyokhant2004/harlan_food",
    },
    {
      title: "Harlan Restaurant Management System",
      desc: "A full-stack system featuring menu management, reservation systems with email notifications, and an admin dashboard.",
      tech: ["React", "Tailwind CSS", "Express", "Prisma", "MySQL"],
      image: ecoImg, // ဒါကို Shopping list ပုံစံလေးနဲ့ အစားထိုးလိုက်ပါ
      link: "#",
      github: "https://github.com/aungphyokhant2004/baby_shop_backend_and_database_mysql",
    },
  ];

  return (
    <div className="bg-white">
      {/* 1. Hero Section (သင့်အမည်နှင့် Tech Stack ပါဝင်သော အပိုင်း) */}
      <Hero />

      {/* 2. Featured Projects Section */}
      <section className="py-24 bg-gray-50/50">
        <div className="container mx-auto px-6">
          {/* Header */}
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-4">
            <div className="text-center md:text-left">
              <h2 className="text-4xl font-black text-slate-900 tracking-tight">Featured Projects</h2>
              <p className="text-slate-500 text-lg mt-2">Showcasing some of my best full-stack developments</p>
            </div>
            <button
              className="bg-white text-blue-600 px-6 py-2 rounded-full font-bold border border-blue-100 hover:bg-blue-600 hover:text-white transition-all shadow-sm"
              onClick={() => {
                navigate("/project");
              }}>
              View All Projects
            </button>
          </div>

          {/* Project Cards Grid */}
          <div className="grid md:grid-cols-2 gap-10">
            {projects.map((project, index) => (
              <div
                key={index}
                className="group bg-white rounded-[2rem] overflow-hidden border border-gray-100 shadow-sm hover:shadow-2xl hover:-translate-y-2 transition-all duration-500">
                {/* Image Container */}
                <div className="relative overflow-hidden h-72 bg-gray-100">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  {/* Hover Overlay */}
                  <div className="absolute inset-0 bg-blue-900/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center gap-4">
                    <a
                      href={project.github}
                      className="p-3 bg-white rounded-full text-slate-900 hover:bg-blue-600 hover:text-white transition-colors shadow-lg">
                      <LuGithub size={24} />
                    </a>
                    <a
                      href={project.link}
                      className="p-3 bg-white rounded-full text-slate-900 hover:bg-blue-600 hover:text-white transition-colors shadow-lg">
                      <LuExternalLink size={24} />
                    </a>
                  </div>
                </div>

                {/* Content Area */}
                <div className="p-8">
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tech.map((t) => (
                      <span key={t} className="text-[10px] font-bold uppercase tracking-wider px-3 py-1 bg-blue-50 text-blue-600 rounded-full">
                        {t}
                      </span>
                    ))}
                  </div>
                  <h3 className="text-2xl font-bold text-slate-900 group-hover:text-blue-600 transition-colors">{project.title}</h3>
                  <p className="text-slate-600 mt-3 leading-relaxed">{project.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Call to Action (ဆက်သွယ်ရန် အပိုင်းအကျဉ်း) */}
      <section className="py-20 text-center">
        <h2 className="text-4xl font-black mb-6 text-slate-900">Let's build something together!</h2>
        <p className="text-slate-500 mb-8 max-w-lg mx-auto">
          I'm always open to discussing new projects, creative ideas or opportunities to be part of your visions.
        </p>
        <button className="bg-blue-600 text-white px-10 py-4 rounded-full font-bold shadow-lg shadow-blue-200 hover:scale-105 transition-transform active:scale-95">
          Get In Touch
        </button>
      </section>
    </div>
  );
};

export default Home;
