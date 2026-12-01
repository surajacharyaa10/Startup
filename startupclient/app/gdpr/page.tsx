"use client";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  FiShield,
  FiUser,
  FiLock,
  FiFileText,
  FiTrash2,
  FiDownload,
} from "react-icons/fi";
import { contactApi } from "@/lib/api/contact";
import { ContactInfo } from "@/lib/types/contact";

export default function GDPR() {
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

  const rights = [
    {
      icon: FiUser,
      title: "Right to Access",
      description:
        "You have the right to request copies of your personal data.",
    },
    {
      icon: FiFileText,
      title: "Right to Rectification",
      description:
        "You have the right to request correction of inaccurate or incomplete data.",
    },
    {
      icon: FiTrash2,
      title: "Right to Erasure",
      description:
        "You have the right to request deletion of your personal data.",
    },
    {
      icon: FiLock,
      title: "Right to Restrict Processing",
      description:
        "You have the right to request restriction of processing your data.",
    },
    {
      icon: FiDownload,
      title: "Right to Data Portability",
      description:
        "You have the right to request transfer of your data to another organization.",
    },
    {
      icon: FiShield,
      title: "Right to Object",
      description:
        "You have the right to object to processing of your personal data.",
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
            <FiShield className="w-10 h-10 text-[#ff4a36]" />
          </div>
          <h1 className="font-display text-[44px] sm:text-[56px] font-semibold mb-4 text-white tracking-[-0.02em]">
            GDPR <span className="text-[#ff4a36]">Compliance</span>
          </h1>
          <p className="text-[#8e8da0] text-[15px]">
            General Data Protection Regulation
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.08 }}
          className="mb-10 p-7 bg-[#26253b] rounded-[20px]"
        >
          <h2 className="font-display text-[22px] font-semibold text-white mb-3">
            Our Commitment to GDPR
          </h2>
          <p className="text-[#c4c4c8] text-[15px] leading-[1.6] mb-3">
            Eagle Infotech is committed to protecting your personal data and
            respecting your privacy rights under the General Data Protection
            Regulation (GDPR). We ensure that all personal data is processed
            lawfully, fairly, and transparently.
          </p>
          <p className="text-[#c4c4c8] text-[15px] leading-[1.6]">
            We collect and process personal data only when we have a legal basis
            to do so, and we take appropriate security measures to protect your
            information.
          </p>
        </motion.div>

        <div className="mb-10">
          <h2 className="font-display text-[28px] font-semibold text-white mb-6 text-center">
            Your GDPR Rights
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {rights.map((right, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 + index * 0.05 }}
                className="p-6 bg-[#26253b] rounded-[20px]"
              >
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-[#181824] rounded-[12px] flex items-center justify-center shrink-0">
                    <right.icon className="w-5 h-5 text-[#ff4a36]" />
                  </div>
                  <div>
                    <h3 className="font-display text-[18px] font-semibold text-white mb-1.5">
                      {right.title}
                    </h3>
                    <p className="text-[#8e8da0] text-[14px] leading-[1.45]">
                      {right.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35 }}
          className="p-7 bg-[#26253b] rounded-[20px] mb-6"
        >
          <h2 className="font-display text-[22px] font-semibold text-white mb-3">
            Data Protection Officer
          </h2>
          <p className="text-[#8e8da0] text-[15px] leading-[1.6] mb-3">
            We have appointed a Data Protection Officer (DPO) who is responsible
            for overseeing our data protection strategy and implementation to
            ensure compliance with GDPR requirements.
          </p>
          <p className="text-[#c4c4c8] text-[15px]">
            You can contact our DPO at:{" "}
            <span className="text-[#ff4a36] font-medium">
              {contact?.email || "Loading..."}
            </span>
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="p-7 bg-[#26253b] rounded-[20px] mb-6"
        >
          <h2 className="font-display text-[22px] font-semibold text-white mb-3">
            How to Exercise Your Rights
          </h2>
          <p className="text-[#8e8da0] text-[15px] leading-[1.6] mb-4">
            To exercise any of your GDPR rights, please submit a request to our
            Data Protection Officer. We will respond to your request within 30
            days.
          </p>
          <ul className="space-y-2 text-[#c4c4c8] text-[15px]">
            <li className="flex items-start gap-2.5">
              <span className="text-[#ff4a36]">•</span>
              <span>Verify your identity for security purposes</span>
            </li>
            <li className="flex items-start gap-2.5">
              <span className="text-[#ff4a36]">•</span>
              <span>Specify which right you wish to exercise</span>
            </li>
            <li className="flex items-start gap-2.5">
              <span className="text-[#ff4a36]">•</span>
              <span>
                Provide any relevant details to help us process your request
              </span>
            </li>
          </ul>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45 }}
          className="p-7 bg-[#26253b] rounded-[20px]"
        >
          <h2 className="font-display text-[22px] font-semibold text-white mb-3">
            Contact Us
          </h2>
          <p className="text-[#8e8da0] text-[15px] mb-3">
            If you have any questions about GDPR or how we handle your personal
            data:
          </p>
          <p className="text-[#c4c4c8] text-[15px]">
            Email:{" "}
            <span className="text-[#ff4a36] font-medium">
              {contact?.email || "Loading..."}
            </span>
          </p>
        </motion.div>
      </div>
    </div>
  );
}
