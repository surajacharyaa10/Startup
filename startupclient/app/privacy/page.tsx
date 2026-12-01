"use client";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { FiShield, FiLock, FiEye, FiDatabase } from "react-icons/fi";
import { contactApi } from "@/lib/api/contact";
import { ContactInfo } from "@/lib/types/contact";

export default function PrivacyPolicy() {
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

  const sections = [
    {
      icon: FiShield,
      title: "Information We Collect",
      content: [
        "Personal identification information (Name, email address, phone number)",
        "Usage data and analytics",
        "Cookies and tracking technologies",
        "Device and browser information",
      ],
    },
    {
      icon: FiLock,
      title: "How We Use Your Information",
      content: [
        "To provide and maintain our services",
        "To notify you about changes to our services",
        "To provide customer support",
        "To gather analysis or valuable information to improve our services",
        "To monitor the usage of our services",
      ],
    },
    {
      icon: FiEye,
      title: "Data Security",
      content: [
        "We implement industry-standard security measures",
        "Regular security audits and updates",
        "Encrypted data transmission (SSL/TLS)",
        "Secure data storage with access controls",
        "Employee training on data protection",
      ],
    },
    {
      icon: FiDatabase,
      title: "Your Rights",
      content: [
        "Access your personal data",
        "Correct inaccurate data",
        "Request deletion of your data",
        "Object to processing of your data",
        "Data portability",
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-[#181824] text-[#8e8da0] pt-36 pb-20">
      <div className="max-w-[900px] mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-14"
        >
          <span className="pill-tag inline-block mb-5">Legal</span>
          <h1 className="font-display text-[44px] sm:text-[56px] font-semibold mb-4 text-white tracking-[-0.02em]">
            Privacy <span className="text-[#ff4a36]">Policy</span>
          </h1>
          <p className="text-[#8e8da0] text-[15px]">
            Last updated: {new Date().toLocaleDateString()}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.08 }}
          className="mb-8 p-7 bg-[#26253b] rounded-[20px]"
        >
          <p className="text-[#c4c4c8] text-[15px] leading-[1.6]">
            At Eagle Infotech, we take your privacy seriously. This Privacy
            Policy explains how we collect, use, disclose, and safeguard your
            information when you visit our website or use our services. Please
            read this privacy policy carefully. If you do not agree with the
            terms of this privacy policy, please do not access the site.
          </p>
        </motion.div>

        <div className="space-y-5">
          {sections.map((section, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 + index * 0.06 }}
              className="p-7 bg-[#26253b] rounded-[20px]"
            >
              <div className="flex items-center gap-4 mb-4">
                <div className="w-11 h-11 bg-[#181824] rounded-[12px] flex items-center justify-center shrink-0">
                  <section.icon className="w-5 h-5 text-[#ff4a36]" />
                </div>
                <h2 className="font-display text-[22px] font-semibold text-white">
                  {section.title}
                </h2>
              </div>
              <ul className="space-y-2 ml-15">
                {section.content.map((item, i) => (
                  <li
                    key={i}
                    className="text-[#8e8da0] text-[15px] flex items-start gap-2.5"
                  >
                    <span className="text-[#ff4a36] mt-0.5">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mt-8 p-7 bg-[#26253b] rounded-[20px]"
        >
          <h2 className="font-display text-[22px] font-semibold text-white mb-3">
            Contact Us
          </h2>
          <p className="text-[#8e8da0] text-[15px]">
            If you have any questions about this Privacy Policy, please contact
            us at:
          </p>
          <p className="text-[#ff4a36] text-[15px] font-medium mt-2">
            {contact?.email || "Loading..."}
          </p>
        </motion.div>
      </div>
    </div>
  );
}
