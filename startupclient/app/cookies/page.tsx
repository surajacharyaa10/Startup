"use client";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { FiSettings, FiTarget, FiBarChart, FiCircle } from "react-icons/fi";
import { contactApi } from "@/lib/api/contact";
import { ContactInfo } from "@/lib/types/contact";

export default function CookiePolicy() {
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

  const cookieTypes = [
    {
      icon: FiSettings,
      title: "Essential Cookies",
      description:
        "Required for the website to function properly. Cannot be disabled.",
      examples: ["Session management", "Security features", "Load balancing"],
    },
    {
      icon: FiBarChart,
      title: "Analytics Cookies",
      description: "Help us understand how visitors interact with our website.",
      examples: ["Google Analytics", "Page views", "User behavior tracking"],
    },
    {
      icon: FiTarget,
      title: "Marketing Cookies",
      description:
        "Used to track visitors across websites for advertising purposes.",
      examples: [
        "Ad targeting",
        "Campaign tracking",
        "Social media integration",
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
          <div className="inline-flex p-4 bg-[#26253b] rounded-[20px] mb-6">
            <FiCircle className="w-10 h-10 text-[#ff4a36]" />
          </div>
          <h1 className="font-display text-[44px] sm:text-[56px] font-semibold mb-4 text-white tracking-[-0.02em]">
            Cookie <span className="text-[#ff4a36]">Policy</span>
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
          <h2 className="font-display text-[22px] font-semibold text-white mb-3">
            What Are Cookies?
          </h2>
          <p className="text-[#c4c4c8] text-[15px] leading-[1.6]">
            Cookies are small text files that are placed on your computer or
            mobile device when you visit a website. They are widely used to make
            websites work more efficiently and provide information to the owners
            of the site.
          </p>
        </motion.div>

        <div className="space-y-5 mb-8">
          {cookieTypes.map((type, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 + index * 0.06 }}
              className="p-7 bg-[#26253b] rounded-[20px]"
            >
              <div className="flex items-start gap-4 mb-4">
                <div className="w-11 h-11 bg-[#181824] rounded-[12px] flex items-center justify-center shrink-0">
                  <type.icon className="w-5 h-5 text-[#ff4a36]" />
                </div>
                <div>
                  <h3 className="font-display text-[22px] font-semibold text-white mb-1">
                    {type.title}
                  </h3>
                  <p className="text-[#8e8da0] text-[15px]">{type.description}</p>
                </div>
              </div>
              <div className="ml-15">
                <p className="text-[13px] text-[#696f81] mb-2">Examples:</p>
                <ul className="space-y-1.5">
                  {type.examples.map((example, i) => (
                    <li
                      key={i}
                      className="text-[#c4c4c8] text-[14px] flex items-start gap-2.5"
                    >
                      <span className="text-[#ff4a36]">•</span>
                      <span>{example}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35 }}
          className="p-7 bg-[#26253b] rounded-[20px] mb-8"
        >
          <h2 className="font-display text-[22px] font-semibold text-white mb-3">
            Managing Cookies
          </h2>
          <p className="text-[#8e8da0] text-[15px] leading-[1.6] mb-3">
            You can control and/or delete cookies as you wish. You can delete
            all cookies that are already on your computer and you can set most
            browsers to prevent them from being placed.
          </p>
          <p className="text-[#8e8da0] text-[15px] leading-[1.6]">
            However, if you do this, you may have to manually adjust some
            preferences every time you visit a site and some services and
            functionalities may not work.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="p-7 bg-[#26253b] rounded-[20px]"
        >
          <h2 className="font-display text-[22px] font-semibold text-white mb-3">
            Contact Us
          </h2>
          <p className="text-[#8e8da0] text-[15px]">
            If you have questions about our use of cookies, please contact us
            at:
          </p>
          <p className="text-[#ff4a36] text-[15px] font-medium mt-2">
            {contact?.email || "Loading..."}
          </p>
        </motion.div>
      </div>
    </div>
  );
}
