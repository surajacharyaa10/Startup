"use client";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  FiMail,
  FiPhone,
  FiMapPin,
  FiSend,
  FiMessageSquare,
} from "react-icons/fi";
import { contactApi, ContactData } from "@/app/api/contact";
import { getSocialIcon } from "../Components/shared/socialUtils";

export default function Contact() {
  const [contact, setContact] = useState<ContactData | null>(null);

  useEffect(() => {
    const fetchContactData = async () => {
      try {
        const data = await contactApi.getContact();
        if (data) {
          setContact(data);
        }
      } catch (e) {
        console.error("Error fetching contact:", e);
      }
    };
    fetchContactData();
  }, []);

  return (
    <section className="min-h-screen bg-[#181824] pt-36 pb-20">
      <div className="max-w-[1200px] mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center max-w-[780px] mx-auto mb-16"
        >
          <span className="pill-tag inline-block mb-5">Contact</span>
          <h1 className="font-display text-[44px] sm:text-[64px] lg:text-[74px] font-semibold leading-[0.98] tracking-[-0.02em] text-white mb-5">
            Get In <span className="text-[#ff4a36]">Touch</span>
          </h1>
          <p className="text-[#8e8da0] text-[16px] md:text-[18px] leading-[1.45]">
            Have a question or want to work together? We&apos;d love to hear from
            you.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 items-start">
          <motion.div
            initial={{ opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-[#26253b] rounded-[20px] p-8 md:p-10 space-y-6"
          >
            <div className="flex items-start gap-4">
              <div className="w-11 h-11 bg-[#181824] rounded-[12px] flex items-center justify-center shrink-0">
                <FiMail className="w-5 h-5 text-[#ff4a36]" />
              </div>
              <div>
                <h3 className="font-display text-[18px] text-white font-semibold mb-1">
                  Email
                </h3>
                <p className="text-[#8e8da0] text-[15px]">
                  {contact?.email || "Loading..."}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-11 h-11 bg-[#181824] rounded-[12px] flex items-center justify-center shrink-0">
                <FiPhone className="w-5 h-5 text-[#ff4a36]" />
              </div>
              <div>
                <h3 className="font-display text-[18px] text-white font-semibold mb-1">
                  Phone
                </h3>
                <p className="text-[#8e8da0] text-[15px]">
                  {contact?.phone || "Loading..."}
                </p>
              </div>
            </div>

            {contact?.whatsapp && (
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 bg-[#181824] rounded-[12px] flex items-center justify-center shrink-0">
                  <FiMessageSquare className="w-5 h-5 text-[#ff4a36]" />
                </div>
                <div>
                  <h3 className="font-display text-[18px] text-white font-semibold mb-1">
                    WhatsApp
                  </h3>
                  <a
                    href={`https://wa.me/${contact.whatsapp.replace(/\D/g, "")}`}
                    className="text-[#8e8da0] hover:text-white transition-colors text-[15px]"
                  >
                    {contact.whatsapp}
                  </a>
                </div>
              </div>
            )}

            <div className="flex items-start gap-4">
              <div className="w-11 h-11 bg-[#181824] rounded-[12px] flex items-center justify-center shrink-0">
                <FiMapPin className="w-5 h-5 text-[#ff4a36]" />
              </div>
              <div>
                <h3 className="font-display text-[18px] text-white font-semibold mb-1">
                  Address
                </h3>
                <p className="text-[#8e8da0] text-[15px] whitespace-pre-line">
                  {contact?.address || "Loading..."}
                </p>
              </div>
            </div>

            {contact?.socials && contact.socials.length > 0 && (
              <div className="pt-6 border-t border-[#181824]">
                <h3 className="font-display text-[16px] text-white font-semibold mb-4">
                  Connect With Us
                </h3>
                <div className="flex flex-wrap gap-3">
                  {contact.socials.map((social) => {
                    const Icon = getSocialIcon(social.platform);
                    const href = social.platform.toLowerCase().includes("email")
                      ? `mailto:${social.url}`
                      : social.url;

                    return (
                      <a
                        key={social._id}
                        href={href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-10 h-10 bg-[#181824] rounded-[100px] flex items-center justify-center text-[#8e8da0] hover:text-white transition-colors"
                        title={social.platform}
                      >
                        <Icon className="w-4 h-4" />
                      </a>
                    );
                  })}
                </div>
              </div>
            )}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-[#26253b] rounded-[20px] p-8 md:p-10"
          >
            <form className="space-y-5">
              <div>
                <label className="block text-white text-[14px] font-medium mb-2">
                  Name
                </label>
                <input
                  type="text"
                  className="w-full px-4 py-3 bg-[#181824] rounded-[8px] text-white text-[14px] placeholder-[#696f81] focus:outline-none focus:ring-1 focus:ring-[#ff4a36]"
                  placeholder="Your name"
                />
              </div>
              <div>
                <label className="block text-white text-[14px] font-medium mb-2">
                  Email
                </label>
                <input
                  type="email"
                  className="w-full px-4 py-3 bg-[#181824] rounded-[8px] text-white text-[14px] placeholder-[#696f81] focus:outline-none focus:ring-1 focus:ring-[#ff4a36]"
                  placeholder="your@email.com"
                />
              </div>
              <div>
                <label className="block text-white text-[14px] font-medium mb-2">
                  Message
                </label>
                <textarea
                  rows={5}
                  className="w-full px-4 py-3 bg-[#181824] rounded-[8px] text-white text-[14px] placeholder-[#696f81] focus:outline-none focus:ring-1 focus:ring-[#ff4a36]"
                  placeholder="Your message..."
                />
              </div>
              <button
                type="submit"
                className="w-full px-6 py-3.5 bg-[#ff4a36] hover:opacity-90 rounded-[100px] text-[15px] font-medium text-white transition-opacity flex items-center justify-center gap-2"
              >
                <span>Send Message</span>
                <FiSend className="w-4 h-4" />
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
