"use client";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { FiMapPin, FiPhone, FiMail } from "react-icons/fi";
import { contactApi } from "@/lib/api/contact";
import { ContactInfo } from "@/lib/types/contact";
import { getSocialIcon } from "../shared/socialUtils";

export default function Footer() {
  const [contact, setContact] = useState<ContactInfo | null>(null);

  useEffect(() => {
    const fetchContactData = async () => {
      const response = await contactApi.getContact();
      if (response.success && response.data) {
        setContact(response.data);
      }
    };
    fetchContactData();
  }, []);

  const footerLinks = {
    Company: [
      { name: "About Us", href: "/mission-vision" },
      { name: "Our Team", href: "/team" },
      { name: "Careers", href: "/careers" },
      { name: "Contact", href: "/contact" },
    ],
    Services: [
      { name: "Web Development", href: "/services/web" },
      { name: "Mobile Apps", href: "/services/mobile" },
      { name: "Cloud Solutions", href: "/services/cloud" },
      { name: "Consulting", href: "/services/consulting" },
      { name: "AI Solutions", href: "/services/ai" },
      { name: "Design", href: "/services/design" },
    ],
    Resources: [
      { name: "Blog", href: "/blogs" },
      { name: "Case Studies", href: "/case-studies" },
      { name: "Documentation", href: "/docs" },
      { name: "Book Meeting", href: "/book-meeting" },
    ],
    Legal: [
      { name: "Privacy Policy", href: "/privacy" },
      { name: "Terms of Service", href: "/terms" },
      { name: "Cookie Policy", href: "/cookies" },
      { name: "GDPR", href: "/gdpr" },
    ],
  };

  return (
    <footer className="bg-[#000000] text-[#8e8da0]">
      <div className="max-w-[1200px] mx-auto px-6 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-10 mb-16">
          {/* Brand Section */}
          <div className="lg:col-span-2">
            <Link
              href="/"
              className="inline-flex items-center justify-center rounded-[100px] bg-[#f7f7ff] px-4 py-1.5 mb-5 transition-transform duration-300 hover:scale-[1.03]"
            >
              <Image
                src="/assets/logo_eagle.png"
                alt="Eagle Infotech Logo"
                width={480}
                height={160}
                className="h-9 sm:h-10 w-auto object-contain"
              />
            </Link>
            <p className="text-[15px] leading-[1.45] text-[#696f81] mb-6 max-w-sm">
              Transforming ideas into innovative digital solutions. Building the
              future, one project at a time.
            </p>
            <div className="flex gap-3 flex-wrap">
              {contact?.socials?.map((social, index) => {
                const Icon = getSocialIcon(social.platform);
                return (
                  <motion.a
                    key={index}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ y: -2 }}
                    className="w-10 h-10 bg-[#26253b] rounded-[100px] flex items-center justify-center text-[#8e8da0] hover:text-white transition-colors"
                    title={social.platform}
                  >
                    <Icon className="w-4 h-4" />
                  </motion.a>
                );
              })}
            </div>
          </div>

          {/* Links Sections */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="text-[14px] font-medium text-white tracking-[-0.01em] mb-4">
                {title}
              </h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="text-[14px] text-[#696f81] hover:text-white transition-colors duration-200 tracking-[-0.01em]"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Contact Info */}
        <div className="border-t border-[#26253b] pt-10 mb-10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="flex items-start gap-3">
              <div className="w-9 h-9 rounded-[100px] bg-[#26253b] flex items-center justify-center shrink-0">
                <FiMapPin className="w-4 h-4 text-[#ff4a36]" />
              </div>
              <div>
                <p className="text-[14px] font-medium text-white mb-0.5">
                  Address
                </p>
                <p className="text-[14px] text-[#696f81]">
                  {contact?.address || "Loading address..."}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="w-9 h-9 rounded-[100px] bg-[#26253b] flex items-center justify-center shrink-0">
                <FiPhone className="w-4 h-4 text-[#ff4a36]" />
              </div>
              <div>
                <p className="text-[14px] font-medium text-white mb-0.5">
                  Phone
                </p>
                <p className="text-[14px] text-[#696f81]">
                  {contact?.phone || "Loading phone..."}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="w-9 h-9 rounded-[100px] bg-[#26253b] flex items-center justify-center shrink-0">
                <FiMail className="w-4 h-4 text-[#ff4a36]" />
              </div>
              <div>
                <p className="text-[14px] font-medium text-white mb-0.5">
                  Email
                </p>
                <p className="text-[14px] text-[#696f81]">
                  {contact?.email || "Loading email..."}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-[#26253b] pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-[#696f81] text-[13px] tracking-[-0.01em]">
            © {new Date().getFullYear()} Eagle Infotech. All rights reserved.
          </p>
          <p className="text-[#535676] text-[12px] tracking-[-0.01em]">
            Crafted for modern digital teams
          </p>
        </div>
      </div>
    </footer>
  );
}
