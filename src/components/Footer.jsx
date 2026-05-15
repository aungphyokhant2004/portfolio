import { Link } from "react-router-dom";
import { LuGithub, LuLinkedin, LuMail, LuFacebook, LuHeart } from "react-icons/lu";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-900 text-white pt-16 pb-8">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* Logo & About */}
          <div className="space-y-4">
            <h2 className="text-2xl font-black tracking-tighter">
              MY<span className="text-blue-500">PORTFOLIO</span>
            </h2>
            <p className="text-slate-400 max-w-xs">
              Aung Phyo Khant — A full-stack developer dedicated to building high-quality web and mobile solutions.
            </p>
            <div className="flex gap-4 pt-2">
              <a href="https://github.com/aungphyoekhant" className="hover:text-blue-500 transition-colors">
                <LuGithub size={20} />
              </a>
              <a href="https://linkedin.com/in/aungphyokhant" className="hover:text-blue-500 transition-colors">
                <LuLinkedin size={20} />
              </a>
              <a href="https://facebook.com/255982apk" className="hover:text-blue-500 transition-colors">
                <LuFacebook size={20} />
              </a>
              <a
                href="https://mail.google.com/mail/u/0/?fs=1&tf=cm&source=mailto&to=aungphyokhant.official@gmail.com"
                className="hover:text-blue-500 transition-colors">
                <LuMail size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold mb-6">Quick Links</h3>
            <ul className="space-y-4 text-slate-400">
              <li>
                <Link to="/" className="hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-white transition-colors">
                  About Me
                </Link>
              </li>
              <li>
                <Link to="/project" className="hover:text-white transition-colors">
                  Projects
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-white transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-bold mb-6">Get In Touch</h3>
            <ul className="space-y-4 text-slate-400">
              <li>Yangon, Myanmar</li>
              <li>+959 982 835 051</li>
              <li className="break-all text-blue-400">aungphyokhant.official@gmail.com</li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-slate-500">
          <p>© {currentYear} Aung Phyo Khant. All rights reserved.</p>
          <p className="flex items-center gap-1">
            Built with <LuHeart className="text-red-500 fill-red-500" size={14} /> and React
          </p>
        </div>
      </div>
    </footer>
  );
}
