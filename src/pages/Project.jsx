import { SiReact, SiNodedotjs, SiPrisma, SiTailwindcss, SiBootstrap, SiMysql, SiExpress } from "react-icons/si";
import { HiOutlineExternalLink, HiOutlineCode } from "react-icons/hi";

export default function Project() {
  const githubBase = "https://github.com/aungphyokhant2004";
  // https://github.com/aungphyokhant2004/baby_shop_backend_and_database_mysql

  const projects = [
    {
      title: "Harlan Restaurant Management",
      category: "Full Stack System",
      desc: "A comprehensive system featuring menu management, real-time reservation notifications, and a powerful admin dashboard.",
      tech: [SiReact, SiNodedotjs, SiPrisma, SiMysql],
      link: `${githubBase}/harlan_food`, // Example sub-link
    },
    {
      title: "Gaming Top-up Shop",
      category: "E-commerce API",
      desc: "Specialized shop for Mobile Legends and PUBG. Integrated with player ID validation APIs and custom payment gateways.",
      tech: [SiReact, SiExpress, SiTailwindcss],
      link: `${githubBase}/gaming-shop`,
    },
    {
      title: "Retail POS System",
      category: "Web Application",
      desc: "A high-performance Point of Sale app with real-time inventory deduction and sales transaction analytics.",
      tech: [SiReact, SiBootstrap, SiMysql],
      link: `${githubBase}/barcodescanner`,
    },
    {
      title: "Baby Shop Backend",
      category: "Backend Architecture",
      desc: "Robust e-commerce backend built with Prisma ORM, focusing on secure product management and user authentication.",
      tech: [SiNodedotjs, SiPrisma, SiMysql],
      link: `${githubBase}/baby_shop_backend_and_database_mysql`,
    },
  ];

  return (
    <section className="pt-32 pb-20 bg-slate-50/50">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="mb-16 text-center lg:text-left">
            <h2 className="text-blue-600 font-bold uppercase text-xs tracking-[0.3em] mb-3">Portfolio</h2>
            <h1 className="text-4xl md:text-5xl font-black text-slate-900 mb-6">Featured Projects</h1>
            <p className="text-slate-600 text-lg max-w-2xl leading-relaxed">
              A collection of digital solutions I've built, ranging from complex management systems to specialized API integrations.
            </p>
          </div>

          {/* Project Grid */}
          <div className="grid md:grid-cols-2 gap-8">
            {projects.map((project, idx) => (
              <div
                key={idx}
                className="group bg-white rounded-[2.5rem] p-8 border border-slate-100 shadow-sm hover:shadow-2xl hover:shadow-blue-500/10 hover:-translate-y-1 transition-all duration-500">
                <div className="flex flex-col h-full">
                  {/* Project Info */}
                  <div className="mb-6">
                    <span className="px-4 py-1.5 bg-blue-50 text-blue-600 rounded-full text-[10px] font-bold uppercase tracking-wider">
                      {project.category}
                    </span>
                    <h3 className="text-2xl font-black text-slate-900 mt-4 mb-3 group-hover:text-blue-600 transition-colors">{project.title}</h3>
                    <p className="text-slate-600 leading-relaxed text-sm">{project.desc}</p>
                  </div>

                  {/* Tech Stack Icons */}
                  <div className="mt-auto pt-6 border-t border-slate-50">
                    <div className="flex items-center justify-between">
                      <div className="flex gap-4">
                        {project.tech.map((Icon, i) => (
                          <Icon key={i} className="text-slate-400 hover:text-blue-600 transition-colors text-xl" />
                        ))}
                      </div>

                      {/* Action Links */}
                      <div className="flex gap-3">
                        <a
                          href={project.link}
                          target="_blank"
                          rel="noreferrer"
                          className="p-3 bg-slate-900 text-white rounded-2xl hover:bg-blue-600 transition-all shadow-md active:scale-90">
                          <HiOutlineCode size={18} />
                        </a>
                        <a
                          href={project.link}
                          target="_blank"
                          rel="noreferrer"
                          className="p-3 bg-slate-50 text-slate-900 rounded-2xl hover:bg-blue-100 transition-all active:scale-90">
                          <HiOutlineExternalLink size={18} />
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Bottom Call to Action */}
          <div className="mt-20 text-center">
            <a
              href={githubBase}
              target="_blank"
              rel="noreferrer"
              className="inline-block p-1 border border-slate-200 rounded-full hover:border-blue-400 transition-colors group">
              <button className="px-8 py-3 bg-white text-slate-900 rounded-full font-bold text-sm group-hover:bg-blue-600 group-hover:text-white transition-all shadow-sm">
                View All on GitHub
              </button>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
