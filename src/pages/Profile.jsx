import { SiReact, SiNodedotjs, SiJavascript, SiTailwindcss, SiPrisma, SiMysql, SiFigma } from "react-icons/si";
import { HiOutlineCode, HiOutlineBadgeCheck, HiOutlineSparkles } from "react-icons/hi";
import myPhoto from "../assets/dew adelion.jpg";

export default function Profile() {
  const stats = [
    { label: "Experience", value: "2+ Years", icon: HiOutlineBadgeCheck },
    { label: "Projects", value: "15+ Completed", icon: HiOutlineCode },
    { label: "Tech Stack", value: "Full Stack", icon: HiOutlineSparkles },
  ];

  const skills = [
    { name: "React (Vite)", icon: SiReact, color: "text-blue-400" },
    { name: "Node.js", icon: SiNodedotjs, color: "text-green-500" },
    { name: "JavaScript", icon: SiJavascript, color: "text-yellow-400" },
    { name: "Prisma", icon: SiPrisma, color: "text-slate-700" },
    { name: "MySQL", icon: SiMysql, color: "text-blue-600" },
    { name: "Tailwind", icon: SiTailwindcss, color: "text-sky-400" },
  ];

  return (
    <section className="pt-20 pb-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-12 gap-8">
            {/* Left Column: Avatar & Quick Stats (4 Columns) */}
            <div className="lg:col-span-4 space-y-6">
              <div className="bg-slate-50 p-8 rounded-[3rem] text-center border border-slate-100">
                <div className="relative inline-block mb-6">
                  <img src={myPhoto} alt="Aung Phyo Khant" className="w-32 h-32 rounded-full object-cover border-4 border-white shadow-lg mx-auto" />
                  <div className="absolute bottom-0 right-0 w-8 h-8 bg-green-500 border-4 border-white rounded-full"></div>
                </div>
                <h1 className="text-2xl font-black text-slate-900">Aung Phyo Khant</h1>
                <p className="text-blue-600 font-bold text-sm uppercase tracking-widest mt-1">Full Stack Developer</p>

                <div className="flex justify-center gap-4 mt-6">
                  <button className="px-6 py-2 bg-slate-900 text-white rounded-xl font-bold text-xs hover:bg-blue-600 transition-all">
                    Download CV
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4">
                {stats.map((stat, idx) => (
                  <div key={idx} className="flex items-center gap-4 p-5 bg-white border border-slate-100 rounded-2xl shadow-sm">
                    <div className="p-3 bg-blue-50 rounded-xl text-blue-600">
                      <stat.icon size={20} />
                    </div>
                    <div>
                      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{stat.label}</p>
                      <p className="text-slate-900 font-black">{stat.value}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Column: Bio & Skills (8 Columns) */}
            <div className="lg:col-span-8 space-y-6">
              <div className="bg-white p-8 md:p-12 rounded-[3rem] border border-slate-100 shadow-sm h-full">
                <div className="mb-10">
                  <h2 className="text-blue-600 font-bold uppercase text-xs tracking-widest mb-4">Professional Profile</h2>
                  <p className="text-slate-600 text-lg leading-relaxed mb-6">
                    I am a highly motivated **Full Stack Developer** based in Yangon, with a background in **Mathematics**. I specialize in building
                    scalable web applications using the MERN stack and modern database technologies.
                  </p>
                  <p className="text-slate-600 leading-relaxed">
                    With a sharp focus on logic and clean architecture, I enjoy solving complex problems and turning ideas into functional,
                    user-friendly digital products. My goal is to create impactful software that makes a difference.
                  </p>
                </div>

                <div>
                  <h3 className="text-slate-900 font-black text-xl mb-6">Technical Arsenal</h3>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                    {skills.map((skill, idx) => (
                      <div
                        key={idx}
                        className="flex items-center gap-3 p-4 bg-slate-50 rounded-2xl border border-transparent hover:border-blue-100 hover:bg-white hover:shadow-md transition-all group">
                        <skill.icon className={`text-xl ${skill.color} group-hover:scale-110 transition-transform`} />
                        <span className="font-bold text-slate-700 text-sm">{skill.name}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-12 pt-8 border-t border-slate-100 flex flex-wrap gap-10">
                  <div>
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Email</p>
                    <p className="text-slate-900 font-bold">aungphyokhant.official@gmail.com</p>
                  </div>
                  <div>
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Language</p>
                    <p className="text-slate-900 font-bold">Burmese, English</p>
                  </div>
                  <div>
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Location</p>
                    <p className="text-slate-900 font-bold">Yangon, Myanmar</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
