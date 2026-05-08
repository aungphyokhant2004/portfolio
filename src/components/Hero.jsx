import { LuGithub, LuLinkedin, LuDownload } from "react-icons/lu";
import {
  SiHtml5,
  SiJavascript,
  SiBootstrap,
  SiTailwindcss,
  SiReact,
  SiNextdotjs,
  SiVite,
  SiNodedotjs,
  SiExpress,
  SiPrisma,
  SiMysql,
  SiSqlite,
  SiGit,
} from "react-icons/si";
import { FaCss3 } from "react-icons/fa";

import myPhoto from "../assets/myphoto.jpg";

const Hero = () => {
  // Category အလိုက် Skill များကို ခွဲခြားထားခြင်း
  const skillCategories = [
    {
      title: "Fundamentals",
      skills: [
        { name: "HTML5", icon: SiHtml5, color: "text-[#E34F26]" },
        { name: "CSS3", icon: FaCss3, color: "text-[#1572B6]" },
        { name: "JavaScript", icon: SiJavascript, color: "text-[#F7DF1E]" },
      ],
    },
    {
      title: "UI Frameworks",
      skills: [
        { name: "Tailwind", icon: SiTailwindcss, color: "text-[#06B6D4]" },
        { name: "Bootstrap", icon: SiBootstrap, color: "text-[#7952B3]" },
      ],
    },
    {
      title: "Frontend Frameworks",
      skills: [
        { name: "React", icon: SiReact, color: "text-[#61DAFB]" },
        { name: "Next.js", icon: SiNextdotjs, color: "text-black" },
        { name: "Vite", icon: SiVite, color: "text-[#646CFF]" },
      ],
    },
    {
      title: "Backend & ORM",
      skills: [
        { name: "Node.js", icon: SiNodedotjs, color: "text-[#339933]" },
        { name: "Express", icon: SiExpress, color: "text-gray-600" },
        { name: "Prisma", icon: SiPrisma, color: "text-[#2D3748]" },
      ],
    },
    {
      title: "Database & Tools",
      skills: [
        { name: "MySQL", icon: SiMysql, color: "text-[#4479A1]" },
        { name: "SQLite", icon: SiSqlite, color: "text-[#003B57]" },
        { name: "Git", icon: SiGit, color: "text-[#F05032]" },
      ],
    },
  ];

  return (
    <section className="min-h-screen pt-15 bg-white">
      {/* --- Intro Section --- */}
      <div className="container mx-auto px-6 py-12 flex flex-col md:flex-row items-center justify-between">
        <div className="md:w-1/2 space-y-6 text-center md:text-left">
          <h2 className="text-blue-600 font-bold tracking-widest uppercase">Available for Hire</h2>
          <h1 className="text-5xl md:text-7xl font-black leading-tight bg-gradient-to-r from-blue-600 via-purple-500 to-blue-600 bg-clip-text text-transparent animate-gradient-x">
            Aung Phyo Khant
          </h1>
          <p className="text-xl text-slate-600">
            A <span className="font-bold text-slate-900">Full Stack Developer</span> specialized in building robust web applications.
          </p>
          <div className="flex gap-4 justify-center md:justify-start">
            <button className="bg-slate-900 text-white px-8 py-3 rounded-xl font-bold flex items-center gap-2 hover:bg-blue-600 transition-all shadow-lg shadow-slate-200">
              Download CV <LuDownload />
            </button>
            <div className="flex gap-2">
              <a
                href="https://github.com/aungphyokhant2004"
                className="p-3 border rounded-xl hover:bg-gray-50 text-slate-600 hover:text-blue-600 transition-colors">
                <LuGithub size={24} />
              </a>
              <a
                href="https://linkedin.com/in/aungphyokhant"
                className="p-3 border rounded-xl hover:bg-gray-50 text-slate-600 hover:text-blue-600 transition-colors">
                <LuLinkedin size={24} />
              </a>
            </div>
          </div>
        </div>

        <div className="md:w-1/2 mt-12 md:mt-0 flex justify-center">
          <div className="relative">
            <div className="absolute -inset-4 bg-blue-100 rounded-full blur-2xl opacity-70"></div>
            <img
              src={myPhoto}
              className="w-50 h-50 md:w-80 md:h-80 object-cover rounded-4xl shadow-2xl relative z-10 border-4 border-white"
              alt="Aung Phyo Khant"
            />
          </div>
        </div>
      </div>

      {/* --- Categorized Tech Stack --- */}
      <div className="container mx-auto px-6 py-16">
        <div className="text-center mb-12">
          <h3 className="text-slate-400 font-bold uppercase tracking-[0.2em] mb-2">Technical Skills</h3>
          <h2 className="text-3xl font-black text-slate-900">My Tech Stack</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map((category) => (
            <div
              key={category.title}
              className="p-6 rounded-3xl border border-gray-100 bg-gray-50/50 hover:bg-white hover:shadow-xl hover:shadow-blue-50 transition-all duration-300">
              <h4 className="text-lg font-bold text-slate-800 mb-6 border-b pb-2 border-blue-100">{category.title}</h4>
              <div className="flex flex-wrap gap-6">
                {category.skills.map((skill) => (
                  <div key={skill.name} className="flex flex-col items-center group">
                    <div className="p-3 rounded-2xl bg-white shadow-sm border border-gray-50 group-hover:scale-110 transition-transform">
                      <skill.icon className={`text-3xl ${skill.color}`} />
                    </div>
                    <span className="text-[10px] mt-2 font-bold uppercase text-slate-500 tracking-wider">{skill.name}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Hero;
