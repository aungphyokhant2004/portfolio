import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu, X, Code2, Home, User, Briefcase, Mail, UserCircle } from "lucide-react";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: "Home", path: "/", icon: Home },
    { name: "About", path: "/about", icon: User },
    { name: "Project", path: "/project", icon: Briefcase },
    { name: "Contact", path: "/contact", icon: Mail },
    { name: "Profile", path: "/profile", icon: UserCircle },
  ];

  return (
    <>
      {/* Navbar Container */}
      <nav className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
        <div className="container mx-auto px-6">
          <div className="flex justify-between items-center h-18 py-4">
            {/* Logo Section */}
            <Link to="/" className="flex items-center space-x-2 group">
              <div className="bg-blue-600 p-1.5 rounded-lg group-hover:rotate-12 transition-transform">
                <Code2 className="text-white" size={24} />
              </div>
              <span className="text-xl font-black tracking-tighter text-gray-900 uppercase">
                Aung Phyo <span className="text-blue-600">Khant</span>
              </span>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-1">
              {navLinks.map((link) => (
                <NavLink
                  key={link.name}
                  to={link.path}
                  className={({ isActive }) =>
                    `px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                      isActive ? "bg-blue-50 text-blue-600" : "text-gray-600 hover:bg-gray-50 hover:text-blue-600"
                    }`
                  }>
                  {link.name}
                </NavLink>
              ))}
              <Link
                to="/contact"
                className="ml-4 bg-blue-600 text-white px-5 py-2 rounded-full text-sm font-semibold hover:bg-blue-700 transition-shadow shadow-lg shadow-blue-200">
                Hire Me
              </Link>
            </div>

            {/* Mobile Toggle Button */}
            <button onClick={() => setIsOpen(true)} className="md:hidden p-2 rounded-xl bg-gray-50 text-gray-700 hover:bg-gray-100 transition-colors">
              <Menu size={24} />
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Sidebar Overlay */}
      <div
        className={`fixed inset-0 bg-black/40 z-[60] transition-opacity duration-300 md:hidden ${
          isOpen ? "opacity-100 visible" : "opacity-0 invisible"
        }`}
        onClick={() => setIsOpen(false)}
      />

      {/* Mobile Sidebar Menu */}
      <div
        className={`fixed top-0 right-0 h-full w-[300px] bg-white z-[70] shadow-2xl transform transition-transform duration-500 ease-out md:hidden ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}>
        <div className="flex flex-col h-full p-6">
          {/* Sidebar Header: Icon and Text Logo */}
          <div className="flex justify-between items-center mb-10">
            <div className="flex items-center space-x-2">
              <div className="bg-blue-600 p-1.5 rounded-lg">
                <Code2 className="text-white" size={20} />
              </div>
              <span className="font-black text-gray-900 tracking-tighter">MENU</span>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="p-2 rounded-full hover:bg-gray-100 text-gray-500 transition-transform active:scale-90">
              <X size={24} />
            </button>
          </div>

          {/* Sidebar Links with Icons */}
          <div className="flex flex-col space-y-2">
            {navLinks.map((link) => (
              <NavLink
                key={link.name}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className={({ isActive }) =>
                  `flex items-center gap-4 px-5 py-4 rounded-2xl text-base font-bold transition-all ${
                    isActive ? "bg-blue-600 text-white shadow-lg shadow-blue-200" : "text-gray-600 hover:bg-gray-50 hover:text-blue-600"
                  }`
                }>
                <link.icon size={20} />
                {link.name}
              </NavLink>
            ))}
          </div>

          {/* Sidebar Footer */}
          <div className="mt-auto pt-6 border-t border-gray-100">
            <Link
              to="/contact"
              onClick={() => setIsOpen(false)}
              className="w-full bg-slate-900 text-white py-4 rounded-2xl font-bold flex items-center justify-center gap-2 shadow-xl active:scale-95 transition-transform">
              <Mail size={18} />
              Get in Touch
            </Link>
          </div>
        </div>
      </div>

      {/* Spacing for fixed navbar */}
      <div className="h-20"></div>
    </>
  );
};

export default Navbar;
