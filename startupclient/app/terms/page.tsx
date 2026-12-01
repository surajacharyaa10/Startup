"use client";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  FiFileText,
  FiAlertCircle,
  FiCheckCircle,
  FiXCircle,
} from "react-icons/fi";
import { contactApi } from "@/lib/api/contact";
import { ContactInfo } from "@/lib/types/contact";

export default function TermsOfService() {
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
      icon: FiCheckCircle,
      title: "Acceptance of Terms",
      content:
        "By accessing and using Eagle Infotech's services, you accept and agree to be bound by the terms and provision of this agreement. If you do not agree to abide by the above, please do not use this service.",
    },
    {
      icon: FiFileText,
      title: "Use License",
      content:
        "Permission is granted to temporarily access the materials (information or software) on Eagle Infotech's website for personal, non-commercial transitory viewing only. This is the grant of a license, not a transfer of title.",
    },
    {
      icon: FiAlertCircle,
      title: "Disclaimer",
      content:
        "The materials on Eagle Infotech's website are provided on an 'as is' basis. Eagle Infotech makes no warranties, expressed or implied, and hereby disclaims and negates all other warranties including, without limitation, implied warranties or conditions of merchantability, fitness for a particular purpose, or non-infringement of intellectual property or other violation of rights.",
    },
    {
      icon: FiXCircle,
      title: "Limitations",
      content:
        "In no event shall Eagle Infotech or its suppliers be liable for any damages (including, without limitation, damages for loss of data or profit, or due to business interruption) arising out of the use or inability to use the materials on Eagle Infotech's website.",
    },
  ];

  const restrictions = [
    "Modify or copy the materials",
    "Use the materials for any commercial purpose",
    "Attempt to decompile or reverse engineer any software",
    "Remove any copyright or other proprietary notations",
    "Transfer the materials to another person",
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
            Terms of <span className="text-[#ff4a36]">Service</span>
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
            Welcome to Eagle Infotech. These Terms of Service govern your use of
            our website and services. By using our services, you agree to these
            terms. Please read them carefully.
          </p>
        </motion.div>

        <div className="space-y-5 mb-8">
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
              <p className="text-[#8e8da0] text-[15px] leading-[1.6] ml-15">
                {section.content}
              </p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35 }}
          className="mb-8 p-7 bg-[#26253b] rounded-[20px]"
        >
          <h2 className="font-display text-[22px] font-semibold mb-3 text-[#ff4a36]">
            Restrictions
          </h2>
          <p className="text-[#c4c4c8] text-[15px] mb-4">
            You are specifically restricted from all of the following:
          </p>
          <ul className="space-y-2">
            {restrictions.map((item, i) => (
              <li
                key={i}
                className="text-[#8e8da0] text-[15px] flex items-start gap-2.5"
              >
                <span className="text-[#ff4a36] mt-0.5">✗</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="p-7 bg-[#26253b] rounded-[20px]"
        >
          <h2 className="font-display text-[22px] font-semibold text-white mb-3">
            Governing Law
          </h2>
          <p className="text-[#8e8da0] text-[15px] leading-[1.6]">
            These terms and conditions are governed by and construed in
            accordance with the laws of the jurisdiction in which Eagle Infotech
            operates, and you irrevocably submit to the exclusive jurisdiction
            of the courts in that location.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45 }}
          className="mt-8 p-7 bg-[#26253b] rounded-[20px]"
        >
          <h2 className="font-display text-[22px] font-semibold text-white mb-3">
            Questions?
          </h2>
          <p className="text-[#8e8da0] text-[15px]">
            If you have any questions about these Terms of Service, please
            contact us at:
          </p>
          <p className="text-[#ff4a36] text-[15px] font-medium mt-2">
            {contact?.email || "Loading..."}
          </p>
        </motion.div>
      </div>
    </div>
  );
}
