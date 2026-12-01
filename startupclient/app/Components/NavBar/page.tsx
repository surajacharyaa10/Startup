"use client";
import { useState, useEffect } from "react";
import {
  FiMenu,
  FiX,
  FiChevronDown,
  FiCalendar,
  FiCode,
  FiSmartphone,
  FiCloud,
  FiCpu,
  FiLayout,
  FiTrendingUp,
  FiArrowRight,
  FiUsers,
  FiTarget,
  FiAward,
  FiPackage,
  FiTool,
  FiArchive,
  FiClock,
  FiHeart,
  FiDollarSign,
  FiGithub,
} from "react-icons/fi";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const dropdownVariants = {
    hidden: { opacity: 0, y: 10, scale: 0.98 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { type: "spring", stiffness: 320, damping: 24 } as const,
    },
    exit: {
      opacity: 0,
      y: 8,
      scale: 0.98,
      transition: { duration: 0.16 },
    },
  };

  const getParentHref = (key: string) => {
    switch (key) {
      case "services":
        return "/services";
      case "about":
        return "/mission-vision";
      case "projects":
        return "/projects/graduated";
      case "events":
        return "/events/upcoming";
      case "involved":
        return "/careers";
      case "resources":
        return "/docs";
      default:
        return "/";
    }
  };

  const menuItems = {
    services: [
      { name: "Web Development", desc: "Scalable web apps", icon: <FiCode />, href: "/services/web" },
      { name: "Mobile Apps", desc: "iOS & Android", icon: <FiSmartphone />, href: "/services/mobile" },
      { name: "Cloud & DevOps", desc: "Infrastructure", icon: <FiCloud />, href: "/services/cloud" },
      { name: "AI & ML", desc: "Intelligent solutions", icon: <FiCpu />, href: "/services/ai" },
      { name: "Product Design", desc: "UI/UX Design", icon: <FiLayout />, href: "/services/design" },
      { name: "Consulting", desc: "Strategic advice", icon: <FiTrendingUp />, href: "/services/consulting" },
    ],
    about: [
      { name: "Contributors", desc: "The team behind magic", icon: <FiUsers />, href: "/Contributors" },
      { name: "Mission & Vision", desc: "Our goals", icon: <FiTarget />, href: "/mission-vision" },
      { name: "Our Team", desc: "Meet the experts", icon: <FiUsers />, href: "/team" },
    ],
    projects: [
      { name: "Graduated", desc: "Production-ready", icon: <FiAward />, href: "/projects/graduated" },
      { name: "Incubating", desc: "Growing projects", icon: <FiPackage />, href: "/projects/incubating" },
      { name: "Sandbox", desc: "Experimental", icon: <FiTool />, href: "/projects/sandbox" },
      { name: "Archived", desc: "Past projects", icon: <FiArchive />, href: "/projects/archived" },
    ],
    events: [
      { name: "Upcoming Events", desc: "Don't miss out", icon: <FiCalendar />, href: "/events/upcoming" },
      { name: "Past Events", desc: "Our history", icon: <FiClock />, href: "/events/past" },
    ],
    involved: [
      { name: "Volunteer", desc: "Join our program", icon: <FiHeart />, href: "/volunteer" },
      { name: "Careers", desc: "Work with us", icon: <FiDollarSign />, href: "/careers" },
      { name: "Contribute", desc: "Open source", icon: <FiGithub />, href: "/contribute" },
    ],
    resources: [
      { name: "Case Studies", desc: "Success stories", icon: <FiTrendingUp />, href: "/case-studies" },
      { name: "Documentation", desc: "Tech guides", icon: <FiArchive />, href: "/docs" },
      { name: "Sponsorship", desc: "Support us", icon: <FiDollarSign />, href: "/sponsor" },
    ],
  };

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 px-4 ${isScrolled ? "pt-3" : "pt-5"}`}>
      <div
        className={`mx-auto max-w-[1200px] transition-all duration-300 rounded-[100px] ${
          isScrolled
            ? "bg-[#26253b]/95 backdrop-blur-xl py-2.5 px-6 shadow-[0_10px_15px_rgba(0,0,0,0.22),inset_0_0.5px_0_rgba(247,247,255,0.16)]"
            : "bg-transparent py-3 px-4"
        }`}
      >
        <div className="flex items-center justify-between gap-4">
          {/* Logo Section */}
          <Link href="/" className="flex items-center gap-3 group outline-none shrink-0">
            <div className="flex items-center justify-center rounded-[100px] bg-[#f7f7ff] px-4 py-1.5 transition-transform duration-300 group-hover:scale-[1.03] shadow-[0_4px_12px_rgba(0,0,0,0.2)]">
              <Image
                src="/assets/logo_eagle.png"
                alt="Eagle Infotech Logo"
                width={480}
                height={160}
                className="h-9 sm:h-11 w-auto object-contain"
                priority
              />
            </div>
            <span className="sr-only">Eagle Infotech</span>
          </Link>

          {/* Desktop Center Navigation */}
          <div className="hidden lg:flex items-center gap-1">
            <Link
              href="/"
              className="px-3.5 py-2 text-[14px] font-medium tracking-[-0.01em] text-[#8e8da0] hover:text-white transition-colors"
            >
              Home
            </Link>

            {Object.entries(menuItems).map(([key, items]) => (
              <div
                key={key}
                className="relative"
                onMouseEnter={() => setActiveDropdown(key)}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                <button
                  type="button"
                  className={`flex items-center gap-1 px-3.5 py-2 text-[14px] font-medium tracking-[-0.01em] transition-colors ${
                    activeDropdown === key ? "text-white" : "text-[#8e8da0] hover:text-white"
                  }`}
                >
                  <span className="capitalize">{key}</span>
                  <FiChevronDown
                    className={`w-3.5 h-3.5 transition-transform duration-200 ${
                      activeDropdown === key ? "rotate-180 text-[#ff4a36]" : ""
                    }`}
                  />
                </button>

                <AnimatePresence>
                  {activeDropdown === key && (
                    <motion.div
                      variants={dropdownVariants}
                      initial="hidden"
                      animate="visible"
                      exit="exit"
                      className="absolute top-full left-1/2 -translate-x-1/2 pt-3 w-[320px] z-50"
                    >
                      <div className="rounded-[20px] bg-[#26253b] p-3 shadow-[0_14px_30px_rgba(0,0,0,0.35),inset_0_0.5px_0_rgba(247,247,255,0.12)]">
                        <div className="grid gap-1">
                          {items.map((item) => (
                            <Link
                              key={item.name}
                              href={item.href}
                              onClick={() => setActiveDropdown(null)}
                              className="group relative flex items-center gap-3.5 p-3 rounded-[14px] transition-colors hover:bg-[#181824]/80"
                            >
                              <span className="absolute left-0 top-3 bottom-3 w-[2px] rounded-full bg-[#ff4a36] opacity-0 group-hover:opacity-100 transition-opacity" />
                              <div className="w-9 h-9 rounded-[10px] bg-[#181824] text-[#8e8da0] group-hover:text-white flex items-center justify-center shrink-0 transition-colors">
                                {item.icon}
                              </div>
                              <div className="flex-1 min-w-0">
                                <div className="text-[14px] font-medium text-white tracking-[-0.01em] truncate">
                                  {item.name}
                                </div>
                                <div className="text-[12px] text-[#696f81] group-hover:text-[#8e8da0] tracking-[-0.01em] truncate transition-colors">
                                  {item.desc}
                                </div>
                              </div>
                            </Link>
                          ))}
                        </div>
                        <div className="mt-2 pt-2 border-t border-[#181824]">
                          <Link
                            href={getParentHref(key)}
                            onClick={() => setActiveDropdown(null)}
                            className="flex items-center justify-between px-3 py-2 rounded-[12px] text-[13px] font-medium text-[#8e8da0] hover:text-white hover:bg-[#181824]/60 transition-colors group"
                          >
                            <span className="capitalize">Explore {key}</span>
                            <FiArrowRight className="w-4 h-4 text-[#ff4a36] group-hover:translate-x-1 transition-transform" />
                          </Link>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}

            <Link
              href="/blogs"
              className="px-3.5 py-2 text-[14px] font-medium tracking-[-0.01em] text-[#8e8da0] hover:text-white transition-colors"
            >
              Blog
            </Link>
          </div>

          {/* Right Auth / Actions */}
          <div className="flex items-center gap-3 shrink-0">
            <Link
              href="/contact"
              className="hidden md:inline-flex px-4 py-2 text-[14px] font-medium tracking-[-0.01em] text-white hover:text-[#c4c4c8] transition-colors"
            >
              Contact
            </Link>

            <Link href="/book-meeting" className="hidden sm:inline-flex outline-none">
              <motion.span
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="inline-flex items-center justify-center rounded-[100px] bg-[#ff4a36] px-5 py-2.5 text-[14px] font-medium tracking-[-0.01em] text-white transition-opacity hover:opacity-90"
              >
                Book Meeting
              </motion.span>
            </Link>

            <button
              type="button"
              onClick={() => setIsOpen(!isOpen)}
              aria-label="Toggle Menu"
              className="lg:hidden p-2.5 rounded-[100px] bg-[#26253b] text-white hover:text-[#c4c4c8] transition-colors"
            >
              {isOpen ? <FiX className="w-5 h-5" /> : <FiMenu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.98 }}
            transition={{ type: "spring", stiffness: 320, damping: 26 }}
            className="lg:hidden mx-auto max-w-[1200px] mt-3 rounded-[20px] bg-[#26253b] p-5 shadow-[0_16px_40px_rgba(0,0,0,0.4)]"
          >
            <div className="space-y-6 max-h-[75vh] overflow-y-auto custom-scrollbar pr-1">
              <Link
                href="/"
                onClick={() => setIsOpen(false)}
                className="block px-3 py-2 text-[15px] font-medium text-white rounded-[12px] hover:bg-[#181824]/60"
              >
                Home
              </Link>

              {Object.entries(menuItems).map(([key, items]) => (
                <div key={key} className="space-y-2">
                  <div className="flex items-center justify-between px-3">
                    <h3 className="text-[12px] uppercase font-medium tracking-[0.06em] text-[#8e8da0]">
                      {key}
                    </h3>
                    <Link
                      href={getParentHref(key)}
                      onClick={() => setIsOpen(false)}
                      className="text-[12px] font-medium text-[#ff4a36] flex items-center gap-1"
                    >
                      View all <FiArrowRight className="w-3 h-3" />
                    </Link>
                  </div>
                  <div className="grid gap-1">
                    {items.map((item) => (
                      <Link
                        key={item.name}
                        href={item.href}
                        onClick={() => setIsOpen(false)}
                        className="flex items-center gap-3 p-3 rounded-[14px] text-[#8e8da0] hover:text-white hover:bg-[#181824]/70 transition-colors"
                      >
                        <div className="w-8 h-8 rounded-[10px] bg-[#181824] flex items-center justify-center text-white shrink-0">
                          {item.icon}
                        </div>
                        <span className="text-[14px] font-medium">{item.name}</span>
                      </Link>
                    ))}
                  </div>
                </div>
              ))}

              <div className="pt-4 border-t border-[#181824] space-y-3">
                <div className="grid grid-cols-2 gap-3">
                  <Link
                    href="/blogs"
                    onClick={() => setIsOpen(false)}
                    className="flex items-center justify-center py-3 rounded-[100px] bg-[#181824] text-[14px] font-medium text-white"
                  >
                    Blog
                  </Link>
                  <Link
                    href="/contact"
                    onClick={() => setIsOpen(false)}
                    className="flex items-center justify-center py-3 rounded-[100px] bg-[#181824] text-[14px] font-medium text-white"
                  >
                    Contact
                  </Link>
                </div>
                <Link href="/book-meeting" onClick={() => setIsOpen(false)} className="block">
                  <button className="w-full py-3.5 rounded-[100px] bg-[#ff4a36] text-[15px] font-medium text-white">
                    Book Meeting
                  </button>
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
