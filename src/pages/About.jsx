import { SiJavascript, SiReact, SiNodedotjs, SiHtml5, SiReadthedocs, SiGoogleclassroom, SiGithub, SiTarget, SiCheckmarx } from "react-icons/si";
import { FaLinkedin, FaAward } from "react-icons/fa";

import myPhoto from "../assets/dew adelion.jpg";
import ct1 from "../assets/ct1.png"; // သင်တန်းဆင်း certificate 1
import ct2 from "../assets/ct2.png"; // သင်တန်းဆင်း certificate 2

export default function About() {
  const experiences = [
    {
      company: "Sein Gay Har Shopping Mall",
      role: "Sales Assistant",
      desc: "Handled retail operations and provided high-quality customer service in a high-traffic environment.",
    },
    {
      company: "JJ Express",
      role: "Manual Accountant",
      desc: "Managed daily ledgers and financial records for logistics and transportation services.",
    },
    {
      company: "One One Ice Cream Factory",
      role: "Manual Accountant",
      desc: "Supervised daily production records, raw material inventory, and calculated worker payroll with high precision.",
    },
  ];

  const education = [
    {
      institution: "Basic Education High School",
      degree: "High School Diploma",
      desc: "Graduated with a strong foundation in academic studies.",
    },
    {
      institution: "Fairway Technology",
      degree: "Professional Web Developer Certification",
      desc: "Completed intensive full-stack training under Teacher Ei Maung, focusing on modern web standards.",
    },
  ];

  return (
    <section className="pt-32 pb-20 bg-gray-50/50">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center lg:items-start gap-12">
          {/* Left Side: Profile Image */}
          <div className="w-64 md:w-80 lg:w-96 flex-shrink-0">
            <div className="relative">
              <img
                src={myPhoto}
                alt="Aung Phyo Khant"
                className="w-full aspect-[4/5] object-cover rounded-3xl shadow-xl grayscale hover:grayscale-0 transition-all duration-500"
              />
              <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-blue-600/10 rounded-full blur-2xl -z-10"></div>
            </div>
          </div>

          {/* Right Side: Content */}
          <div className="flex-1 space-y-12">
            <div className="space-y-4">
              <h2 className="text-blue-600 font-bold tracking-widest uppercase text-xs">Biography</h2>
              <h1 className="text-4xl font-black text-slate-900 leading-tight">Aung Phyo Khant</h1>
              <p className="text-slate-600 leading-relaxed text-lg">
                I am a professional **Full Stack Developer** with a background in meticulous data management. My experience as a manual accountant
                taught me the importance of precision.
              </p>
            </div>

            {/* Education & Experience Grid */}
            <div className="grid md:grid-cols-2 gap-8">
              <div className="space-y-6">
                <h3 className="text-xl font-bold text-slate-900 flex items-center gap-2">
                  <SiGoogleclassroom className="text-blue-600" /> Education
                </h3>
                {education.map((edu, idx) => (
                  <div key={idx} className="border-l-2 border-blue-100 pl-4 py-1">
                    <h4 className="font-bold text-slate-800">{edu.institution}</h4>
                    <p className="text-blue-600 text-sm font-medium">{edu.degree}</p>
                    <p className="text-slate-500 text-xs mt-1">{edu.desc}</p>
                  </div>
                ))}
              </div>

              <div className="space-y-6">
                <h3 className="text-xl font-bold text-slate-900 flex items-center gap-2">
                  <SiReadthedocs className="text-blue-600" /> Experience
                </h3>
                {experiences.map((exp, idx) => (
                  <div key={idx} className="border-l-2 border-gray-200 pl-4 py-1">
                    <h4 className="font-bold text-slate-800">{exp.company}</h4>
                    <p className="text-blue-600 text-sm font-medium">{exp.role}</p>
                    <p className="text-slate-500 text-xs mt-1">{exp.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* --- Certificates Section (Added This) --- */}
            <div className="space-y-6">
              <h3 className="text-xl font-bold text-slate-900 flex items-center gap-2">
                <FaAward className="text-blue-600" /> Fairway Technology Certificates
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="group overflow-hidden rounded-2xl border border-slate-200 bg-white p-2 shadow-sm transition-all hover:shadow-md">
                  <img
                    src={ct1}
                    alt="Certificate 1"
                    className="w-full h-100 object-cover rounded-xl transition-transform duration-500 group-hover:scale-105"
                  />
                  <p className="p-3 text-center text-xs font-bold text-slate-700 uppercase tracking-tighter">
                    Professional Web Developer Certificate
                  </p>
                </div>
                <div className="group overflow-hidden rounded-2xl border border-slate-200 bg-white p-2 shadow-sm transition-all hover:shadow-md">
                  <img
                    src={ct2}
                    alt="Certificate 2"
                    className="w-full h-100 object-cover rounded-xl transition-transform duration-500 group-hover:scale-105"
                  />
                  <p className="p-3 text-center text-xs font-bold text-slate-700 uppercase tracking-tighter">Web Foundation Certificate</p>
                </div>
              </div>
            </div>

            {/* Core Values */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { text: "Logic-Driven", icon: SiTarget },
                { text: "Documentation", icon: SiReadthedocs },
                { text: "Problem Solving", icon: SiJavascript },
                { text: "Clean Code", icon: SiCheckmarx },
              ].map((item, idx) => (
                <div key={idx} className="flex flex-col items-center p-4 bg-white rounded-2xl shadow-sm border border-gray-100">
                  <item.icon className="text-blue-600 text-xl mb-2" />
                  <span className="text-slate-700 text-xs font-bold text-center uppercase tracking-tighter">{item.text}</span>
                </div>
              ))}
            </div>

            {/* Social Links */}
            <div className="flex gap-4">
              <a
                href="https://github.com/aungphyokhant2004"
                target="_blank"
                rel="noreferrer"
                className="p-3 bg-white border border-gray-200 text-slate-700 rounded-xl hover:bg-blue-600 hover:text-white transition-all shadow-sm">
                <SiGithub size={18} />
              </a>
              <a
                href="https://linkedin.com/in/aungphyokhant"
                target="_blank"
                rel="noreferrer"
                className="p-3 bg-white border border-gray-200 text-slate-700 rounded-xl hover:bg-blue-600 hover:text-white transition-all shadow-sm">
                <FaLinkedin size={18} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
